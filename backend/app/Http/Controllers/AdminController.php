<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Appointment;
use App\Models\Contact;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function index()
    {
        // Dashboard stats and lists
        $doctors = User::where('role', 'doctor')->get();
        $patients = User::where('role', 'patient')->get();
        $appointments = Appointment::all();
        $queries = Contact::all();
        $staff = User::where('role', 'staff')->get();

        return response()->json([
            'success' => true,
            'doctors' => $doctors,
            'patients' => $patients,
            'appointments' => $appointments,
            'queries' => $queries,
            'staff' => $staff
        ]);
    }

    public function store(Request $request)
    {
        $action = $request->input('action');

        if ($action == 'add_doctor') {
            $request->validate([
                'doctor' => 'required|string',
                'password' => 'required|string',
                'email' => 'required|email|unique:users,email',
                'spec' => 'required|string',
                'docFees' => 'required|integer',
            ]);

            User::create([
                'name' => $request->doctor, // Using 'doctor' input as name
                'username' => $request->doctor, // Map doctor name to username for legacy login support
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => 'doctor',
                'specialization' => $request->spec,
                'fees' => $request->docFees,
            ]);

            return response()->json(['success' => true, 'message' => 'Doctor added successfully']);

        } elseif ($action == 'delete_doctor') {
             $email = $request->input('email');
             User::where('email', $email)->where('role', 'doctor')->delete();
             return response()->json(['success' => true, 'message' => 'Doctor deleted successfully']);
        } elseif ($action == 'add_staff') {
            $request->validate([
                'name' => 'required|string',
                'username' => 'required|string|unique:users,username',
                'email' => 'required|email|unique:users,email',
                'password' => 'required|string',
            ]);

            User::create([
                'name' => $request->name,
                'username' => $request->username,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => 'staff',
            ]);

            return response()->json(['success' => true, 'message' => 'Staff added successfully']);
        } elseif ($action == 'delete_staff') {
             $email = $request->input('email');
             User::where('email', $email)->where('role', 'staff')->delete();
             return response()->json(['success' => true, 'message' => 'Staff deleted successfully']);
        }

        return response()->json(['success' => false, 'message' => 'Invalid action']);
    }
}
