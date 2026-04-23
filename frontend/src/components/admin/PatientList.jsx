import React from 'react';
import Table, { TableRow, TableCell } from '../ui/Table';

const PatientList = ({ patients }) => {
    return (
        <Table headers={['Patient ID', 'Full Name', 'Gender', 'Email', 'Contact']}>
            {patients.map(pat => (
                <TableRow key={pat.id || pat.pid}>
                    <TableCell>{pat.id || pat.pid}</TableCell>
                    <TableCell>{pat.name}</TableCell>
                    <TableCell>{pat.gender}</TableCell>
                    <TableCell>{pat.email}</TableCell>
                    <TableCell>{pat.contact}</TableCell>
                </TableRow>
            ))}
        </Table>
    );
};

export default PatientList;
