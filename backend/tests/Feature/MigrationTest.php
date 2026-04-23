<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use App\Models\User;

class MigrationTest extends TestCase
{
    use RefreshDatabase; // Resets DB for each test

    public function test_admin_can_login()
    {
        // Seed admin
        $this->seed(\Database\Seeders\AdminUserSeeder::class);

        $response = $this->postJson('/api/login', [
            'username' => 'admin',
            'password' => 'admin123',
        ]);

        $response->assertStatus(200)
                 ->assertJson(['success' => true, 'role' => 'admin']);
    }

    public function test_patient_registration_and_login()
    {
        $response = $this->postJson('/api/register_patient', [
            'fname' => 'John',
            'lname' => 'Doe',
            'email' => 'john@example.com',
            'password' => 'password',
            'contact' => '1234567890',
            'gender' => 'Male',
        ]);

        $response->assertStatus(201)
                 ->assertJson(['success' => true, 'role' => 'patient']);

        // Test login
        $loginResponse = $this->postJson('/api/login', [
            'email' => 'john@example.com',
            'password' => 'password',
        ]);

        $loginResponse->assertStatus(200)
                      ->assertJson(['success' => true, 'role' => 'patient']);
    }
    
    public function test_admin_can_add_doctor()
    {
        $this->seed(\Database\Seeders\AdminUserSeeder::class);
        $login = $this->postJson('/api/login', ['username' => 'admin', 'password' => 'admin123']);
        $token = $login->json('token');

        $response = $this->postJson('/api/admin', [
            'action' => 'add_doctor',
            'doctor' => 'Dr. Smith',
            'password' => 'password',
            'email' => 'smith@example.com',
            'spec' => 'General',
            'docFees' => 500
        ], ['Authorization' => 'Bearer ' . $token]);

        $response->assertStatus(200)
                 ->assertJson(['success' => true]);

        $this->assertDatabaseHas('users', ['email' => 'smith@example.com', 'role' => 'doctor']);
    }
}
