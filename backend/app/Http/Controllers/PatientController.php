<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Appointment;
use App\Models\Prescription;
use Illuminate\Support\Facades\Auth;

class PatientController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        
        $appointments = Appointment::where('pid', $user->id)->get();
        $prescriptions = Prescription::where('pid', $user->id)->get();

        return response()->json([
            'success' => true,
            'appointments' => $appointments,
            'prescriptions' => $prescriptions
        ]);
    }

    public function store(Request $request)
    {
        $action = $request->input('action');

        if ($action == 'book_appointment') {
            $user = Auth::user();
            
            // Validate inputs
            $request->validate([
                'fname' => 'required',
                'lname' => 'required',
                'gender' => 'required',
                'email' => 'required',
                'contact' => 'required',
                'doctor' => 'required',
                'docFees' => 'required',
                'appdate' => 'required',
                'apptime' => 'required',
            ]);

            $appDate = $request->appdate;
            $appTime = $request->apptime;

            // Check for existing appointments for this doctor within 15 minutes
            $requestedTime = \Carbon\Carbon::parse("$appDate $appTime");
            $startTime = $requestedTime->copy()->subMinutes(14); // 14 mins to allow exact 15 min intervals
            $endTime = $requestedTime->copy()->addMinutes(14);

            $conflict = Appointment::where('doctor', $request->doctor)
                ->where('appdate', $appDate)
                ->whereTime('apptime', '>=', $startTime->format('H:i:s'))
                ->whereTime('apptime', '<=', $endTime->format('H:i:s'))
                ->where('userStatus', 1)
                ->where('doctorStatus', 1) // active appointments
                ->exists();

            if ($conflict) {
                return response()->json([
                    'success' => false, 
                    'message' => 'This time slot is unavailable. Please choose a time at least 15 minutes apart from other appointments.'
                ]);
            }

            Appointment::create([
                'pid' => $user->id, // Use authenticated user ID
                'fname' => $request->fname,
                'lname' => $request->lname,
                'gender' => $request->gender,
                'email' => $request->email,
                'contact' => $request->contact,
                'doctor' => $request->doctor,
                'docFees' => $request->docFees,
                'appdate' => $appDate,
                'apptime' => $appTime,
                'userStatus' => 1,
                'doctorStatus' => 1,
            ]);

            return response()->json(['success' => true, 'message' => 'Appointment booked successfully']);

        } elseif ($action == 'cancel_appointment') {
            $id = $request->input('ID');
            $appt = Appointment::find($id);
            if ($appt) {
                $appt->userStatus = 0;
                $appt->save();
                return response()->json(['success' => true, 'message' => 'Appointment cancelled successfully']);
            }
             return response()->json(['success' => false, 'message' => 'Appointment not found']);
        }

        return response()->json(['success' => false, 'message' => 'Invalid action']);
    }

    public function getDoctors()
    {
        $doctors = User::where('role', 'doctor')
                       ->select('username', 'specialization as spec', 'fees as docFees')
                       ->get();
        return response()->json(['success' => true, 'doctors' => $doctors]);
    }
}
