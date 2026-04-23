import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Stethoscope, Calendar, Activity, Pill, FlaskConical, Video, Heart, ShieldCheck, Clock, Users } from 'lucide-react';
import '../styles/LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();

    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        contact: '',
        message: ''
    });

    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await axios.get('/api/public/doctors');
                if (res.data.success) {
                    setDoctors(res.data.doctors);
                }
            } catch (error) {
                console.error("Failed to fetch doctors", error);
            }
        };
        fetchDoctors();
    }, []);

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('/api/contact', contactForm);
            if (res.data.success) {
                alert(res.data.message);
                setContactForm({ name: '', email: '', contact: '', message: '' });
            } else {
                alert('Failed to send message.');
            }
        } catch (error) {
            console.error(error);
            alert('An error occurred while sending your message.');
        }
    };

    return (
        <div className="landing-page">
            {/* Navbar handled in PublicLayout or PublicNavbar, ensuring we have margin for fixed nav */}
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-tag">Trusted by 500+ Healthcare Providers</div>
                <h1 className="hero-title">Modern Healthcare Management, Simplified</h1>
                <p className="hero-description">
                    Streamline your hospital operations with our comprehensive management platform.
                    From appointments to billing, everything in one place.
                </p>
                <div className="hero-buttons">
                    <button onClick={() => navigate('/login')} className="btn-primary-lg">Get Started Free</button>
                    <button onClick={() => navigate('/login')} className="btn-outline-lg">Sign In to Dashboard</button>
                </div>

                <div className="stats-container">
                    <div className="stat-card">
                        <div className="stat-icon-wrapper">
                            <ShieldCheck size={24} />
                        </div>
                        <div className="stat-info">
                            <h4>HIPAA Compliant</h4>
                            <p>Enterprise-grade security</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper">
                            <Clock size={24} />
                        </div>
                        <div className="stat-info">
                            <h4>24/7 Support</h4>
                            <p>Round-the-clock assistance</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper">
                            <Users size={24} />
                        </div>
                        <div className="stat-info">
                            <h4>10k+ Users</h4>
                            <p>Healthcare professionals</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="section services-section">
                <span className="section-subtitle">OUR SERVICES</span>
                <h2 className="section-title">Comprehensive Healthcare Solutions</h2>
                <p style={{ maxWidth: '600px', margin: '0 auto', color: '#666' }}>
                    Everything you need to manage your healthcare journey, from booking appointments to accessing lab results.
                </p>
                <div className="services-grid">
                    <div className="service-card">
                        <div className="service-icon"><Calendar size={32} /></div>
                        <h3>Appointments</h3>
                        <p>Book and manage appointments with our specialists online.</p>
                    </div>
                    <div className="service-card">
                        <div className="service-icon"><Stethoscope size={32} /></div>
                        <h3>Find Doctors</h3>
                        <p>Browse our network of experienced medical professionals.</p>
                    </div>
                    <div className="service-card">
                        <div className="service-icon"><Activity size={32} /></div>
                        <h3>Emergency Care</h3>
                        <p>24/7 emergency services with rapid response teams.</p>
                    </div>
                    <div className="service-card">
                        <div className="service-icon"><Pill size={32} /></div>
                        <h3>Pharmacy</h3>
                        <p>In-house pharmacy with a wide range of medications.</p>
                    </div>
                    <div className="service-card">
                        <div className="service-icon"><FlaskConical size={32} /></div>
                        <h3>Lab Results</h3>
                        <p>Access your laboratory test results securely online.</p>
                    </div>
                    <div className="service-card">
                        <div className="service-icon"><Video size={32} /></div>
                        <h3>Telemedicine</h3>
                        <p>Virtual consultations from the comfort of your home.</p>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="section about-section">
                <div className="about-content">
                    <div className="about-text">
                        <span className="section-subtitle">ABOUT MEDICORE</span>
                        <h2>Delivering Excellence in Healthcare Since 2010</h2>
                        <p>
                            MediCore Hospital is a leading healthcare institution dedicated to providing
                            world-class medical services with compassion and innovation. Our comprehensive
                            approach ensures every patient receives personalized care.
                        </p>
                        <div className="about-features">
                            <div className="feature-item">
                                <span className="feature-icon"><ShieldCheck size={20} /></span>
                                State-of-the-art medical equipment and facilities
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon"><ShieldCheck size={20} /></span>
                                Board-certified physicians across 20+ specialties
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon"><ShieldCheck size={20} /></span>
                                Integrated digital health records system
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon"><ShieldCheck size={20} /></span>
                                Patient-centered approach to healthcare delivery
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon"><ShieldCheck size={20} /></span>
                                Seamless appointment booking and management
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon"><ShieldCheck size={20} /></span>
                                Comprehensive billing and insurance processing
                            </div>
                        </div>
                    </div>
                    <div className="about-stats-grid">
                        <div className="about-stat-card">
                            <span className="about-stat-number">15+</span>
                            <span className="about-stat-label">Years of Service</span>
                        </div>
                        <div className="about-stat-card">
                            <span className="about-stat-number">200+</span>
                            <span className="about-stat-label">Medical Staff</span>
                        </div>
                        <div className="about-stat-card">
                            <span className="about-stat-number">50k+</span>
                            <span className="about-stat-label">Patients Served</span>
                        </div>
                        <div className="about-stat-card">
                            <span className="about-stat-number">98%</span>
                            <span className="about-stat-label">Patient Satisfaction</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Departments Section */}
            <section id="departments" className="section bg-light" style={{ backgroundColor: '#f9fafb', padding: '4rem 0' }}>
                <div className="landing-page-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                    <span className="section-subtitle" style={{ display: 'block', textAlign: 'center', color: 'var(--primary)', fontWeight: 'bold', marginBottom: '0.5rem' }}>OUR SPECIALTIES</span>
                    <h2 className="section-title" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>Departments & Specialists</h2>

                    <div className="departments-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {Array.from(new Set(doctors.map(d => d.specialization || d.spec))).filter(Boolean).map(dept => (
                            <div key={dept} className="department-card" style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{ padding: '1rem', backgroundColor: 'rgba(37, 99, 235, 0.1)', borderRadius: '50%', color: 'var(--primary)' }}>
                                        <Stethoscope size={24} />
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: '0' }}>{dept}</h3>
                                </div>
                                <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
                                    {doctors.filter(d => (d.specialization || d.spec) === dept).map(doc => (
                                        <li key={doc.email} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
                                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)' }}></div>
                                            <span>Dr. {doc.name || doc.username}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Doctor Availability Section */}
            <section id="availability" className="section" style={{ padding: '4rem 0' }}>
                <div className="landing-page-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                    <span className="section-subtitle" style={{ display: 'block', textAlign: 'center', color: 'var(--primary)', fontWeight: 'bold', marginBottom: '0.5rem' }}>SCHEDULE</span>
                    <h2 className="section-title" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>Doctor Availability</h2>

                    <div className="overflow-x-auto" style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                                <tr>
                                    <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: '#475569' }}>Doctor Name</th>
                                    <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: '#475569' }}>Specialization</th>
                                    <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: '#475569' }}>Availability</th>
                                    <th style={{ padding: '1rem 1.5rem', fontWeight: '600', color: '#475569' }}>Fees</th>
                                </tr>
                            </thead>
                            <tbody>
                                {doctors.map((doc, idx) => (
                                    <tr key={doc.email} style={{ borderBottom: idx !== doctors.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                                        <td style={{ padding: '1rem 1.5rem', fontWeight: '500' }}>Dr. {doc.name || doc.username}</td>
                                        <td style={{ padding: '1rem 1.5rem', color: '#64748b' }}>{doc.specialization || doc.spec}</td>
                                        <td style={{ padding: '1rem 1.5rem' }}>
                                            <span style={{ display: 'inline-block', padding: '0.25rem 0.75rem', backgroundColor: '#dcfce7', color: '#166534', fontSize: '0.875rem', fontWeight: '500', borderRadius: '9999px' }}>
                                                Available Today
                                            </span>
                                            <div style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.25rem' }}>10:00 AM - 04:00 PM</div>
                                        </td>
                                        <td style={{ padding: '1rem 1.5rem', fontWeight: '600', color: 'var(--primary)' }}>₹{doc.fees || doc.docFees}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="section contact-section">
                <div className="hero-tag" style={{ display: 'block', margin: '0 auto 20px', width: 'fit-content' }}>CONTACT US</div>
                <h2 className="section-title" style={{ textAlign: 'center' }}>Get in Touch</h2>
                <p style={{ maxWidth: '600px', margin: '0 auto 60px', color: '#666', textAlign: 'center' }}>
                    Have questions? We would love to hear from you. Send us a message and we will respond as soon as possible.
                </p>

                <div className="contact-container">
                    <div className="contact-info">
                        <div className="contact-card">
                            <div className="contact-icon"><Activity size={24} /></div> {/* Loc icon placeholder */}
                            <div className="contact-details">
                                <h4>Address</h4>
                                <p>123 Medical Center Drive, Healthcare City, HC 10001</p>
                            </div>
                        </div>
                        <div className="contact-card">
                            <div className="contact-icon"><Activity size={24} /></div> {/* Phone icon placeholder */}
                            <div className="contact-details">
                                <h4>Phone</h4>
                                <p>+1 (555) 000-1234</p>
                            </div>
                        </div>
                        <div className="contact-card">
                            <div className="contact-icon"><Activity size={24} /></div> {/* Email icon placeholder */}
                            <div className="contact-details">
                                <h4>Email</h4>
                                <p>contact@medicore.com</p>
                            </div>
                        </div>
                        <div className="contact-card">
                            <div className="contact-icon"><Clock size={24} /></div>
                            <div className="contact-details">
                                <h4>Hours</h4>
                                <p>Mon-Fri: 8AM-8PM, Sat: 9AM-5PM</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <form className="contact-form" onSubmit={handleContactSubmit}>
                            <div className="form-group">
                                <label>Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="John Doe"
                                    value={contactForm.name}
                                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    placeholder="john@example.com"
                                    value={contactForm.email}
                                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Phone Contact</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="1234567890"
                                    value={contactForm.contact}
                                    onChange={(e) => setContactForm({ ...contactForm, contact: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea
                                    className="form-textarea"
                                    placeholder="Tell us more about your inquiry..."
                                    value={contactForm.message}
                                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="btn-submit">Send Message</button>
                        </form>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="footer-content">
                    <p>2026 MediCore HMS. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
