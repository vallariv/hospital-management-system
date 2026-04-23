import React from 'react';

const Card = ({ children, className = '', title, action }) => {
    return (
        <div className={`bg-white rounded shadow-md p-6 ${className}`} style={{ transition: 'var(--transition-base)' }}>
            {(title || action) && (
                <div className="flex justify-between items-center mb-4 border-b pb-2" style={{ borderColor: 'var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
                    {title && <h3 className="text-xl font-semibold text-gray-800" style={{ margin: 0 }}>{title}</h3>}
                    {action && <div>{action}</div>}
                </div>
            )}
            <div className="card-content">
                {children}
            </div>
        </div>
    );
};

export default Card;
