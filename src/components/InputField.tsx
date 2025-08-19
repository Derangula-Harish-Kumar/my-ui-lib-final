import React from "react";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = 'outlined',
  size = 'md',
}) => {
  return (
    <div className="flex flex-col mb-4">
      {label && <label className="mb-1 font-medium">{label}</label>}
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`border px-3 py-2 rounded ${variant === 'filled' ? 'bg-gray-100' : ''} ${size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-base'} ${invalid ? 'border-red-500' : 'border-gray-300'}`}
      />
      {helperText && <span className="text-gray-500 text-sm">{helperText}</span>}
      {invalid && errorMessage && <span className="text-red-500 text-sm">{errorMessage}</span>}
    </div>
  );
};
