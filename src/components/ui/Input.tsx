import React from 'react';
import { clsx } from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export function Input({
  label,
  error,
  hint,
  icon,
  iconRight,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-white/80">
          {label}
          {props.required && <span className="text-red-400 ml-1" aria-hidden="true">*</span>}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" aria-hidden="true">
            {icon}
          </div>
        )}

        <input
          id={inputId}
          {...props}
          className={clsx(
            'w-full rounded-xl border bg-white/5 text-white placeholder:text-white/30',
            'px-4 py-2.5 text-sm transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error ? 'border-red-500/50' : 'border-white/10 hover:border-white/20',
            icon && 'pl-10',
            iconRight && 'pr-10',
            className
          )}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        />

        {iconRight && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40" aria-hidden="true">
            {iconRight}
          </div>
        )}
      </div>

      {error && (
        <p id={`${inputId}-error`} className="text-xs text-red-400 flex items-center gap-1" role="alert">
          {error}
        </p>
      )}

      {hint && !error && (
        <p id={`${inputId}-hint`} className="text-xs text-white/40">
          {hint}
        </p>
      )}
    </div>
  );
}
