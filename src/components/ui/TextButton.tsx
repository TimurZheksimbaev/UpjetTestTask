import React, { ButtonHTMLAttributes } from 'react';

interface TextButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger';
}

export default function TextButton({ variant = 'primary', className = '', children, ...props }: TextButtonProps) {
  const baseStyles = 'font-medium transition-colors';
  
  const variants = {
    primary: 'text-blue-600 hover:text-blue-900',
    danger: 'text-red-600 hover:text-red-900'
  };
  
  const classes = `${baseStyles} ${variants[variant]} ${className}`;
  
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
