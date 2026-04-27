import React from 'react';

export function Section({ children, className = '', containerClass = '', title = '', subtitle = '' }) {
    return (
        <section className={`py-12 sm:py-16 ${className}`}>
            <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClass}`}>
                {(title || subtitle) && (
                    <div className="mb-10 text-center sm:text-left">
                        {title && <h2 className="text-3xl font-bold tracking-tight text-gray-900">{title}</h2>}
                        {subtitle && <p className="mt-2 text-lg text-text-muted">{subtitle}</p>}
                    </div>
                )}
                {children}
            </div>
        </section>
    );
}
