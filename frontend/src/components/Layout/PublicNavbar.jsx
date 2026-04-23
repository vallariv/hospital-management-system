import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';

const PublicNavbar = () => {
    const navigate = useNavigate();

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200" style={{ position: 'fixed', top: 0, width: '100%', zIndex: 50, backgroundColor: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--border-color)' }}>
            <div className="container-custom flex justify-between items-center h-20" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '5rem', maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
                <Link to="/" className="flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
                    <div className="p-2 bg-blue-600 rounded-lg" style={{ backgroundColor: '#0066cc', padding: '0.5rem', borderRadius: '0.5rem', display: 'flex' }}>
                        <Heart size={24} color="white" fill="white" />
                    </div>
                    <span className="font-bold text-xl text-gray-800" style={{ fontSize: '1.5rem', fontWeight: '800', color: '#111827' }}>MediCore</span>
                </Link>

                <div className="hidden md:flex gap-8" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                    <a href="#services" className="text-gray-600 hover:text-primary font-medium transition-colors" style={{ color: '#4b5563', fontWeight: '500', fontSize: '0.95rem' }}>Services</a>
                    <a href="#about" className="text-gray-600 hover:text-primary font-medium transition-colors" style={{ color: '#4b5563', fontWeight: '500', fontSize: '0.95rem' }}>About</a>
                    <a href="#departments" className="text-gray-600 hover:text-primary font-medium transition-colors" style={{ color: '#4b5563', fontWeight: '500', fontSize: '0.95rem' }}>Departments</a>
                    <a href="#availability" className="text-gray-600 hover:text-primary font-medium transition-colors" style={{ color: '#4b5563', fontWeight: '500', fontSize: '0.95rem' }}>Doctors</a>
                    <a href="#contact" className="text-gray-600 hover:text-primary font-medium transition-colors" style={{ color: '#4b5563', fontWeight: '500', fontSize: '0.95rem' }}>Contact</a>
                </div>

                <div className="flex gap-4" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <button onClick={() => navigate('/login')} className="font-medium text-gray-700 hover:text-primary" style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600', color: '#374151' }}>Log in</button>
                    <button onClick={() => navigate('/register')} style={{ backgroundColor: '#0066cc', color: 'white', padding: '10px 20px', borderRadius: '6px', border: 'none', fontWeight: '600', cursor: 'pointer' }}>Get Started</button>
                </div>
            </div>
        </nav>
    );
};

export default PublicNavbar;
