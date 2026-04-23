import React from 'react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';

const BookAppointmentForm = ({ bookForm, setBookForm, handleBook, doctors }) => {
    const uniqueSpecs = [...new Set(doctors.map(d => d.spec))];
    const filteredDoctors = bookForm.spec ? doctors.filter(d => d.spec === bookForm.spec) : [];

    const handleChange = (e) => {
        setBookForm({ ...bookForm, [e.target.name]: e.target.value });
    };

    return (
        <Card title="Create an Appointment" className="max-w-2xl mx-auto" style={{ maxWidth: '42rem', margin: '0 auto' }}>
            <form onSubmit={handleBook}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>

                    <div style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
                        <label style={{ marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Specialization</label>
                        <select
                            className="form-control"
                            name="spec"
                            value={bookForm.spec}
                            onChange={handleChange}
                            style={{
                                padding: '0.5rem 0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)',
                                fontSize: '1rem',
                                outline: 'none',
                                width: '100%',
                                backgroundColor: 'white'
                            }}
                        >
                            <option value="" disabled>Select Specialization</option>
                            {uniqueSpecs.map(spec => (
                                <option key={spec} value={spec}>{spec}</option>
                            ))}
                        </select>
                    </div>

                    <div style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
                        <label style={{ marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Doctor</label>
                        <select
                            className="form-control"
                            name="doctor"
                            value={bookForm.doctor}
                            onChange={(e) => {
                                const doc = doctors.find(d => d.username === e.target.value);
                                setBookForm({ ...bookForm, doctor: e.target.value, docFees: doc ? doc.docFees : '' });
                            }}
                            style={{
                                padding: '0.5rem 0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-color)',
                                fontSize: '1rem',
                                outline: 'none',
                                width: '100%',
                                backgroundColor: 'white'
                            }}
                        >
                            <option value="" disabled>Select Doctor</option>
                            {filteredDoctors.map(doc => (
                                <option key={doc.username} value={doc.username}>{doc.username}</option>
                            ))}
                        </select>
                    </div>

                    <Input
                        label="Consultancy Fees"
                        value={bookForm.docFees}
                        readOnly
                    />

                    <Input
                        label="Date"
                        type="date"
                        name="appdate"
                        value={bookForm.appdate}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Time"
                        type="time"
                        name="apptime"
                        value={bookForm.apptime}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mt-6 flex justify-end" style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <Button type="submit">Create New Entry</Button>
                </div>
            </form>
        </Card>
    );
};

export default BookAppointmentForm;
