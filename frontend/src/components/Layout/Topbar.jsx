import React from 'react';
import { Menu, User, LogOut, ArrowLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Topbar = ({ user, activeTab, onMenuClick, onBack }) => {
    const navigate = useNavigate();

    const isDashboardTab = activeTab === 'dashboard';

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <header
            className="sticky top-0 z-10 bg-white border-b border-gray-200"
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 10,
                backgroundColor: 'var(--bg-surface)',
                borderBottom: '1px solid var(--border-color)',
                padding: '0.75rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '64px'
            }}
        >
            <div className="flex items-center gap-4" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button
                    onClick={onMenuClick}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg lg:hidden"
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '0.5rem',
                        borderRadius: '0.5rem',
                        display: window.innerWidth >= 1024 ? 'none' : 'block' // Simple logic, better handled with CSS media queries class
                    }}
                >
                    <Menu size={24} color="var(--text-secondary)" />
                </button>
                <h2 className="text-xl font-semibold text-gray-800 hidden lg:block" style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>
                    Dashboard
                </h2>
            </div>

            <div className="flex items-center gap-4" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.375rem 1rem', borderRadius: '9999px', backgroundColor: 'var(--bg-body)', border: '1px solid var(--border-color)' }}>
                    <div className="bg-indigo-100 p-1.5 rounded-full" style={{ backgroundColor: '#E0E7FF', padding: '0.375rem', borderRadius: '9999px' }}>
                        <User size={18} color="var(--primary)" />
                    </div>
                    <span className="text-sm font-medium text-gray-700" style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-main)' }}>
                        {user?.username || user?.fname || 'User'}
                    </span>
                </div>

                <button
                    onClick={isDashboardTab ? () => navigate('/') : onBack}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.375rem 1rem',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        color: '#4b5563',
                        backgroundColor: 'transparent',
                        border: '1px solid transparent',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                    <ArrowLeft size={18} />
                    <span className="hidden sm:inline">
                        {isDashboardTab ? 'Back to Home' : 'Back to Dashboard'}
                    </span>
                </button>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.375rem 1rem',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        color: 'var(--danger)',
                        backgroundColor: 'transparent',
                        border: '1px solid transparent',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#FEF2F2'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                    <LogOut size={18} />
                    <span className="hidden sm:inline">Logout</span>
                </button>
            </div>
        </header>
    );
};

export default Topbar;
