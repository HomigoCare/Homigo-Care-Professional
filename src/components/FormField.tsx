import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface BaseProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
}

const controlBase =
  'block w-full min-h-[46px] rounded-xl border bg-[var(--hc-surface)] px-4 py-2.5 text-[15px] text-[var(--hc-ink)] placeholder:text-[var(--hc-ink-muted)]/70 transition-colors ' +
  'border-[var(--hc-line)] hover:border-[var(--hc-accent)]/60 focus:border-[var(--hc-accent)] focus:outline-none';

const controlError = 'border-[var(--hc-err)]';

export function TextField({
  id,
  label,
  hint,
  error,
  required,
  className = '',
  ...rest
}: BaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>) {
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--hc-ink)]">
        {label}
        {required ? (
          <span className="ms-1 text-[var(--hc-err)]" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={`${controlBase} ${error ? controlError : ''} ${className}`}
        {...rest}
      />
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-xs leading-relaxed text-[var(--hc-ink-muted)]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium leading-relaxed text-[var(--hc-err)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  id,
  label,
  hint,
  error,
  required,
  className = '',
  children,
  ...rest
}: BaseProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'>) {
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--hc-ink)]">
        {label}
        {required ? (
          <span className="ms-1 text-[var(--hc-err)]" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <select
        id={id}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={`${controlBase} ${error ? controlError : ''} ${className}`}
        {...rest}
      >
        {children}
      </select>
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-xs leading-relaxed text-[var(--hc-ink-muted)]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium leading-relaxed text-[var(--hc-err)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextareaField({
  id,
  label,
  hint,
  error,
  required,
  className = '',
  rows = 4,
  ...rest
}: BaseProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'>) {
  const describedBy = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--hc-ink)]">
        {label}
        {required ? (
          <span className="ms-1 text-[var(--hc-err)]" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        className={`${controlBase} min-h-[116px] resize-y ${error ? controlError : ''} ${className}`}
        {...rest}
      />
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-xs leading-relaxed text-[var(--hc-ink-muted)]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium leading-relaxed text-[var(--hc-err)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
