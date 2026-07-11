<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Services\AuthenticationService;
use Illuminate\Support\Facades\Auth;

class SetupController extends Controller
{
    protected $authService;

    public function __construct(AuthenticationService $authService)
    {
        $this->authService = $authService;
    }

    public function showAccessibility()
    {
        return Inertia::render('Setup/Accessibility', [
            'currentFontSize' => Auth::user()->font_size,
        ]);
    }

    public function saveAccessibility(Request $request)
    {
        $request->validate([
            'font_size' => 'required|string|in:standard,large,extra-large',
        ]);

        Auth::user()->update([
            'font_size' => $request->font_size,
        ]);

        if (Auth::user()->cognitiveAssessments()->exists()) {
            return back();
        }

        return redirect()->route('setup.audio');
    }

    public function showAudio()
    {
        return Inertia::render('Setup/Audio', [
            'voiceEnabled' => Auth::user()->voice_enabled,
            'speechSpeed' => Auth::user()->speech_speed,
        ]);
    }

    public function saveAudio(Request $request)
    {
        $request->validate([
            'voice_enabled' => 'required|boolean',
            'speech_speed' => 'required|string|in:slow,medium',
        ]);

        Auth::user()->update([
            'voice_enabled' => $request->voice_enabled,
            'speech_speed' => $request->speech_speed,
        ]);

        if (Auth::user()->cognitiveAssessments()->exists()) {
            return back();
        }

        return redirect()->route('setup.caregiver');
    }

    public function showCaregiverSetup()
    {
        return Inertia::render('Setup/CaregiverSetup');
    }

    public function saveCaregiverSetup(Request $request)
    {
        if ($request->has('skip') && $request->skip) {
            return redirect()->route('assessment.intro');
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'password' => 'required|string|min:6',
            'relationship' => 'nullable|string|max:255',
        ]);

        $this->authService->registerCaregiver([
            'name' => $request->name,
            'email' => strtolower($request->email),
            'password' => $request->password,
            'relationship' => $request->relationship,
            'notifications_enabled' => true,
        ], Auth::user());

        return redirect()->route('assessment.intro');
    }

    public function showSettings()
    {
        $user = Auth::user();
        return Inertia::render('Settings/Index', [
            'settings' => [
                'preferred_language' => $user->preferred_language,
                'font_size' => $user->font_size,
                'voice_enabled' => (bool)$user->voice_enabled,
                'speech_speed' => $user->speech_speed,
            ]
        ]);
    }

    public function saveSettings(Request $request)
    {
        $request->validate([
            'preferred_language' => 'required|string|in:es',
            'font_size' => 'required|string|in:standard,large,extra-large',
            'voice_enabled' => 'required|boolean',
            'speech_speed' => 'required|string|in:slow,medium',
        ]);

        Auth::user()->update([
            'preferred_language' => 'es',
            'font_size' => $request->font_size,
            'voice_enabled' => $request->voice_enabled,
            'speech_speed' => $request->speech_speed,
        ]);

        return back()->with('status', 'Ajustes de accesibilidad guardados correctamente.');
    }
}
