<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SetupController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Auth routes (PIN and Caregiver)
require __DIR__.'/auth.php';

// Protected Group
Route::middleware('auth')->group(function () {
    
    // Home / Initial Redirect
    Route::get('/home', [\App\Http\Controllers\HomeController::class, 'index'])->name('home');

    // Onboarding Setup Flow
    Route::prefix('setup')->name('setup.')->group(function () {
        Route::get('accessibility', [SetupController::class, 'showAccessibility'])->name('accessibility');
        Route::post('accessibility', [SetupController::class, 'saveAccessibility']);
        
        Route::get('audio', [SetupController::class, 'showAudio'])->name('audio');
        Route::post('audio', [SetupController::class, 'saveAudio']);
        
        Route::get('caregiver', [SetupController::class, 'showCaregiverSetup'])->name('caregiver');
        Route::post('caregiver', [SetupController::class, 'saveCaregiverSetup']);
    });

    // Evaluation / Initial Assessment
    Route::prefix('assessment')->name('assessment.')->group(function () {
        Route::get('intro', [\App\Http\Controllers\AssessmentController::class, 'showIntro'])->name('intro');
        Route::get('exercise', [\App\Http\Controllers\AssessmentController::class, 'showExercise'])->name('exercise');
        Route::post('submit', [\App\Http\Controllers\AssessmentController::class, 'submitAssessment'])->name('submit');
        Route::get('result', [\App\Http\Controllers\AssessmentController::class, 'showResult'])->name('result');
    });

    // Training Daily Sessions
    Route::prefix('training')->name('training.')->group(function () {
        Route::get('start', function () { return redirect()->route('training.session'); })->name('start');
        Route::get('session', [\App\Http\Controllers\TrainingController::class, 'showSession'])->name('session');
        Route::post('submit-exercise', [\App\Http\Controllers\TrainingController::class, 'submitExercise'])->name('submit');
        Route::post('finish', [\App\Http\Controllers\TrainingController::class, 'finishSession'])->name('finish');
        Route::get('result', [\App\Http\Controllers\TrainingController::class, 'showResult'])->name('result');
    });

    // Progress Tracking
    Route::get('progress', [\App\Http\Controllers\ProgressController::class, 'index'])->name('progress');

    // Achievements / Medals
    Route::get('achievements', [\App\Http\Controllers\AchievementController::class, 'index'])->name('achievements');

    // Configuration / Settings Settings
    Route::get('settings', [SetupController::class, 'showSettings'])->name('settings');
    Route::post('settings', [SetupController::class, 'saveSettings']);

    // Caregiver Dashboard Group
    Route::prefix('caregiver')->name('caregiver.')->group(function () {
        Route::get('dashboard', [\App\Http\Controllers\CaregiverController::class, 'showDashboard'])->name('dashboard');
        Route::get('reports', [\App\Http\Controllers\CaregiverController::class, 'showReports'])->name('reports');
        Route::post('reports/generate', [\App\Http\Controllers\CaregiverController::class, 'generateReport'])->name('reports.generate');
    });

    // Profile Settings
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});
