import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const DoctorPrescribeForm = ({ appointment, onPrescribe, onCancelForm }) => {
    const [formData, setFormData] = useState({
        disease: '',
        allergy: '',
        prescription: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onPrescribe({
            ...formData,
            pid: appointment.pid,
            ID: appointment.id || appointment.ID,
            fname: appointment.fname,
            lname: appointment.lname,
            appdate: appointment.appdate,
            apptime: appointment.apptime,
        });
    };

    return (
        <Card className="max-w-2xl mx-auto p-6" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold" style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 'bold' }}>Prescribe for {appointment.fname} {appointment.lname}</h3>
                <Button variant="outline" size="sm" onClick={onCancelForm}>Close</Button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Disease</label>
                    <input
                        type="text"
                        name="disease"
                        className="form-input"
                        style={{ padding: '0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', width: '100%' }}
                        value={formData.disease}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Allergies</label>
                    <input
                        type="text"
                        name="allergy"
                        className="form-input"
                        style={{ padding: '0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', width: '100%' }}
                        value={formData.allergy}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Prescription</label>
                    <textarea
                        name="prescription"
                        className="form-input"
                        rows="4"
                        style={{ padding: '0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', width: '100%', resize: 'vertical' }}
                        value={formData.prescription}
                        onChange={handleChange}
                        required
                    />
                </div>

                <Button type="submit" className="w-full mt-4" style={{ marginTop: '1rem' }}>
                    Add Prescription
                </Button>
            </form>
        </Card>
    );
};

export default DoctorPrescribeForm;
