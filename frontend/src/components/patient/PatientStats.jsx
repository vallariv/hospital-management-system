import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Calendar, Clock, FileText } from 'lucide-react';

const PatientStats = ({ setActiveTab }) => {
    const stats = [
        { label: 'Book My Appointment', icon: Calendar, action: 'Book Appointment', tab: 'book', color: 'bg-blue-500' },
        { label: 'My Appointments', icon: Clock, action: 'View History', tab: 'history', color: 'bg-green-500' },
        { label: 'Prescriptions', icon: FileText, action: 'View List', tab: 'prescriptions', color: 'bg-purple-500' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {stats.map((stat, index) => (
                <Card key={index} className="flex flex-col items-center justify-center text-center p-8 hover:transform hover:scale-105 transition-all duration-300" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '2rem' }}>
                    <div className={`p-4 rounded-full mb-4 ${stat.color} bg-opacity-10`} style={{ padding: '1rem', borderRadius: '50%', marginBottom: '1rem', backgroundColor: 'var(--bg-body)' }}>
                        <stat.icon size={40} className="text-primary" style={{ color: 'var(--primary)' }} />
                    </div>
                    <h3 className="text-xl font-semibold mb-4" style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: '600' }}>{stat.label}</h3>
                    <Button onClick={() => setActiveTab(stat.tab)}>
                        {stat.action}
                    </Button>
                </Card>
            ))}
        </div>
    );
};

export default PatientStats;
