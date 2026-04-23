import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout/Layout';
import DoctorStats from './doctor/DoctorStats';
import DoctorAppointmentList from './doctor/DoctorAppointmentList';
import DoctorPrescriptionList from './doctor/DoctorPrescriptionList';
import DoctorPrescribeForm from './doctor/DoctorPrescribeForm';

const DoctorDashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [appointments, setAppointments] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [prescribeAppt, setPrescribeAppt] = useState(null);

    useEffect(() => {
        if (!user) {
            navigate('/');
        } else {
            fetchData();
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

            const res = await axios.get(`/api/doctor`, { headers });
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

    const handleCancel = async (ID) => {
        if (!confirm('Are you sure you want to cancel this appointment?')) return;
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Authorization': `Bearer ${token}` };
            const res = await axios.post('/api/doctor', { action: 'cancel_appointment', ID }, { headers });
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

    const handlePrescribeAppt = (appt) => {
        setPrescribeAppt(appt);
    };

    const handlePrescribeSubmit = async (formData) => {
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Authorization': `Bearer ${token}` };
            const payload = {
                action: 'prescribe',
                doctor: user.name || user.username,
                ...formData
            };
            const res = await axios.post('/api/doctor', payload, { headers });
            if (res.data.success) {
                alert(res.data.message);
                setPrescribeAppt(null);
                fetchData();
                setActiveTab('prescriptions');
            } else {
                alert(res.data.message);
            }
        } catch (error) {
            console.error(error);
            alert('Prescription failed');
        }
    };

    return (
        <Layout
            role="doctor"
            user={user}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
        >
            {activeTab === 'dashboard' && <DoctorStats setActiveTab={setActiveTab} />}

            {activeTab === 'appointments' && !prescribeAppt && (
                <div>
                    <h2 className="text-2xl font-bold mb-6">Appointment List</h2>
                    <DoctorAppointmentList appointments={appointments} onCancel={handleCancel} onPrescribe={handlePrescribeAppt} />
                </div>
            )}

            {activeTab === 'appointments' && prescribeAppt && (
                <DoctorPrescribeForm
                    appointment={prescribeAppt}
                    onPrescribe={handlePrescribeSubmit}
                    onCancelForm={() => setPrescribeAppt(null)}
                />
            )}

            {activeTab === 'prescriptions' && (
                <div>
                    <h2 className="text-2xl font-bold mb-6">Prescription List</h2>
                    <DoctorPrescriptionList prescriptions={prescriptions} />
                </div>
            )}
        </Layout>
    );
};

export default DoctorDashboard;
