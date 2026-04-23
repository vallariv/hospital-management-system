import React from 'react';
import Table, { TableRow, TableCell } from '../ui/Table';
import Button from '../ui/Button';
import { Trash2 } from 'lucide-react';

const DoctorList = ({ doctors, onDelete }) => {
    return (
        <Table headers={['Doctor Name', 'Specialization', 'Email', 'Fees', 'Action']}>
            {doctors.map(doc => (
                <TableRow key={doc.email}>
                    <TableCell>{doc.username || doc.name}</TableCell>
                    <TableCell>{doc.specialization || doc.spec}</TableCell>
                    <TableCell>{doc.email}</TableCell>
                    <TableCell>{doc.fees || doc.docFees}</TableCell>
                    <TableCell>
                        <Button variant="danger" size="sm" onClick={() => onDelete(doc.email)}>
                            <Trash2 size={16} /> Delete
                        </Button>
                    </TableCell>
                </TableRow>
            ))}
        </Table>
    );
};

export default DoctorList;
