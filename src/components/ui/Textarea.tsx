'use client';

import { TextareaHTMLAttributes, forwardRef } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  maxLength?: number;
  currentLength?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, maxLength, currentLength, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[#4A0E1C] mb-2">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-xl
            bg-white/40 backdrop-blur-sm
            border border-white/50
            text-[#4A0E1C] placeholder-[#4A0E1C]/50
            focus:outline-none focus:ring-2 focus:ring-[#FF4D6D]/50 focus:border-transparent
            transition-all duration-300
            resize-none
            ${error ? 'border-red-400 ring-2 ring-red-400/30' : ''}
            ${className}
          `}
          {...props}
        />
        <div className="flex justify-between mt-1">
          {error && <p className="text-sm text-red-500">{error}</p>}
          {maxLength && (
            <p className={`text-sm ml-auto ${
              (currentLength || 0) > maxLength ? 'text-red-500' : 'text-[#4A0E1C]/60'
            }`}>
              {currentLength || 0}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
