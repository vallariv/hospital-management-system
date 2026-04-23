<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\DoctorController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\StaffController;

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register_patient', [AuthController::class, 'register']); // Match legacy endpoint name or use register

Route::post('/contact', function (Request $request) {
    $request->validate([
        'name' => 'required|string',
        'email' => 'required|email',
        'contact' => 'required|string',
        'message' => 'required|string',
    ]);
    \App\Models\Contact::create($request->all());
    return response()->json(['success' => true, 'message' => 'Message sent successfully!']);
});

Route::get('/public/doctors', function () {
    return response()->json([
        'success' => true,
        'doctors' => \App\Models\User::where('role', 'doctor')->get()
    ]);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Admin Routes
    Route::get('/admin', [AdminController::class, 'index']); // Dashboard data
    Route::post('/admin', [AdminController::class, 'store']); // Add/Delete doctor (legacy used POST for both)

    // Doctor Routes
    Route::get('/doctor', [DoctorController::class, 'index']);
    Route::post('/doctor', [DoctorController::class, 'store']);

    // Patient Routes
    Route::get('/patient', [PatientController::class, 'index']);
    Route::post('/patient', [PatientController::class, 'store']);
    Route::get('/patient/doctors', [PatientController::class, 'getDoctors']);

    // Staff Routes
    Route::get('/staff', [StaffController::class, 'index']);
});
