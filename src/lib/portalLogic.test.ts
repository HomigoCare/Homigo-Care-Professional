import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EMPTY_PROFILE_DRAFT,
  calculateProfileCompletion,
  canReviewApplication,
  canTransitionApplicationStatus,
  checkAgeEligibility,
  evaluatePasswordStrength,
  generateApplicationReference,
  getDocumentExpiryState,
  isValidCnicFormat,
  isValidOtpCode,
  validateDocumentFile,
} from './portalLogic.ts';

test('password strength evaluates length, case, digits and symbols accurately', () => {
  const weak = evaluatePasswordStrength('abc');
  assert.equal(weak.score, 0);
  assert.ok(weak.issues.includes('min_8_chars'));

  const strong = evaluatePasswordStrength('HomigoCare#2026');
  assert.equal(strong.score, 4);
  assert.equal(strong.issues.length, 0);
});

test('OTP code requires exactly 6 digits', () => {
  assert.equal(isValidOtpCode('123456'), true);
  assert.equal(isValidOtpCode('12345'), false);
  assert.equal(isValidOtpCode('12a456'), false);
});

test('CNIC validation accepts dashed or plain 13-digit format only', () => {
  assert.equal(isValidCnicFormat('61101-1234567-1'), true);
  assert.equal(isValidCnicFormat('6110112345671'), true);
  assert.equal(isValidCnicFormat('61101-12345'), false);
});

test('age eligibility accurately flags adults vs minors and rejects impossible dates', () => {
  const ref = new Date('2026-12-30T00:00:00Z');
  const adult = checkAgeEligibility('2000-05-10', ref);
  assert.equal(adult.valid, true);
  assert.equal(adult.isAdult, true);
  assert.equal(adult.age, 26);

  const minor = checkAgeEligibility('2010-05-10', ref);
  assert.equal(minor.valid, true);
  assert.equal(minor.isAdult, false);

  const invalid = checkAgeEligibility('2026-02-31', ref);
  assert.equal(invalid.valid, false);
});

test('profile completion changes dynamically by pathway requirements', () => {
  const empty = calculateProfileCompletion({ ...EMPTY_PROFILE_DRAFT, pathway: 'doctor' });
  assert.equal(empty.readyToSubmit, false);
  assert.ok(empty.missingFields.includes('registrationNumber'));

  const filledStudent = calculateProfileCompletion({
    ...EMPTY_PROFILE_DRAFT,
    pathway: 'student',
    fullName: 'Ayesha Khan',
    phone: '03001234567',
    dateOfBirth: '2004-06-15',
    province: 'Islamabad Capital Territory',
    city: 'Islamabad',
    zone: 'G-Sectors (G-6 to G-14)',
    institution: 'Shifa College of Nursing',
    programme: 'BS Nursing',
    semesterOrYear: '4th Semester',
    bio: 'Committed nursing student preparing for ethical home healthcare mentorship.',
  });
  assert.equal(filledStudent.pct, 100);
  assert.equal(filledStudent.readyToSubmit, true);
});

test('document validation blocks path traversal, double extensions, and oversized files', () => {
  const good = validateDocumentFile({
    name: '../Transcript Final (2026).pdf',
    size: 512_000,
    mimeType: 'application/pdf',
    category: 'academic_transcript',
  });
  assert.equal(good.ok, true);
  assert.equal(good.safeExt, 'pdf');
  assert.equal(good.sanitizedName, 'Transcript_Final_2026_.pdf');

  const doubleExt = validateDocumentFile({
    name: 'cv.php.pdf',
    size: 1024,
    mimeType: 'application/pdf',
    category: 'cv_resume',
  });
  assert.equal(doubleExt.ok, false);
  assert.equal(doubleExt.error, 'blocked_extension');

  const svg = validateDocumentFile({
    name: 'id-card.svg',
    size: 2048,
    mimeType: 'image/svg+xml',
    category: 'identity_cnic',
  });
  assert.equal(svg.ok, false);

  const tooBig = validateDocumentFile({
    name: 'scan.pdf',
    size: 15 * 1024 * 1024,
    mimeType: 'application/pdf',
    category: 'degree_certificate',
  });
  assert.equal(tooBig.ok, false);
  assert.equal(tooBig.error, 'file_too_large_10mb');

  const videoMismatch = validateDocumentFile({
    name: 'intro.mp4',
    size: 2_000_000,
    mimeType: 'video/mp4',
    category: 'cv_resume',
  });
  assert.equal(videoMismatch.ok, false);
});

test('document expiry flags expired, expiring soon, and valid licences', () => {
  const now = new Date('2026-12-30T00:00:00Z');
  assert.equal(getDocumentExpiryState('2026-12-20', now), 'expired');
  assert.equal(getDocumentExpiryState('2027-01-15', now), 'expiring_soon');
  assert.equal(getDocumentExpiryState('2028-06-01', now), 'valid');
  assert.equal(getDocumentExpiryState('', now), 'none');
});

test('application status transitions prevent illegal jumps', () => {
  assert.equal(canTransitionApplicationStatus('draft', 'submitted'), true);
  assert.equal(canTransitionApplicationStatus('draft', 'approved'), false);
  assert.equal(canTransitionApplicationStatus('under_review', 'approved'), true);
  assert.equal(canTransitionApplicationStatus('approved', 'draft'), false);
});

test('separation of duties blocks self-review and unassigned reviewer access', () => {
  const selfReview = canReviewApplication({
    actorId: 'u1',
    actorRoles: ['admin', 'super_admin'],
    applicantId: 'u1',
    assignedReviewerId: 'u1',
  });
  assert.equal(selfReview.allowed, false);
  assert.equal(selfReview.reason, 'self_review_blocked');

  const unassigned = canReviewApplication({
    actorId: 'r2',
    actorRoles: ['reviewer'],
    applicantId: 'u1',
    assignedReviewerId: 'r1',
  });
  assert.equal(unassigned.allowed, false);

  const assigned = canReviewApplication({
    actorId: 'r1',
    actorRoles: ['reviewer'],
    applicantId: 'u1',
    assignedReviewerId: 'r1',
  });
  assert.equal(assigned.allowed, true);
});

test('generateApplicationReference matches HC-APP schema constraint', () => {
  const ref = generateApplicationReference();
  assert.match(ref, /^HC-APP-[A-Z0-9]{8}$/);
});
