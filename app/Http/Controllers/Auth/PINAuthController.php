<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\AuthenticationService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class PINAuthController extends Controller
{
    protected $authService;

    public function __construct(AuthenticationService $authService)
    {
        $this->authService = $authService;
    }

    public function showWelcome()
    {
        if (Auth::check()) {
            return redirect()->route('home');
        }
        return Inertia::render('Auth/Welcome');
    }

    public function showRegister()
    {
        return Inertia::render('Auth/Register');
    }

    public function register(Request $request)
    {
        $request->validate([
            'first_name' => 'required|string|max:255',
            'nickname' => 'nullable|string|max:255',
            'birth_year' => 'nullable|integer|min:1900|max:' . date('Y'),
        ]);

        session(['reg_first_name' => $request->first_name]);
        session(['reg_nickname' => $request->nickname]);
        session(['reg_birth_year' => $request->birth_year]);

        return redirect()->route('register.pin');
    }

    public function showCreatePin()
    {
        if (!session('reg_first_name')) {
            return redirect()->route('register');
        }
        return Inertia::render('Auth/CreatePin');
    }

    public function createPin(Request $request)
    {
        $request->validate([
            'pin' => 'required|string|size:4|regex:/^[0-9]+$/',
        ]);

        if (!session('reg_first_name')) {
            return redirect()->route('register');
        }

        $user = $this->authService->registerUser([
            'first_name' => session('reg_first_name'),
            'nickname' => session('reg_nickname'),
            'birth_year' => session('reg_birth_year'),
            'pin' => $request->pin,
        ]);

        // Clean session
        session()->forget(['reg_first_name', 'reg_nickname', 'reg_birth_year']);

        // Log in the user
        Auth::login($user);

        // Redirect to onboarding setup (Accessibility)
        return redirect()->route('setup.accessibility');
    }

    public function showLogin()
    {
        return Inertia::render('Auth/Login');
    }

    public function login(Request $request)
    {
        $request->validate([
            'first_name' => 'required|string',
            'pin' => 'required|string|size:4',
        ]);

        $success = $this->authService->loginUser($request->first_name, $request->pin);

        if ($success) {
            $request->session()->regenerate();
            return redirect()->intended(route('home'));
        }

        return back()->withErrors([
            'first_name' => 'El nombre o el PIN son incorrectos.',
        ]);
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('welcome');
    }
}
