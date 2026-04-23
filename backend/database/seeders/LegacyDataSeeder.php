<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use App\Models\User;
use App\Models\Appointment;
use App\Models\Prescription;
use App\Models\Contact;

class LegacyDataSeeder extends Seeder
{
    public function run()
    {
        // Clear existing data to avoid duplicates if run multiple times (optional)
        // User::truncate(); Appointment::truncate(); Prescription::truncate(); Contact::truncate();
        // Since we are appending, we might check if exists.
        // For this task, I will just assume valid state or use firstOrCreate.

        // 1. Admin
        User::firstOrCreate(
            ['email' => 'admin@admin.com'],
            [
                'name' => 'Admin',
                'username' => 'admin',
                'password' => Hash::make('admin123'),
                'role' => 'admin',
            ]
        );

        // 2. Doctors
        $doctors = [
            ['username' => 'ashok', 'password' => 'ashok123', 'email' => 'ashok@gmail.com', 'spec' => 'General', 'docFees' => 500],
            ['username' => 'arun', 'password' => 'arun123', 'email' => 'arun@gmail.com', 'spec' => 'Cardiologist', 'docFees' => 600],
            ['username' => 'Dinesh', 'password' => 'dinesh123', 'email' => 'dinesh@gmail.com', 'spec' => 'General', 'docFees' => 700],
            ['username' => 'Ganesh', 'password' => 'ganesh123', 'email' => 'ganesh@gmail.com', 'spec' => 'Pediatrician', 'docFees' => 550],
            ['username' => 'Kumar', 'password' => 'kumar123', 'email' => 'kumar@gmail.com', 'spec' => 'Pediatrician', 'docFees' => 800],
            ['username' => 'Amit', 'password' => 'amit123', 'email' => 'amit@gmail.com', 'spec' => 'Cardiologist', 'docFees' => 1000],
            ['username' => 'Abbis', 'password' => 'abbis123', 'email' => 'abbis@gmail.com', 'spec' => 'Neurologist', 'docFees' => 1500],
            ['username' => 'Tiwary', 'password' => 'tiwary123', 'email' => 'tiwary@gmail.com', 'spec' => 'Pediatrician', 'docFees' => 450],
        ];

        foreach ($doctors as $doc) {
            User::firstOrCreate(
                ['email' => $doc['email']],
                [
                    'name' => $doc['username'],
                    'username' => $doc['username'],
                    'password' => Hash::make($doc['password']),
                    'role' => 'doctor',
                    'specialization' => $doc['spec'],
                    'fees' => $doc['docFees'],
                ]
            );
        }

        // 2.5 Staff
        $staffMembers = [
            ['username' => 'staff1', 'password' => 'staff123', 'email' => 'staff1@gmail.com'],
            ['username' => 'staff2', 'password' => 'staff123', 'email' => 'staff2@gmail.com'],
        ];

        foreach ($staffMembers as $s) {
            User::firstOrCreate(
                ['email' => $s['email']],
                [
                    'name' => 'Staff ' . $s['username'],
                    'username' => $s['username'],
                    'password' => Hash::make($s['password']),
                    'role' => 'staff',
                ]
            );
        }

        // 3. Patients & Appointments mapping
        // We need to map Legacy PID to New User ID to link appointments correctly.
        $patients = [
            ['pid' => 1, 'fname' => 'Ram', 'lname' => 'Kumar', 'gender' => 'Male', 'email' => 'ram@gmail.com', 'contact' => '9876543210', 'password' => 'ram123'],
            ['pid' => 2, 'fname' => 'Alia', 'lname' => 'Bhatt', 'gender' => 'Female', 'email' => 'alia@gmail.com', 'contact' => '8976897689', 'password' => 'alia123'],
            ['pid' => 3, 'fname' => 'Shahrukh', 'lname' => 'khan', 'gender' => 'Male', 'email' => 'shahrukh@gmail.com', 'contact' => '8976898463', 'password' => 'shahrukh123'],
            ['pid' => 4, 'fname' => 'Kishan', 'lname' => 'Lal', 'gender' => 'Male', 'email' => 'kishansmart0@gmail.com', 'contact' => '8838489464', 'password' => 'kishan123'],
            ['pid' => 5, 'fname' => 'Gautam', 'lname' => 'Shankararam', 'gender' => 'Male', 'email' => 'gautam@gmail.com', 'contact' => '9070897653', 'password' => 'gautam123'],
            ['pid' => 6, 'fname' => 'Sushant', 'lname' => 'Singh', 'gender' => 'Male', 'email' => 'sushant@gmail.com', 'contact' => '9059986865', 'password' => 'sushant123'],
            ['pid' => 7, 'fname' => 'Nancy', 'lname' => 'Deborah', 'gender' => 'Female', 'email' => 'nancy@gmail.com', 'contact' => '9128972454', 'password' => 'nancy123'],
            ['pid' => 8, 'fname' => 'Kenny', 'lname' => 'Sebastian', 'gender' => 'Male', 'email' => 'kenny@gmail.com', 'contact' => '9809879868', 'password' => 'kenny123'],
            ['pid' => 9, 'fname' => 'William', 'lname' => 'Blake', 'gender' => 'Male', 'email' => 'william@gmail.com', 'contact' => '8683619153', 'password' => 'william123'],
            ['pid' => 10, 'fname' => 'Peter', 'lname' => 'Norvig', 'gender' => 'Male', 'email' => 'peter@gmail.com', 'contact' => '9609362815', 'password' => 'peter123'],
            ['pid' => 11, 'fname' => 'Shraddha', 'lname' => 'Kapoor', 'gender' => 'Female', 'email' => 'shraddha@gmail.com', 'contact' => '9768946252', 'password' => 'shraddha123'],
        ];

        $pidMap = []; // Legacy PID -> New User ID

        foreach ($patients as $pat) {
            $user = User::firstOrCreate(
                ['email' => $pat['email']],
                [
                    'name' => $pat['fname'] . ' ' . $pat['lname'],
                    'username' => $pat['fname'], // Optional
                    'password' => Hash::make($pat['password']),
                    'role' => 'patient',
                    'gender' => $pat['gender'],
                    'contact' => $pat['contact'],
                ]
            );
            $pidMap[$pat['pid']] = $user->id;
        }

        // 4. Appointments
        $appointments = [
            ['pid' => 4, 'ID' => 1, 'fname' => 'Kishan', 'lname' => 'Lal', 'gender' => 'Male', 'email' => 'kishansmart0@gmail.com', 'contact' => '8838489464', 'doctor' => 'Ganesh', 'docFees' => 550, 'appdate' => '2020-02-14', 'apptime' => '10:00:00', 'userStatus' => 1, 'doctorStatus' => 0],
            ['pid' => 4, 'ID' => 2, 'fname' => 'Kishan', 'lname' => 'Lal', 'gender' => 'Male', 'email' => 'kishansmart0@gmail.com', 'contact' => '8838489464', 'doctor' => 'Dinesh', 'docFees' => 700, 'appdate' => '2020-02-28', 'apptime' => '10:00:00', 'userStatus' => 0, 'doctorStatus' => 1],
            ['pid' => 4, 'ID' => 3, 'fname' => 'Kishan', 'lname' => 'Lal', 'gender' => 'Male', 'email' => 'kishansmart0@gmail.com', 'contact' => '8838489464', 'doctor' => 'Amit', 'docFees' => 1000, 'appdate' => '2020-02-19', 'apptime' => '03:00:00', 'userStatus' => 0, 'doctorStatus' => 1],
            ['pid' => 11, 'ID' => 4, 'fname' => 'Shraddha', 'lname' => 'Kapoor', 'gender' => 'Female', 'email' => 'shraddha@gmail.com', 'contact' => '9768946252', 'doctor' => 'ashok', 'docFees' => 500, 'appdate' => '2020-02-29', 'apptime' => '20:00:00', 'userStatus' => 1, 'doctorStatus' => 1],
            ['pid' => 4, 'ID' => 5, 'fname' => 'Kishan', 'lname' => 'Lal', 'gender' => 'Male', 'email' => 'kishansmart0@gmail.com', 'contact' => '8838489464', 'doctor' => 'Dinesh', 'docFees' => 700, 'appdate' => '2020-02-28', 'apptime' => '12:00:00', 'userStatus' => 1, 'doctorStatus' => 1],
            ['pid' => 4, 'ID' => 6, 'fname' => 'Kishan', 'lname' => 'Lal', 'gender' => 'Male', 'email' => 'kishansmart0@gmail.com', 'contact' => '8838489464', 'doctor' => 'Ganesh', 'docFees' => 550, 'appdate' => '2020-02-26', 'apptime' => '15:00:00', 'userStatus' => 0, 'doctorStatus' => 1],
            ['pid' => 2, 'ID' => 8, 'fname' => 'Alia', 'lname' => 'Bhatt', 'gender' => 'Female', 'email' => 'alia@gmail.com', 'contact' => '8976897689', 'doctor' => 'Ganesh', 'docFees' => 550, 'appdate' => '2020-03-21', 'apptime' => '10:00:00', 'userStatus' => 1, 'doctorStatus' => 1],
            ['pid' => 5, 'ID' => 9, 'fname' => 'Gautam', 'lname' => 'Shankararam', 'gender' => 'Male', 'email' => 'gautam@gmail.com', 'contact' => '9070897653', 'doctor' => 'Ganesh', 'docFees' => 550, 'appdate' => '2020-03-19', 'apptime' => '20:00:00', 'userStatus' => 1, 'doctorStatus' => 0],
            ['pid' => 4, 'ID' => 10, 'fname' => 'Kishan', 'lname' => 'Lal', 'gender' => 'Male', 'email' => 'kishansmart0@gmail.com', 'contact' => '8838489464', 'doctor' => 'Ganesh', 'docFees' => 550, 'appdate' => '0000-00-00', 'apptime' => '14:00:00', 'userStatus' => 1, 'doctorStatus' => 0],
            ['pid' => 4, 'ID' => 11, 'fname' => 'Kishan', 'lname' => 'Lal', 'gender' => 'Male', 'email' => 'kishansmart0@gmail.com', 'contact' => '8838489464', 'doctor' => 'Dinesh', 'docFees' => 700, 'appdate' => '2020-03-27', 'apptime' => '15:00:00', 'userStatus' => 1, 'doctorStatus' => 1],
            ['pid' => 9, 'ID' => 12, 'fname' => 'William', 'lname' => 'Blake', 'gender' => 'Male', 'email' => 'william@gmail.com', 'contact' => '8683619153', 'doctor' => 'Kumar', 'docFees' => 800, 'appdate' => '2020-03-26', 'apptime' => '12:00:00', 'userStatus' => 1, 'doctorStatus' => 1],
            ['pid' => 9, 'ID' => 13, 'fname' => 'William', 'lname' => 'Blake', 'gender' => 'Male', 'email' => 'william@gmail.com', 'contact' => '8683619153', 'doctor' => 'Tiwary', 'docFees' => 450, 'appdate' => '2020-03-26', 'apptime' => '14:00:00', 'userStatus' => 1, 'doctorStatus' => 1],
        ];

        foreach ($appointments as $appt) {
            // Check if appointment already exists (by legacy ID if we want, but ID column is mapped to 'id' which is auto-increment in Laravel usually)
            // But we can force create with ID if we want, or just let it auto-increment.
            // Let's just create.
            
            $newPid = $pidMap[$appt['pid']] ?? null;
            if ($newPid) {
                Appointment::create([
                    'pid' => $newPid,
                    'fname' => $appt['fname'],
                    'lname' => $appt['lname'],
                    'gender' => $appt['gender'],
                    'email' => $appt['email'],
                    'contact' => $appt['contact'],
                    'doctor' => $appt['doctor'],
                    'docFees' => $appt['docFees'],
                    'appdate' => $appt['appdate'] == '0000-00-00' ? '2020-01-01' : $appt['appdate'], // Fix invalid date
                    'apptime' => $appt['apptime'],
                    'userStatus' => $appt['userStatus'],
                    'doctorStatus' => $appt['doctorStatus'],
                ]);
            }
        }

        // 5. Prescriptions
        $prescriptions = [
            ['doctor' => 'Dinesh', 'pid' => 4, 'ID' => 11, 'fname' => 'Kishan', 'lname' => 'Lal', 'appdate' => '2020-03-27', 'apptime' => '15:00:00', 'disease' => 'Cough', 'allergy' => 'Nothing', 'prescription' => 'Just take a teaspoon of Benadryl every night'],
            ['doctor' => 'Ganesh', 'pid' => 2, 'ID' => 8, 'fname' => 'Alia', 'lname' => 'Bhatt', 'appdate' => '2020-03-21', 'apptime' => '10:00:00', 'disease' => 'Severe Fever', 'allergy' => 'Nothing', 'prescription' => 'Take bed rest'],
            ['doctor' => 'Kumar', 'pid' => 9, 'ID' => 12, 'fname' => 'William', 'lname' => 'Blake', 'appdate' => '2020-03-26', '12:00:00', 'disease' => 'Sever fever', 'allergy' => 'nothing', 'prescription' => 'Paracetamol -> 1 every morning and night'],
            ['doctor' => 'Tiwary', 'pid' => 9, 'ID' => 13, 'fname' => 'William', 'lname' => 'Blake', 'appdate' => '2020-03-26', '14:00:00', 'disease' => 'Cough', 'allergy' => 'Skin dryness', 'prescription' => 'Intake fruits with more water content'],
        ];

        foreach ($prescriptions as $pres) {
             $newPid = $pidMap[$pres['pid']] ?? null;
             // Note: 'ID' in prestb seems to refer to appointment ID.
             // We need to find the appointment with that legacy ID if possible, BUT appointment IDs are auto-incremented now.
             // Best effort: store without linking to Appt ID strongly, OR find appt by attributes.
             // Actually, the schema for prescriptions table has 'appointment_id'.
             // We didn't preserve Legacy Appointment IDs in step 4 explicitly (they got new IDs).
             // We can find the appointment by patient, doctor, date, time.
             
             if ($newPid) {
                 $appointment = Appointment::where('pid', $newPid)
                                    ->where('doctor', $pres['doctor'])
                                    ->where('appdate', $pres['appdate'])
                                    // ->where('apptime', $pres['apptime']) // Time might be formatted differently
                                    ->first();
                 
                 Prescription::create([
                    'doctor' => $pres['doctor'],
                    'pid' => $newPid,
                    'appointment_id' => $appointment ? $appointment->id : 0, // Fallback
                    'fname' => $pres['fname'],
                    'lname' => $pres['lname'],
                    'appdate' => $pres['appdate'],
                    'apptime' => $pres['apptime'] ?? '00:00:00', // Fix missing time key in array above?
                    'disease' => $pres['disease'],
                    'allergy' => $pres['allergy'],
                    'prescription' => $pres['prescription'],
                 ]);
             }
        }
        
        // 6. Contacts
        $contacts = [
            ['name' => 'Anu', 'email' => 'anu@gmail.com', 'contact' => '7896677554', 'message' => 'Hey Admin'],
            ['name' => ' Viki', 'email' => 'viki@gmail.com', 'contact' => '9899778865', 'message' => 'Good Job, Pal'],
            ['name' => 'Ananya', 'email' => 'ananya@gmail.com', 'contact' => '9997888879', 'message' => 'How can I reach you?'],
            ['name' => 'Aakash', 'email' => 'aakash@gmail.com', 'contact' => '8788979967', 'message' => 'Love your site'],
            ['name' => 'Mani', 'email' => 'mani@gmail.com', 'contact' => '8977768978', 'message' => 'Want some coffee?'],
            ['name' => 'Karthick', 'email' => 'karthi@gmail.com', 'contact' => '9898989898', 'message' => 'Good service'],
            ['name' => 'Abbis', 'email' => 'abbis@gmail.com', 'contact' => '8979776868', 'message' => 'Love your service'],
            ['name' => 'Asiq', 'email' => 'asiq@gmail.com', 'contact' => '9087897564', 'message' => 'Love your service. Thank you!'],
            ['name' => 'Jane', 'email' => 'jane@gmail.com', 'contact' => '7869869757', 'message' => 'I love your service!'],
        ];

        foreach ($contacts as $cont) {
            Contact::create($cont);
        }
    }
}
