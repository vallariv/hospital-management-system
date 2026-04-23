import React from 'react';
import Table, { TableRow, TableCell } from '../ui/Table';

const AppointmentList = ({ appointments }) => {
    const getStatus = (app) => {
        if (app.userStatus == 1 && app.doctorStatus == 1) return { text: 'Active', color: 'green' };
        if (app.userStatus == 0 && app.doctorStatus == 1) return { text: 'Cancelled by Patient', color: 'red' };
        if (app.userStatus == 1 && app.doctorStatus == 0) return { text: 'Cancelled by Doctor', color: 'orange' };
        return { text: 'Cancelled', color: 'gray' };
    };

    return (
        <Table headers={['Appt ID', 'Patient ID', 'First Name', 'Last Name', 'Doctor', 'Date', 'Time', 'Status']}>
            {appointments.map(app => {
                const status = getStatus(app);
                return (
                    <TableRow key={app.ID}>
                        <TableCell>{app.ID}</TableCell>
                        <TableCell>{app.pid}</TableCell>
                        <TableCell>{app.fname}</TableCell>
                        <TableCell>{app.lname}</TableCell>
                        <TableCell>{app.doctor}</TableCell>
                        <TableCell>{app.appdate}</TableCell>
                        <TableCell>{app.apptime}</TableCell>
                        <TableCell>
                            <span style={{
                                color: status.color,
                                fontWeight: 'bold',
                                backgroundColor: `var(--bg-body)`, // Using variable for background
                                padding: '0.25rem 0.5rem',
                                borderRadius: '0.25rem'
                            }}>
                                {status.text}
                            </span>
                        </TableCell>
                    </TableRow>
                );
            })}
        </Table>
    );
};

export default AppointmentList;
