<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Appointment;
use App\Models\Prescription;
use Illuminate\Support\Facades\Auth;

class DoctorController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        if ($user->role !== 'doctor') {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 403);
        }

        // Appointments for this doctor
        // Legacy app stored doctor NAME in appointment table. 
        // We should query by name if possible, or migrate to ID. 
        // For now, let's query by name since we stored it as name.
        $appointments = Appointment::where('doctor', $user->username)->orWhere('doctor', $user->name)->get();
        
        // Prescriptions by this doctor
        $prescriptions = Prescription::where('doctor', $user->username)->orWhere('doctor', $user->name)->get();

        return response()->json([
            'success' => true,
            'appointments' => $appointments,
            'prescriptions' => $prescriptions
        ]);
    }

    public function store(Request $request)
    {
        $action = $request->input('action');

        if ($action == 'prescribe') {
            $request->validate([
                'pid' => 'required',
                'ID' => 'required', // Appointment ID
                'appdate' => 'required',
                'apptime' => 'required',
                'disease' => 'required',
                'allergy' => 'required',
                'prescription' => 'required',
                'doctor' => 'required'
            ]);

            Prescription::create([
                'doctor' => $request->doctor,
                'pid' => $request->pid, // Legacy PID
                'appointment_id' => $request->ID,
                'fname' => $request->fname ?? '',
                'lname' => $request->lname ?? '',
                'appdate' => $request->appdate,
                'apptime' => $request->apptime,
                'disease' => $request->disease,
                'allergy' => $request->allergy,
                'prescription' => $request->prescription,
            ]);

            return response()->json(['success' => true, 'message' => 'Prescription added']);

        } elseif ($action == 'cancel_appointment') {
             $id = $request->input('ID');
             $appt = Appointment::find($id);
             if ($appt) {
                 $appt->doctorStatus = 0;
                 $appt->save();
                 return response()->json(['success' => true, 'message' => 'Appointment cancelled successfully']);
             }
             return response()->json(['success' => false, 'message' => 'Appointment not found']);
        }

        return response()->json(['success' => false, 'message' => 'Invalid action']);
    }
}
