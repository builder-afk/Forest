import React, { useId, useState } from 'react';
import { inputClass } from './ProductEditor';

interface PasswordInputProps {
  label: string;
  hint?: string;
  /** Choosing a password, as opposed to entering the current one. */
  isNew?: boolean;
  value: string;
  onChange: (value: string) => void;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({ label, hint, isNew = false, value, onChange }) => {
  const id = useId();
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-on-surface mb-1">
        {label}
        {hint && <span className="font-medium text-on-surface-variant"> {hint}</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          required
          type={isVisible ? 'text' : 'password'}
          minLength={isNew ? 8 : undefined}
          maxLength={128}
          autoComplete={isNew ? 'new-password' : 'current-password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} pr-16`}
        />
        <button
          type="button"
          onClick={() => setIsVisible(!isVisible)}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-0 px-3 text-sm font-medium text-neutral-600 hover:text-black cursor-pointer"
        >
          {isVisible ? 'Hide' : 'Show'}
        </button>
      </div>
    </div>
  );
};
