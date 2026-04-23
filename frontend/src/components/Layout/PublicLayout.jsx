import React from 'react';
import { Outlet } from 'react-router-dom';
import PublicNavbar from './PublicNavbar';

const PublicLayout = () => {
    return (
        <div className="min-h-screen bg-gray-50 pt-16" style={{ minHeight: '100vh', backgroundColor: 'var(--bg-body)', paddingTop: '4rem' }}>
            <PublicNavbar />
            <Outlet />
        </div>
    );
};

export default PublicLayout;
