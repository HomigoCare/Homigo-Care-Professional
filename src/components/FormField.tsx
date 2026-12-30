import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface BaseProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
}

const controlBase =
  'block w-full min-h-[48px] rounded-xl border bg-white px-4 py-2.5 text-[15px] text-[#1F2D33] placeholder:text-[#71828A] transition-colors ' +
  'border-[#CBD8DC] hover:border-[#0D8C93] focus:border-[#065664] focus:outline-none ' +
  'dark:bg-[#0B1F24] dark:text-[#EDF5F6] dark:border-[#24464F] dark:placeholder:text-[#7C9AA1] dark:hover:border-[#27B3BC] dark:focus:border-[#27B3BC]';

const controlError = 'border-[#C62828] dark:border-[#F28B82]';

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
      <label htmlFor={id} className="block text-sm font-medium text-[#1F2D33] dark:text-[#EDF5F6]">
        {label}
        {required ? (
          <span className="ms-1 text-[#C62828] dark:text-[#F28B82]" aria-hidden="true">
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
        <p id={`${id}-hint`} className="text-xs leading-relaxed text-[#5B6B73] dark:text-[#A6C0C5]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium leading-relaxed text-[#C62828] dark:text-[#F28B82]">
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
      <label htmlFor={id} className="block text-sm font-medium text-[#1F2D33] dark:text-[#EDF5F6]">
        {label}
        {required ? (
          <span className="ms-1 text-[#C62828] dark:text-[#F28B82]" aria-hidden="true">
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
        <p id={`${id}-hint`} className="text-xs leading-relaxed text-[#5B6B73] dark:text-[#A6C0C5]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium leading-relaxed text-[#C62828] dark:text-[#F28B82]">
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
      <label htmlFor={id} className="block text-sm font-medium text-[#1F2D33] dark:text-[#EDF5F6]">
        {label}
        {required ? (
          <span className="ms-1 text-[#C62828] dark:text-[#F28B82]" aria-hidden="true">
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
        <p id={`${id}-hint`} className="text-xs leading-relaxed text-[#5B6B73] dark:text-[#A6C0C5]">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium leading-relaxed text-[#C62828] dark:text-[#F28B82]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
