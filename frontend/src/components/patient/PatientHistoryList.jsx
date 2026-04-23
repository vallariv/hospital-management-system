import React from 'react';
import Table, { TableRow, TableCell } from '../ui/Table';
import Button from '../ui/Button';

const PatientHistoryList = ({ appointments, onCancel }) => {
    const getStatus = (app) => {
        if (app.userStatus == 1 && app.doctorStatus == 1) return { text: 'Active', color: 'green' };
        if (app.userStatus == 0 && app.doctorStatus == 1) return { text: 'Cancelled by You', color: 'orange' };
        if (app.userStatus == 1 && app.doctorStatus == 0) return { text: 'Cancelled by Doctor', color: 'red' };
        return { text: 'Cancelled', color: 'gray' };
    };

    return (
        <Table headers={['Doctor Name', 'Fees', 'Date', 'Time', 'Status', 'Action']}>
            {appointments.map(app => {
                const status = getStatus(app);
                return (
                    <TableRow key={app.ID}>
                        <TableCell>{app.doctor}</TableCell>
                        <TableCell>{app.docFees}</TableCell>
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
                                <Button variant="danger" size="sm" onClick={() => onCancel(app.ID)}>Cancel</Button>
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

export default PatientHistoryList;
