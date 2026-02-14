'use client';

import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[#4A0E1C] mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-xl
            bg-white/40 backdrop-blur-sm
            border border-white/50
            text-[#4A0E1C] placeholder-[#4A0E1C]/50
            focus:outline-none focus:ring-2 focus:ring-[#FF4D6D]/50 focus:border-transparent
            transition-all duration-300
            ${error ? 'border-red-400 ring-2 ring-red-400/30' : ''}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
