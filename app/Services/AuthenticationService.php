<?php

namespace App\Services;

use App\Models\User;
use App\Models\Caregiver;
use App\Models\NotificationPreference;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AuthenticationService
{
    /**
     * Register a new elder user.
     */
    public function registerUser(array $data): User
    {
        return DB::transaction(function () use ($data) {
            $user = User::create([
                'first_name' => $data['first_name'],
                'nickname' => $data['nickname'] ?? null,
                'birth_year' => $data['birth_year'] ?? null,
                'pin_hash' => Hash::make($data['pin']),
                'preferred_language' => $data['preferred_language'] ?? 'es',
                'font_size' => $data['font_size'] ?? 'large',
                'voice_enabled' => $data['voice_enabled'] ?? true,
                'speech_speed' => $data['speech_speed'] ?? 'medium',
                'difficulty_level' => 1,
                'role' => 'user',
            ]);

            // Create default notification preferences
            NotificationPreference::create([
                'user_id' => $user->id,
                'enabled' => true,
                'preferred_time' => '10:00',
                'active_days' => ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
            ]);

            return $user;
        });
    }

    /**
     * Authenticate an elder user using First Name and PIN.
     */
    public function loginUser(string $firstName, string $pin): bool
    {
        $users = User::whereRaw('LOWER(first_name) = ?', [strtolower($firstName)])
            ->where('role', 'user')
            ->get();

        foreach ($users as $user) {
            if (Hash::check($pin, $user->pin_hash)) {
                Auth::login($user);
                $user->update(['last_login_at' => now()]);
                return true;
            }
        }

        return false;
    }

    /**
     * Register a new caregiver and link to an elder user.
     */
    public function registerCaregiver(array $data, User $user): Caregiver
    {
        return Caregiver::create([
            'user_id' => $user->id,
            'name' => $data['name'],
            'email' => $data['email'],
            'password_hash' => Hash::make($data['password']),
            'relationship' => $data['relationship'] ?? null,
            'notifications_enabled' => $data['notifications_enabled'] ?? true,
        ]);
    }

    /**
     * Authenticate a caregiver using email and password.
     */
    public function loginCaregiver(string $email, string $password): bool
    {
        $caregiver = Caregiver::where('email', strtolower($email))->first();

        if ($caregiver && Hash::check($password, $caregiver->password_hash)) {
            // Find corresponding user
            $user = $caregiver->user;
            if ($user) {
                // Log in as the elder user, but store that it is a caregiver session
                Auth::login($user);
                session(['is_caregiver' => true, 'caregiver_id' => $caregiver->id, 'caregiver_logged_in' => true]);
                return true;
            }
        }

        return false;
    }

    /**
     * Reset an elder user's PIN by their caregiver.
     */
    public function resetUserPin(User $user, string $newPin): bool
    {
        return $user->update([
            'pin_hash' => Hash::make($newPin)
        ]);
    }
}
