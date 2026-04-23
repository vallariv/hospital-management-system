import React from 'react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';

const AddDoctorForm = ({ addDocForm, setAddDocForm, handleAddDoctor }) => {
    const handleChange = (e) => {
        setAddDocForm({ ...addDocForm, [e.target.name]: e.target.value });
    };

    return (
        <Card title="Add New Doctor" className="max-w-2xl mx-auto" style={{ maxWidth: '42rem', margin: '0 auto' }}>
            <form onSubmit={handleAddDoctor}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                    <Input
                        label="Doctor Name"
                        name="doctor"
                        value={addDocForm.doctor}
                        onChange={handleChange}
                        required
                    />

                    <div style={{ marginBottom: '1rem', display: 'flex', flexDirection: 'column' }}>
                        <label style={{ marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Specialization</label>
                        <select
                            className="form-control"
                            name="spec"
                            value={addDocForm.spec}
                            onChange={handleChange}
                            required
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
                            <option value="General">General</option>
                            <option value="Cardiologist">Cardiologist</option>
                            <option value="Neurologist">Neurologist</option>
                            <option value="Pediatrician">Pediatrician</option>
                            <option value="Gynecologyst">Gynecologyst</option>
                            <option value="Dermatologist">Dermatologist</option>
                            <option value="surgeon">surgeon</option>
                        </select>
                    </div>

                    <Input
                        label="Email ID"
                        type="email"
                        name="email"
                        value={addDocForm.email}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        value={addDocForm.password}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Fees"
                        name="docFees"
                        value={addDocForm.docFees}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mt-6 flex justify-end" style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <Button type="submit">Add Doctor</Button>
                </div>
            </form>
        </Card>
    );
};

export default AddDoctorForm;
