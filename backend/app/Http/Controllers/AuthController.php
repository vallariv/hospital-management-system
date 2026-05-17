<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'fname' => 'required|string',
            'lname' => 'required|string',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|min:6',
            'contact' => 'required|string',
            'gender' => 'required|string',
        ]);

        $user = User::create([
            'name' => $request->fname . ' ' . $request->lname,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'patient',
            'contact' => $request->contact,
            'gender' => $request->gender,
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Registration successful',
            'user' => $user,
            'token' => $token,
            'role' => 'patient'
        ], 201);
    }

    public function login(Request $request)
    {
        $user = null;

        if ($request->has('email') && $request->email) {
            // Patient login via email
            $user = User::where('email', $request->email)->first();
        } elseif ($request->has('username') && $request->username) {
            // Admin/Doctor login via username
            $user = User::where('username', $request->username)->first();
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Missing credentials'
            ], 400);
        }

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials'
            ], 401);
        }

        // Optionally enforce role check
        if ($request->has('role') && $request->role && $user->role !== $request->role) {
            return response()->json([
                'success' => false,
                'message' => 'Role mismatch. You are not registered as ' . $request->role
            ], 403);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'user' => $user,
            'token' => $token,
            'role' => $user->role
        ]);
    }
}
