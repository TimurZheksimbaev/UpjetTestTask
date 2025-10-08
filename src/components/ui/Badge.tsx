import React from 'react';

interface BadgeProps {
  variant?: 'admin' | 'manager' | 'user' | 'default';
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  const baseStyles = 'inline-flex px-2 py-1 text-xs font-semibold rounded-full';
  
  const variants = {
    admin: 'bg-red-100 text-red-800',
    manager: 'bg-blue-100 text-blue-800',
    user: 'bg-green-100 text-green-800',
    default: 'bg-gray-100 text-gray-800'
  };
  
  const classes = `${baseStyles} ${variants[variant]} ${className}`;
  
  return <span className={classes}>{children}</span>;
}
