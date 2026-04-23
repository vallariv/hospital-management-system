import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout/Layout';
import AdminStats from './admin/AdminStats';
import DoctorList from './admin/DoctorList';
import PatientList from './admin/PatientList';
import AppointmentsList from './admin/AppointmentList';
import QueriesList from './admin/QueriesList';
import AddDoctorForm from './admin/AddDoctorForm';
import Button from './ui/Button';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [doctors, setDoctors] = useState([]);
    const [patients, setPatients] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [queries, setQueries] = useState([]);
    const [activeTab, setActiveTab] = useState('dashboard');

    const [addDocForm, setAddDocForm] = useState({
        doctor: '',
        password: '',
        spec: '',
        email: '',
        docFees: ''
    });

    useEffect(() => {
        if (!user) {
            navigate('/');
        } else {
            // Basic role check
            const role = localStorage.getItem('role');
            if (role !== 'admin') {
                navigate('/');
            } else {
                fetchData();
            }
        }
    }, [navigate, user]);

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Authorization': `Bearer ${token}` };
            const res = await axios.get(`/api/admin`, { headers });
            if (res.data.success) {
                setDoctors(res.data.doctors);
                setPatients(res.data.patients);
                setAppointments(res.data.appointments);
                setQueries(res.data.queries);
            } else {
                if (res.data.message === 'Unauthorized') navigate('/');
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleAddDoctor = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Authorization': `Bearer ${token}` };
            const res = await axios.post('/api/admin', {
                action: 'add_doctor',
                ...addDocForm
            }, { headers });
            if (res.data.success) {
                alert(res.data.message);
                fetchData();
                setAddDocForm({ doctor: '', password: '', spec: '', email: '', docFees: '' });
            } else {
                alert(res.data.message);
            }
        } catch (error) {
            console.error(error);
            alert('Failed to add doctor');
        }
    };

    const handleDeleteDoctor = async (email) => {
        if (!confirm('Are you sure you want to delete this doctor?')) return;
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Authorization': `Bearer ${token}` };
            const res = await axios.post('/api/admin', {
                action: 'delete_doctor',
                email: email
            }, { headers });
            if (res.data.success) {
                alert(res.data.message);
                fetchData();
            } else {
                alert(res.data.message);
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <Layout
            role="admin"
            user={user}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
        >
            {activeTab === 'dashboard' && <AdminStats setActiveTab={setActiveTab} />}

            {activeTab === 'doctors' && (
                <div>
                    <div className="flex justify-between items-center mb-6" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 className="text-2xl font-bold">Doctor List</h2>
                        <Button onClick={() => setActiveTab('add_doc')}>Add Doctor</Button>
                    </div>
                    <DoctorList doctors={doctors} onDelete={handleDeleteDoctor} />
                </div>
            )}

            {activeTab === 'patients' && (
                <div>
                    <h2 className="text-2xl font-bold mb-6">Patient List</h2>
                    <PatientList patients={patients} />
                </div>
            )}

            {activeTab === 'appointments' && (
                <div>
                    <h2 className="text-2xl font-bold mb-6">Appointment Details</h2>
                    <AppointmentList appointments={appointments} />
                </div>
            )}

            {activeTab === 'requests' && (
                <div>
                    <h2 className="text-2xl font-bold mb-6">Patient Requests</h2>
                    <QueriesList queries={queries} />
                </div>
            )}

            {activeTab === 'add_doc' && (
                <AddDoctorForm
                    addDocForm={addDocForm}
                    setAddDocForm={setAddDocForm}
                    handleAddDoctor={handleAddDoctor}
                />
            )}
        </Layout>
    );
};

export default AdminDashboard;
