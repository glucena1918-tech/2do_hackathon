<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\AuthenticationService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CaregiverAuthController extends Controller
{
    protected $authService;

    public function __construct(AuthenticationService $authService)
    {
        $this->authService = $authService;
    }

    public function showRegister()
    {
        return Inertia::render('Auth/CaregiverRegister');
    }

    public function register(Request $request)
    {
        $request->validate([
            // Caregiver data
            'caregiver_name' => 'required|string|max:255',
            'caregiver_email' => 'required|email|max:255|unique:caregivers,email',
            'caregiver_password' => 'required|string|min:6',
            'relationship' => 'nullable|string|max:255',
            
            // Elder user data
            'first_name' => 'required|string|max:255',
            'nickname' => 'nullable|string|max:255',
            'birth_year' => 'nullable|integer|min:1900|max:' . date('Y'),
            'pin' => 'required|string|size:4|regex:/^[0-9]+$/',
        ]);

        DB::transaction(function () use ($request) {
            // 1. Create the elder user
            $user = $this->authService->registerUser([
                'first_name' => $request->first_name,
                'nickname' => $request->nickname,
                'birth_year' => $request->birth_year,
                'pin' => $request->pin,
                'preferred_language' => 'es',
                'font_size' => 'large',
                'voice_enabled' => true,
                'speech_speed' => 'medium',
            ]);

            // 2. Create and link the caregiver
            $this->authService->registerCaregiver([
                'name' => $request->caregiver_name,
                'email' => strtolower($request->caregiver_email),
                'password' => $request->caregiver_password,
                'relationship' => $request->relationship,
                'notifications_enabled' => true,
            ], $user);

            // 3. Log in as the elder user, marked as caregiver
            Auth::login($user);
            session(['is_caregiver' => true, 'caregiver_logged_in' => true]);
        });

        return redirect()->route('caregiver.dashboard');
    }

    public function showLogin()
    {
        return Inertia::render('Auth/CaregiverLogin');
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $success = $this->authService->loginCaregiver($request->email, $request->password);

        if ($success) {
            $request->session()->regenerate();
            return redirect()->route('caregiver.dashboard');
        }

        return back()->withErrors([
            'email' => 'El correo o la contraseña son incorrectos.',
        ]);
    }

    public function showRecoverAccess()
    {
        return Inertia::render('Auth/RecoverAccess');
    }

    public function recoverAccess(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
        ]);

        // Mock sending password recovery or recovery pin to caregiver email for hackathon
        // In real app, we'd send an email. For demo, we just return a success message.
        return back()->with('status', 'Se ha enviado un enlace de recuperación al correo electrónico del cuidador.');
    }
}
