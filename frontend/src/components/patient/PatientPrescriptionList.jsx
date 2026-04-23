import React from 'react';
import { Download } from 'lucide-react';
import Table, { TableRow, TableCell } from '../ui/Table';

const PatientPrescriptionList = ({ prescriptions }) => {
    const handlePrint = (pres) => {
        const printWindow = window.open('', '_blank');
        const html = `
            <html>
            <head>
                <title>Prescription Report</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
                    .header { text-align: center; border-bottom: 2px solid #2563eb; padding-bottom: 20px; margin-bottom: 30px; }
                    .hospital-name { font-size: 24px; font-weight: bold; color: #2563eb; margin: 0; }
                    .doc-title { font-size: 18px; color: #666; margin: 5px 0 0 0; }
                    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 40px; }
                    .info-box { border: 1px solid #e5e7eb; padding: 15px; border-radius: 8px; }
                    .info-title { font-weight: bold; color: #6b7280; font-size: 12px; text-transform: uppercase; margin-bottom: 5px; }
                    .info-value { font-size: 16px; font-weight: 500; }
                    .section-title { font-size: 18px; font-weight: bold; border-bottom: 1px solid #e5e7eb; padding-bottom: 10px; margin-bottom: 20px; }
                    .details p { margin: 10px 0; font-size: 15px; }
                    .footer { margin-top: 60px; text-align: center; font-size: 12px; color: #9ca3af; }
                    .signature { margin-top: 50px; text-align: right; }
                    .signature-line { border-top: 1px solid #333; width: 200px; display: inline-block; padding-top: 5px; text-align: center; }
                    @media print {
                        body { -webkit-print-color-adjust: exact; }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1 class="hospital-name">Global HMS</h1>
                    <p class="doc-title">Official Medical Prescription</p>
                </div>
                
                <div class="info-grid">
                    <div class="info-box">
                        <div class="info-title">Patient Information</div>
                        <div class="info-value">${pres.fname} ${pres.lname}</div>
                        <div style="font-size: 14px; color: #666; margin-top: 5px;">Prescription ID: #${pres.ID || pres.id}</div>
                    </div>
                    <div class="info-box">
                        <div class="info-title">Appointment Details</div>
                        <div class="info-value">Dr. ${pres.doctor}</div>
                        <div style="font-size: 14px; color: #666; margin-top: 5px;">Date: ${pres.appdate} at ${pres.apptime}</div>
                    </div>
                </div>

                <div class="details">
                    <h2 class="section-title">Diagnosis & Medical Information</h2>
                    <p><strong>Disease / Symptoms:</strong> <span style="color: #4b5563;">${pres.disease || 'N/A'}</span></p>
                    <p><strong>Allergies:</strong> <span style="color: #4b5563;">${pres.allergy || 'None reported'}</span></p>
                    
                    <h2 class="section-title" style="margin-top: 40px;">Prescribed Medication</h2>
                    <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; border: 1px solid #e5e7eb; white-space: pre-wrap; font-family: monospace; font-size: 14px;">${pres.prescription}</div>
                </div>
                
                <div class="signature">
                    <div class="signature-line">
                        Dr. ${pres.doctor}<br>
                        <span style="font-size: 12px; color: #666;">Authorized Signature</span>
                    </div>
                </div>

                <div class="footer">
                    This is a computer generated document. For questions regarding this prescription, please contact Global HMS.
                </div>
                
                <script>
                    window.onload = function() { window.print(); window.onafterprint = function() { window.close(); } }
                </script>
            </body>
            </html>
        `;
        printWindow.document.write(html);
        printWindow.document.close();
    };

    return (
        <Table headers={['Doctor Name', 'Appt ID', 'Date', 'Time', 'Diseases', 'Allergies', 'Prescriptions', 'Action']}>
            {prescriptions.map((pres, index) => (
                <TableRow key={pres.ID || index}>
                    <TableCell>{pres.doctor}</TableCell>
                    <TableCell>{pres.ID || pres.id}</TableCell>
                    <TableCell>{pres.appdate}</TableCell>
                    <TableCell>{pres.apptime}</TableCell>
                    <TableCell>{pres.disease}</TableCell>
                    <TableCell>{pres.allergy}</TableCell>
                    <TableCell>{pres.prescription}</TableCell>
                    <TableCell>
                        <button
                            onClick={() => handlePrint(pres)}
                            className="text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                            style={{ backgroundColor: '#2563eb', color: 'white', padding: '0.375rem 0.75rem', borderRadius: '0.5rem', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <Download size={16} /> Download
                        </button>
                    </TableCell>
                </TableRow>
            ))}
        </Table>
    );
};

export default PatientPrescriptionList;
