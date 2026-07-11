<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Services\ProgressService;
use Illuminate\Support\Facades\Auth;

class HomeController extends Controller
{
    protected $progressService;

    public function __construct(ProgressService $progressService)
    {
        $this->progressService = $progressService;
    }

    public function index(Request $request)
    {
        $user = Auth::user();

        // If caregiver clicks "Ir a la App Mayor", they pass ?simulate_elder=1
        if ($request->has('simulate_elder')) {
            session(['simulate_elder' => true]);
        }

        // If caregiver is logged in and not simulating elder, redirect to caregiver dashboard
        if (session('caregiver_logged_in') && !session('simulate_elder')) {
            return redirect()->route('caregiver.dashboard');
        }

        // 2. If not assessed yet, force assessment
        if (!$user->cognitiveAssessments()->exists()) {
            return redirect()->route('assessment.intro');
        }

        // 3. Check if trained today
        $alreadyTrainedToday = $user->trainingSessions()
            ->where('completed', true)
            ->whereDate('finished_at', today())
            ->exists();

        // 4. Get streak
        $streakInfo = $this->progressService->getStreakInfo($user);

        // 5. Select random motivational message
        $messages = [
            "¡Cada día es una oportunidad perfecta para ejercitar tu mente!",
            "¡El ejercicio cerebral mantiene tu mente ágil y joven!",
            "¡Qué alegría verte de nuevo! Vamos a divertirnos hoy.",
            "¡Tu constancia es tu superpoder, sigue así!",
            "¡Pequeños pasos todos los días logran grandes avances!"
        ];
        $motivation = $messages[array_rand($messages)];

        return Inertia::render('Home/Index', [
            'alreadyTrainedToday' => $alreadyTrainedToday,
            'streak' => $streakInfo['streak'],
            'motivationMessage' => $motivation,
        ]);
    }
}
