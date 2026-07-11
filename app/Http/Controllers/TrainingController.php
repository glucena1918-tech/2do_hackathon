<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Services\TrainingService;
use App\Services\ExerciseGeneratorService;
use Illuminate\Support\Facades\Auth;

class TrainingController extends Controller
{
    protected $trainingService;
    protected $generatorService;

    public function __construct(TrainingService $trainingService, ExerciseGeneratorService $generatorService)
    {
        $this->trainingService = $trainingService;
        $this->generatorService = $generatorService;
    }

    public function showSession()
    {
        $user = Auth::user();

        // 1. Force evaluation if none exists
        if (!$user->cognitiveAssessments()->exists()) {
            return redirect()->route('assessment.intro');
        }

        // 2. Start a new session
        $session = $this->trainingService->createTrainingSession($user);

        // 3. Generate exercises (4 exercises, 1 per category)
        $exercises = $this->generatorService->generateSessionExercises($user);

        return Inertia::render('Training/Session', [
            'session' => $session,
            'exercises' => $exercises,
        ]);
    }

    public function submitExercise(Request $request)
    {
        $request->validate([
            'session_id' => 'required|integer|exists:training_sessions,id',
            'variant_id' => 'required|integer|exists:exercise_variants,id',
            'score' => 'required|numeric|min:0|max:100',
            'mistakes' => 'required|integer|min:0',
            'hints_used' => 'nullable|integer|min:0',
            'response_time' => 'required|integer|min:0',
        ]);

        $this->trainingService->submitExerciseResult(
            $request->session_id,
            $request->variant_id,
            $request->score,
            $request->mistakes,
            $request->hints_used ?? 0,
            $request->response_time
        );

        return response()->json(['success' => true]);
    }

    public function finishSession(Request $request)
    {
        $request->validate([
            'session_id' => 'required|integer|exists:training_sessions,id',
        ]);

        $session = $this->trainingService->completeTrainingSession($request->session_id);

        session(['last_session_completed_id' => $session->id]);

        return redirect()->route('training.result');
    }

    public function showResult()
    {
        $sessionId = session('last_session_completed_id');

        $session = $sessionId 
            ? Auth::user()->trainingSessions()->with('sessionExercises.variant.exercise.category')->find($sessionId)
            : Auth::user()->trainingSessions()->with('sessionExercises.variant.exercise.category')->latest()->first();

        if (!$session) {
            return redirect()->route('home');
        }

        // Fetch achievements unlocked in the last 2 minutes (just unlocked)
        $achievements = Auth::user()->achievements()
            ->wherePivot('unlocked_at', '>=', now()->subMinutes(2))
            ->get();

        return Inertia::render('Training/Result', [
            'session' => $session,
            'achievements' => $achievements,
        ]);
    }
}
