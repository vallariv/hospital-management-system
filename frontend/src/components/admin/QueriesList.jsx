import React from 'react';
import Table, { TableRow, TableCell } from '../ui/Table';

const QueriesList = ({ queries }) => {
    return (
        <Table headers={['Name', 'Email', 'Contact', 'Message']}>
            {queries.map((q, idx) => (
                <TableRow key={idx}>
                    <TableCell>{q.name}</TableCell>
                    <TableCell>{q.email}</TableCell>
                    <TableCell>{q.contact}</TableCell>
                    <TableCell>{q.message}</TableCell>
                </TableRow>
            ))}
        </Table>
    );
};

export default QueriesList;
