import React from 'react';
import Table, { TableRow, TableCell } from '../ui/Table';
import Button from '../ui/Button';

const DoctorAppointmentList = ({ appointments, onCancel, onPrescribe }) => {
    const getStatus = (app) => {
        if (app.userStatus == 1 && app.doctorStatus == 1) return { text: 'Active', color: 'green' };
        if (app.userStatus == 0 && app.doctorStatus == 1) return { text: 'Cancelled by Patient', color: 'red' };
        if (app.userStatus == 1 && app.doctorStatus == 0) return { text: 'Cancelled by You', color: 'orange' };
        return { text: 'Cancelled', color: 'gray' };
    };

    return (
        <Table headers={['Patient ID', 'Appt ID', 'Name', 'Gender', 'Contact', 'Date', 'Time', 'Status', 'Action']}>
            {appointments.map(app => {
                const status = getStatus(app);
                return (
                    <TableRow key={app.id || app.ID}>
                        <TableCell>{app.pid}</TableCell>
                        <TableCell>{app.id || app.ID}</TableCell>
                        <TableCell>{app.fname} {app.lname}</TableCell>
                        <TableCell>{app.gender}</TableCell>
                        <TableCell>{app.contact}</TableCell>
                        <TableCell>{app.appdate}</TableCell>
                        <TableCell>{app.apptime}</TableCell>
                        <TableCell>
                            <span style={{
                                color: status.color,
                                fontWeight: 'bold',
                                backgroundColor: `var(--bg-body)`,
                                padding: '0.25rem 0.5rem',
                                borderRadius: '0.25rem'
                            }}>
                                {status.text}
                            </span>
                        </TableCell>
                        <TableCell>
                            {(app.userStatus == 1 && app.doctorStatus == 1) ? (
                                <div className="flex gap-2" style={{ display: 'flex', gap: '0.5rem' }}>
                                    <Button variant="danger" size="sm" onClick={() => onCancel(app.id || app.ID)}>Cancel</Button>
                                    <Button size="sm" onClick={() => onPrescribe(app)}>Prescribe</Button>
                                </div>
                            ) : (
                                <span className="text-gray-400">Cancelled</span>
                            )}
                        </TableCell>
                    </TableRow>
                );
            })}
        </Table>
    );
};

export default DoctorAppointmentList;
