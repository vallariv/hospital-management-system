import React from 'react';
import {
    LayoutDashboard,
    UserPlus,
    Users,
    Calendar,
    MessageSquare,
    FileText,
    Clock,
    Stethoscope,
    X
} from 'lucide-react';

const Sidebar = ({ role, activeTab, setActiveTab, isOpen, onClose }) => {
    const menuItems = {
        admin: [
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'doctors', label: 'Doctors', icon: Stethoscope },
            { id: 'patients', label: 'Patients', icon: Users },
            { id: 'appointments', label: 'Appointments', icon: Calendar },
            { id: 'requests', label: 'Requests', icon: MessageSquare },
        ],
        doctor: [
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'appointments', label: 'Appointments', icon: Calendar },
            { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
        ],
        patient: [
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'book', label: 'Book Appointment', icon: Calendar },
            { id: 'history', label: 'History', icon: Clock },
            { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
        ]
    };

    const items = menuItems[role] || [];

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 z-20 bg-black/50 transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
                style={{ backgroundColor: 'rgba(0,0,0,0.5)', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 20, display: isOpen ? 'block' : 'none' }}
            />

            {/* Sidebar Container */}
            <aside
                className={`fixed top-0 left-0 z-30 h-screen w-64 bg-white border-r transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    height: '100vh',
                    width: '260px',
                    backgroundColor: 'var(--bg-sidebar)',
                    color: 'var(--text-light)',
                    transition: 'transform 0.3s ease-in-out',
                    transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
                    zIndex: 30,
                    display: 'flex',
                    flexDirection: 'column'
                }}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-700" style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div className="flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="p-2 bg-indigo-600 rounded-lg" style={{ backgroundColor: 'var(--primary)', padding: '0.5rem', borderRadius: '0.5rem' }}>
                            <Stethoscope size={24} color="white" />
                        </div>
                        <span className="font-bold text-lg" style={{ fontSize: '1.25rem', fontWeight: '700' }}>Global HMS</span>
                    </div>
                    <button onClick={onClose} className="lg:hidden" style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: window.innerWidth >= 1024 ? 'none' : 'block' }}>
                        <X size={24} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto p-4" style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
                    <ul className="space-y-1" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {items.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;
                            return (
                                <li key={item.id} style={{ marginBottom: '0.5rem' }}>
                                    <button
                                        onClick={() => { setActiveTab(item.id); onClose(); }}
                                        style={{
                                            width: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.75rem',
                                            padding: '0.75rem 1rem',
                                            borderRadius: '0.5rem',
                                            fontSize: '0.875rem',
                                            fontWeight: '500',
                                            textAlign: 'left',
                                            transition: 'all 0.2s',
                                            backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                                            color: isActive ? 'white' : 'var(--text-muted)',
                                            border: 'none',
                                            cursor: 'pointer',
                                        }}
                                        onMouseOver={(e) => {
                                            if (!isActive) {
                                                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
                                                e.currentTarget.style.color = 'white';
                                            }
                                        }}
                                        onMouseOut={(e) => {
                                            if (!isActive) {
                                                e.currentTarget.style.backgroundColor = 'transparent';
                                                e.currentTarget.style.color = 'var(--text-muted)';
                                            }
                                        }}
                                    >
                                        <Icon size={20} />
                                        {item.label}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-gray-700" style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <div className="text-xs text-gray-500" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
                        © 2026 Global Hospitals
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
