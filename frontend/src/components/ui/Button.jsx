import React from 'react';

export function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...props
}) {
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 shadow-sm hover:shadow active:scale-[0.98] outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-primary-600 hover:bg-primary-700 text-white focus:ring-primary-600",
        secondary: "bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 focus:ring-primary-500",
        danger: "bg-red-50 hover:bg-red-100 text-red-600 focus:ring-red-500",
    };

    const sizes = {
        sm: "text-sm px-3 py-1.5",
        md: "text-sm px-4 py-2",
        lg: "text-base px-6 py-3",
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    return (
        <button className={classes} {...props}>
            {children}
        </button>
    );
}
