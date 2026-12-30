import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterFaqs,
  generateReferenceId,
  isSafeHttpsUrl,
  isSafeName,
  isValidEmailOrPakistanPhone,
  validateEnquiry,
  validateFamilyInterest,
  validateNewsletterEmail,
} from './validation';

test('accepts valid Pakistani mobile numbers and emails', () => {
  assert.equal(isValidEmailOrPakistanPhone('03001234567'), true);
  assert.equal(isValidEmailOrPakistanPhone('0300-1234567'), true);
  assert.equal(isValidEmailOrPakistanPhone('+923001234567'), true);
  assert.equal(isValidEmailOrPakistanPhone('student@example.org'), true);
  assert.equal(isValidEmailOrPakistanPhone('not-a-contact'), false);
  assert.equal(isValidEmailOrPakistanPhone('0211234567'), false);
});

test('accepts English and Urdu names, rejects short or invalid names', () => {
  assert.equal(isSafeName('Muhammad Ali'), true);
  assert.equal(isSafeName('عائشہ خان'), true);
  assert.equal(isSafeName("O'Brien"), true);
  assert.equal(isSafeName('A'), false);
  assert.equal(isSafeName('<script>alert(1)</script>'), false);
});

test('validateEnquiry rejects empty required fields and missing consent', () => {
  const res = validateEnquiry({
    name: '',
    contact: '',
    kind: 'general',
    message: '',
    consent: false,
  });
  assert.equal(res.valid, false);
  assert.equal(res.isBot, false);
  assert.equal(res.errors.name, 'name_invalid');
  assert.equal(res.errors.contact, 'contact_invalid');
  assert.equal(res.errors.consent, 'consent_required');
});

test('validateEnquiry triggers bot flag when honeypot website field is populated', () => {
  const res = validateEnquiry({
    name: 'Valid User',
    contact: 'user@example.org',
    kind: 'general',
    message: 'Hello this is a legitimate message.',
    consent: true,
    website: 'https://spam.example',
  });
  assert.equal(res.valid, false);
  assert.equal(res.isBot, true);
});

test('validateEnquiry passes for valid submission and blocks short non-empty message', () => {
  const badMsg = validateEnquiry({
    name: 'Ayesha Ahmed',
    contact: '03001234567',
    kind: 'student',
    message: 'hi',
    consent: true,
  });
  assert.equal(badMsg.valid, false);
  assert.equal(badMsg.errors.message, 'message_too_short');

  const ok = validateEnquiry({
    name: 'Ayesha Ahmed',
    contact: '03001234567',
    kind: 'confidential',
    message: 'Reporting a confidential concern for review.',
    consent: true,
  });
  assert.equal(ok.valid, true);
});

test('validateFamilyInterest allows empty optional message', () => {
  const ok = validateFamilyInterest({
    name: 'Bilal Khan',
    contact: 'bilal@example.org',
    consent: true,
  });
  assert.equal(ok.valid, true);
});

test('validateNewsletterEmail validates format and consent', () => {
  assert.equal(validateNewsletterEmail('bad-email', true).valid, false);
  assert.equal(validateNewsletterEmail('ok@example.org', false).valid, false);
  assert.equal(validateNewsletterEmail('ok@example.org', true).valid, true);
});

test('generateReferenceId matches HC-XXXXXXXX schema constraint', () => {
  const fixed = generateReferenceId('a1b2c3d4');
  assert.equal(fixed, 'HC-A1B2C3D4');
  const randomRef = generateReferenceId();
  assert.match(randomRef, /^HC-[A-F0-9]{8}$/);
});

test('isSafeHttpsUrl blocks javascript: and http: schemes', () => {
  assert.equal(isSafeHttpsUrl('https://homigocare.org'), true);
  assert.equal(isSafeHttpsUrl('http://homigocare.org'), false);
  assert.equal(isSafeHttpsUrl('javascript:alert(1)'), false);
});

test('filterFaqs matches question, answer, and category case-insensitively', () => {
  const items = [
    { id: '1', category: 'Verification', question: 'Is this a government licence?', answer: 'No, it is an internal review.' },
    { id: '2', category: 'Students', question: 'Do I need a video?', answer: 'Yes, a one-minute video.' },
  ];
  assert.equal(filterFaqs(items, 'licence').length, 1);
  assert.equal(filterFaqs(items, 'students').length, 1);
  assert.equal(filterFaqs(items, 'nonexistent').length, 0);
  assert.equal(filterFaqs(items, '').length, 2);
});
