'use client';

import { forwardRef } from 'react';

/**
 * Custom styled checkbox matching Figma design
 */
const Checkbox = forwardRef(function Checkbox(
  { label, id, error, className = '', ...props },
  ref
) {
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <div className="relative flex items-center">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          aria-invalid={!!error}
          className="
            peer
            w-5 h-5
            bg-[#292929] border-2 border-gray-600
            rounded
            appearance-none cursor-pointer
            checked:bg-green-600 checked:border-green-600
            focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900
            transition-colors duration-200
          "
          {...props}
        />
        <svg
          className="
            absolute left-0.5 top-0.5 w-4 h-4
            text-white pointer-events-none
            opacity-0 peer-checked:opacity-100
            transition-opacity duration-200
          "
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      {label && (
        <label
          htmlFor={id}
          className="text-sm text-gray-400 cursor-pointer select-none leading-5"
        >
          {label}
        </label>
      )}
    </div>
  );
});

export default Checkbox;
