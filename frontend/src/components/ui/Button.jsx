import React from 'react';

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
    const baseStyles = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 'var(--radius-md)',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'var(--transition-base)',
        border: '1px solid transparent',
        outline: 'none',
    };

    const variants = {
        primary: {
            backgroundColor: 'var(--primary)',
            color: 'white',
            borderColor: 'var(--primary)',
        },
        secondary: {
            backgroundColor: 'var(--bg-body)',
            color: 'var(--text-main)',
            borderColor: 'var(--border-color)',
        },
        danger: {
            backgroundColor: 'var(--danger)',
            color: 'white',
            borderColor: 'var(--danger)',
        },
        outline: {
            backgroundColor: 'transparent',
            color: 'var(--primary)',
            borderColor: 'var(--primary)',
        }
    };

    const sizes = {
        sm: { padding: '0.25rem 0.75rem', fontSize: '0.875rem' },
        md: { padding: '0.5rem 1rem', fontSize: '1rem' },
        lg: { padding: '0.75rem 1.5rem', fontSize: '1.125rem' },
    };

    const style = {
        ...baseStyles,
        ...variants[variant],
        ...sizes[size],
    };

    return (
        <button className={`${className}`} style={style} {...props}
            onMouseOver={(e) => {
                if (variant === 'primary') e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
                if (variant === 'danger') e.currentTarget.style.opacity = '0.9';
            }}
            onMouseOut={(e) => {
                if (variant === 'primary') e.currentTarget.style.backgroundColor = 'var(--primary)';
                if (variant === 'danger') e.currentTarget.style.opacity = '1';
            }}
        >
            {children}
        </button>
    );
};

export default Button;
