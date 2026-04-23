import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Heart, User, Stethoscope, ShieldCheck, ChevronRight, Users } from 'lucide-react';
import axios from 'axios';
import '../styles/Login.css';

const Login = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState('admin'); // admin, doctor, patient

    // Login State
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Map role to specific endpoint or payload expected by backend
            // Based on previous implementation:
            // Admin -> username/password
            // Doctor -> username/password
            // Patient -> email/password

            const payload = { ...formData, role };

            // Adjust payload keys based on role if needed (backend seems to expect username for admin/doc, email for patient)
            // For simplicity in this UI demo, we'll send both or map 'email' input to 'username' if role is not patient
            if (role !== 'patient') {
                payload.username = formData.email; // Using email input as username
                delete payload.email;
            }

            const res = await axios.post('/api/login', payload);

            if (res.data.success) {
                localStorage.setItem('user', JSON.stringify(res.data.user));
                localStorage.setItem('role', role);
                localStorage.setItem('token', res.data.token);
                // alert('Login Successful'); 
                // Navigate based on role
                if (role === 'patient') navigate('/patient-dashboard');
                else if (role === 'doctor') navigate('/doctor-dashboard');
                else navigate('/admin-dashboard');
            } else {
                alert(res.data.message || 'Invalid credentials');
            }
        } catch (error) {
            console.error(error);
            alert('Error logging in. Please check your credentials.');
        }
    };

    const getRoleIcon = () => {
        switch (role) {
            case 'admin': return <ShieldCheck size={20} />;
            case 'doctor': return <Stethoscope size={20} />;
            case 'patient': return <User size={20} />;
            default: return <User size={20} />;
        }
    };

    return (
        <div className="login-container">
            {/* Left Panel - Brand */}
            <div className="login-brand-panel">
                <div className="brand-header">
                    <div className="brand-logo-icon"><Heart size={28} fill="white" /></div>
                    <span className="brand-name">MediCore</span>
                </div>

                <div className="brand-content">
                    <h1 className="brand-title">Your Health, Our Priority</h1>
                    <p className="brand-subtitle">
                        Access your dashboard to manage appointments, view medical records, and connect with
                        healthcare professionals.
                    </p>
                </div>

                <div className="brand-footer">
                    <p>2026 MediCore HMS. All rights reserved.</p>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="login-form-panel">
                <div className="login-form-container">
                    <div className="login-header">
                        <h2 className="login-title">Welcome back</h2>
                        <p className="login-subtitle">Sign in to your account to continue</p>
                    </div>

                    <div className="role-selector-card">
                        <div className="role-header">
                            <h3 className="role-title">Select your role</h3>
                            <p className="role-subtitle">Choose how you want to sign in</p>
                        </div>

                        <div className="role-toggles">
                            <button
                                className={`role-btn ${role === 'admin' ? 'active' : ''}`}
                                onClick={() => setRole('admin')}
                            >
                                <ShieldCheck size={16} /> Admin
                            </button>
                            <button
                                className={`role-btn ${role === 'doctor' ? 'active' : ''}`}
                                onClick={() => setRole('doctor')}
                            >
                                <Stethoscope size={16} /> Doctor
                            </button>
                            <button
                                className={`role-btn ${role === 'patient' ? 'active' : ''}`}
                                onClick={() => setRole('patient')}
                            >
                                <User size={16} /> Patient
                            </button>
                        </div>

                        <form className="login-form" onSubmit={handleLogin}>
                            <div className="form-group-login">
                                <label className="form-label">{role === 'patient' ? 'Email' : 'Username'}</label>
                                <input
                                    type={role === 'patient' ? 'email' : 'text'}
                                    name="email"
                                    className="form-input-login"
                                    placeholder={role === 'patient' ? 'name@example.com' : 'Enter username'}
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group-login">
                                <div className="flex-between">
                                    <label className="form-label">Password</label>
                                    <div className="forgot-password">
                                        <a href="#">Forgot password?</a>
                                    </div>
                                </div>
                                <input
                                    type="password"
                                    name="password"
                                    className="form-input-login"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button type="submit" className="btn-login-submit">
                                Sign in as {role.charAt(0).toUpperCase() + role.slice(1)}
                            </button>
                        </form>
                    </div>

                    <div className="register-link">
                        Don't have an account? <Link to="/register">Register here</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
