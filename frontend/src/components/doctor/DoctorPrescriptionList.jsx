import React from 'react';
import Table, { TableRow, TableCell } from '../ui/Table';

const DoctorPrescriptionList = ({ prescriptions }) => {
    return (
        <Table headers={['Patient ID', 'Name', 'Appt ID', 'Date', 'Time', 'Disease', 'Allergy', 'Prescription']}>
            {prescriptions.map(pres => (
                <TableRow key={pres.ID}>
                    <TableCell>{pres.pid}</TableCell>
                    <TableCell>{pres.fname} {pres.lname}</TableCell>
                    <TableCell>{pres.ID}</TableCell>
                    <TableCell>{pres.appdate}</TableCell>
                    <TableCell>{pres.apptime}</TableCell>
                    <TableCell>{pres.disease}</TableCell>
                    <TableCell>{pres.allergy}</TableCell>
                    <TableCell>{pres.prescription}</TableCell>
                </TableRow>
            ))}
        </Table>
    );
};

export default DoctorPrescriptionList;
