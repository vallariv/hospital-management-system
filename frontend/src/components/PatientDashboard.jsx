import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout/Layout';
import PatientStats from './patient/PatientStats';
import BookAppointmentForm from './patient/BookAppointmentForm';
import PatientHistoryList from './patient/PatientHistoryList';
import PatientPrescriptionList from './patient/PatientPrescriptionList';

const PatientDashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [appointments, setAppointments] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [activeTab, setActiveTab] = useState('dashboard');

    // Booking Form State
    const [bookForm, setBookForm] = useState({
        spec: '',
        doctor: '',
        docFees: '',
        appdate: '',
        apptime: ''
    });

    useEffect(() => {
        if (!user) {
            navigate('/');
        } else {
            fetchData();
            fetchDoctors();
        }
    }, [user, navigate]);

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/');
                return;
            }
            const headers = { 'Authorization': `Bearer ${token}` };

            const res = await axios.get(`/api/patient`, { headers });
            if (res.data.success) {
                setAppointments(res.data.appointments);
                setPrescriptions(res.data.prescriptions);
            } else {
                if (res.data.message === 'Unauthorized') navigate('/');
            }
        } catch (error) {
            console.error('Error fetching data', error);
        }
    };

    const fetchDoctors = async () => {
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Authorization': `Bearer ${token}` };
            const res = await axios.get('/api/patient/doctors', { headers });
            if (res.data.success) {
                setDoctors(res.data.doctors);
            }
        } catch (error) {
            console.error(error);
        }
    }

    const handleBook = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Authorization': `Bearer ${token}` };
            const payload = {
                action: 'book_appointment',
                fname: user.fname || user.name.split(' ')[0],
                lname: user.lname || user.name.split(' ').slice(1).join(' '),
                gender: user.gender || 'Male',
                email: user.email,
                contact: user.contact || '',
                ...bookForm
            };
            const res = await axios.post('/api/patient', payload, { headers });
            if (res.data.success) {
                alert(res.data.message);
                fetchData();
                setBookForm({ spec: '', doctor: '', docFees: '', appdate: '', apptime: '' });
                setActiveTab('history');
            } else {
                alert(res.data.message);
            }
        } catch (error) {
            console.error(error);
            alert('Booking failed');
        }
    };

    const handleCancel = async (ID) => {
        if (!confirm('Are you sure you want to cancel?')) return;
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Authorization': `Bearer ${token}` };
            const res = await axios.post('/api/patient', { action: 'cancel_appointment', ID }, { headers });
            if (res.data.success) {
                alert(res.data.message);
                fetchData();
            } else {
                alert(res.data.message);
            }
        } catch (error) {
            console.error(error);
            alert('Cancellation failed');
        }
    };

    return (
        <Layout
            role="patient"
            user={user}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
        >
            {activeTab === 'dashboard' && <PatientStats setActiveTab={setActiveTab} />}

            {activeTab === 'book' && (
                <BookAppointmentForm
                    bookForm={bookForm}
                    setBookForm={setBookForm}
                    handleBook={handleBook}
                    doctors={doctors}
                />
            )}

            {activeTab === 'history' && (
                <div>
                    <h2 className="text-2xl font-bold mb-6">Appointment History</h2>
                    <PatientHistoryList appointments={appointments} onCancel={handleCancel} />
                </div>
            )}

            {activeTab === 'prescriptions' && (
                <div>
                    <h2 className="text-2xl font-bold mb-6">Prescriptions</h2>
                    <PatientPrescriptionList prescriptions={prescriptions} />
                </div>
            )}
        </Layout>
    );
};

export default PatientDashboard;
