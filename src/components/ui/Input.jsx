'use client';

import { forwardRef } from 'react';

/**
 * Styled input matching Figma: dark bg, rounded, error states
 * Compatible with React Hook Form via forwardRef
 */
const Input = forwardRef(function Input(
  {
    label,
    error,
    id,
    type = 'text',
    placeholder,
    className = '',
    ...props
  },
  ref
) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-gray-400 mb-1.5"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`
          w-full h-[50px] px-4
          bg-[#292929] text-white placeholder-gray-500
          rounded-[3.82px]
          border-2 transition-colors duration-200
          ${
            error
              ? 'border-red-500 focus:border-red-400'
              : 'border-transparent focus:border-green-500'
          }
          focus:outline-none
          text-base
          ${className}
        `}
        {...props}
      />
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-sm text-red-500 flex items-center gap-1"
        >
          <svg
            className="w-4 h-4 flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
