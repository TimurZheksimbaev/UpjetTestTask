import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  iconOnly?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", iconOnly = false, className = "", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

    // Стили для обычных кнопок
    const solidVariants = {
      primary: "bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 text-sm rounded-md",
      secondary: "bg-gray-600 text-white hover:bg-gray-700 px-4 py-2 text-sm rounded-md",
      danger: "bg-red-600 text-white hover:bg-red-700 px-4 py-2 text-sm rounded-md",
    };

    // Стили для кнопок с иконками
    const iconVariants = {
      primary: "text-blue-600 hover:bg-blue-50 p-2 rounded-md",
      secondary: "text-gray-600 hover:bg-gray-100 p-2 rounded-md",
      danger: "text-red-600 hover:bg-red-50 p-2 rounded-md",
    };

    const variantStyles = iconOnly ? iconVariants[variant] : solidVariants[variant];
    const classes = `${baseStyles} ${variantStyles} ${className}`;

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
