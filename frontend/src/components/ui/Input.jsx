import React from 'react';

const Input = ({ label, type = 'text', error, ...props }) => {
    const containerStyle = {
        marginBottom: '1rem',
        display: 'flex',
        flexDirection: 'column',
    };

    const labelStyle = {
        marginBottom: '0.5rem',
        fontSize: '0.875rem',
        fontWeight: '500',
        color: 'var(--text-secondary)',
    };

    const inputStyle = {
        padding: '0.5rem 0.75rem',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
        fontSize: '1rem',
        outline: 'none',
        transition: 'var(--transition-base)',
        width: '100%',
    };

    const errorStyle = {
        color: 'var(--danger)',
        fontSize: '0.875rem',
        marginTop: '0.25rem',
    };

    return (
        <div style={containerStyle}>
            {label && <label style={labelStyle}>{label}</label>}
            <input
                type={type}
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                {...props}
            />
            {error && <span style={errorStyle}>{error}</span>}
        </div>
    );
};

export default Input;
