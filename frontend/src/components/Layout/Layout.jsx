import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Layout = ({ role, activeTab, setActiveTab, user, children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-50" style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-body)' }}>
            {/* Sidebar - Fix: Pass isOpen and onClose to Sidebar */}
            <Sidebar
                role={role}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content */}
            <div
                className="flex-1 flex flex-col min-w-0 overflow-hidden"
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    minWidth: 0,
                    overflow: 'hidden',
                    marginLeft: '260px', // Matches sidebar width for desktop
                    transition: 'margin-left 0.3s ease-in-out'
                }}
            >
                <style>
                    {`
            @media (max-width: 1024px) {
              div[style*="margin-left: 260px"] {
                margin-left: 0 !important;
              }
            }
          `}
                </style>

                <Topbar
                    user={user}
                    activeTab={activeTab}
                    onMenuClick={() => setIsSidebarOpen(true)}
                    onBack={() => setActiveTab('dashboard')}
                />

                <main className="flex-1 overflow-auto p-4 md:p-6" style={{ flex: 1, overflow: 'auto', padding: '1.5rem', paddingTop: '2rem' }}>
                    <div className="container-custom mx-auto" style={{ maxWidth: '1280px', margin: '0 auto' }}>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
