<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use App\Models\Appointment;

class StaffController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        
        // Let staff view appointments (or any other relevant data you want to expose later)
        $appointments = Appointment::orderBy('appdate', 'desc')->get();

        return response()->json([
            'success' => true,
            'appointments' => $appointments
        ]);
    }
}
