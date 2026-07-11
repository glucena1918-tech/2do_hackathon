<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class PINAuthTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Test welcoming screen is rendered.
     */
    public function test_welcome_screen_can_be_rendered(): void
    {
        $response = $this->get('/');
        $response->assertStatus(200);
    }

    /**
     * Test register flow creates a temporary session.
     */
    public function test_user_registration_initial_step(): void
    {
        $response = $this->post('/register', [
            'first_name' => 'Gonzalo',
            'nickname' => 'Gonza',
            'birth_year' => 1950,
        ]);

        $response->assertRedirect('/register/pin');
        $this->assertEquals('Gonzalo', session('reg_first_name'));
        $this->assertEquals('Gonza', session('reg_nickname'));
        $this->assertEquals(1950, session('reg_birth_year'));
    }

    /**
     * Test registration can be completed by setting a PIN.
     */
    public function test_user_registration_completes_with_pin(): void
    {
        // Set temp session
        session([
            'reg_first_name' => 'Gonzalo',
            'reg_nickname' => 'Gonza',
            'reg_birth_year' => 1950,
        ]);

        $response = $this->post('/register/pin', [
            'pin' => '1234'
        ]);

        $response->assertRedirect('/setup/accessibility');
        
        $this->assertDatabaseHas('users', [
            'first_name' => 'Gonzalo',
            'nickname' => 'Gonza',
            'birth_year' => 1950,
        ]);

        $user = User::first();
        $this->assertTrue(Hash::check('1234', $user->pin_hash));
    }

    /**
     * Test a user can login with their PIN.
     */
    public function test_user_can_login_with_correct_pin(): void
    {
        $user = User::create([
            'first_name' => 'Gonzalo',
            'nickname' => 'Gonza',
            'birth_year' => 1950,
            'pin_hash' => Hash::make('1234'),
            'preferred_language' => 'es',
            'font_size' => 'large',
            'voice_enabled' => true,
            'speech_speed' => 'medium',
        ]);

        $response = $this->post('/login', [
            'first_name' => 'Gonzalo',
            'pin' => '1234',
        ]);

        $response->assertRedirect('/home');
        $this->assertAuthenticatedAs($user);
    }

    /**
     * Test user cannot login with incorrect PIN.
     */
    public function test_user_cannot_login_with_incorrect_pin(): void
    {
        User::create([
            'first_name' => 'Gonzalo',
            'pin_hash' => Hash::make('1234'),
        ]);

        $response = $this->post('/login', [
            'first_name' => 'Gonzalo',
            'pin' => '5555',
        ]);

        $response->assertSessionHasErrors('first_name');
        $this->assertGuest();
    }
}
