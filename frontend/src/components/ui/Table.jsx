import React from 'react';

const Table = ({ headers, children }) => {
    return (
        <div className="overflow-x-auto" style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead style={{ backgroundColor: 'var(--bg-body)', borderBottom: '1px solid var(--border-color)' }}>
                    <tr>
                        {headers.map((header, index) => (
                            <th key={index} style={{ padding: '0.75rem 1rem', fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {children}
                </tbody>
            </table>
        </div>
    );
};

// Sub-component for Table Row
export const TableRow = ({ children, onClick }) => {
    return (
        <tr
            onClick={onClick}
            style={{ borderBottom: '1px solid var(--border-color)', cursor: onClick ? 'pointer' : 'default', transition: 'background-color 0.15s' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-body)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
            {children}
        </tr>
    );
};

// Sub-component for Table Cell
export const TableCell = ({ children, className = '' }) => {
    return (
        <td className={className} style={{ padding: '0.75rem 1rem', fontSize: '0.875rem', color: 'var(--text-main)' }}>
            {children}
        </td>
    );
};

export default Table;
