<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Services\AssessmentService;
use Illuminate\Support\Facades\Auth;

class AssessmentController extends Controller
{
    protected $assessmentService;

    public function __construct(AssessmentService $assessmentService)
    {
        $this->assessmentService = $assessmentService;
    }

    public function showIntro()
    {
        // Redirect to home if they already have an assessment
        if (Auth::user()->cognitiveAssessments()->exists()) {
            return redirect()->route('home');
        }
        return Inertia::render('Assessment/Intro');
    }

    public function showExercise()
    {
        if (Auth::user()->cognitiveAssessments()->exists()) {
            return redirect()->route('home');
        }

        $exercises = $this->assessmentService->getAssessmentExercises();
        
        return Inertia::render('Assessment/Exercise', [
            'exercises' => $exercises
        ]);
    }

    public function submitAssessment(Request $request)
    {
        $request->validate([
            'results' => 'required|array|size:6',
            'results.*.category_slug' => 'required|string',
            'results.*.score' => 'required|numeric|min:0|max:100',
        ]);

        $assessment = $this->assessmentService->saveAssessmentResults(Auth::user(), $request->results);

        session(['last_assessment_id' => $assessment->id]);

        return redirect()->route('assessment.result');
    }

    public function showResult()
    {
        $assessmentId = session('last_assessment_id');
        
        $assessment = $assessmentId 
            ? Auth::user()->cognitiveAssessments()->find($assessmentId)
            : Auth::user()->cognitiveAssessments()->latest()->first();

        if (!$assessment) {
            return redirect()->route('home');
        }

        return Inertia::render('Assessment/Result', [
            'assessment' => $assessment
        ]);
    }
}
