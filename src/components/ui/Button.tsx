import React from 'react';
import { motion } from 'framer-motion';

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
  className?: string; 
};

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,  
  type = 'button',
  icon,
  className = '', 
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center rounded-md font-medium focus:outline-none transition-colors';
  const variantStyles = {
    primary: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm',
    secondary: 'bg-gray-700 hover:bg-gray-600 text-white',
    outline: 'bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
  };
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  const widthStyle = fullWidth ? 'w-full' : '';
 const isDisabled = disabled || loading;

const disabledStyle = isDisabled
  ? 'opacity-50 cursor-not-allowed'
  : 'cursor-pointer';
  return (
    <motion.button
      type={type}
      onClick={onClick}
     disabled={isDisabled}
    whileTap={{ scale: isDisabled ? 1 : 0.97 }}
whileHover={{ scale: isDisabled ? 1 : 1.03 }}
      className={`
  ${baseStyles}
  ${variantStyles[variant]}
  ${sizeStyles[size]}
  ${widthStyle}
  ${disabledStyle}
  ${className}
`}
    >
      {loading ? (
  <>
    <svg
      className="mr-2 h-4 w-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>

    Loading...
  </>
) : (
  <>
    {icon && <span className="mr-2">{icon}</span>}
    {children}
  </>
)}
    </motion.button>
  );
}
