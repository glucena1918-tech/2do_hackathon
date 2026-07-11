<?php

use App\Http\Controllers\Auth\PINAuthController;
use App\Http\Controllers\Auth\CaregiverAuthController;
use Illuminate\Support\Facades\Route;

Route::middleware('guest')->group(function () {
    Route::get('/', [PINAuthController::class, 'showWelcome'])->name('welcome');
    
    // Elder Auth
    Route::get('login', [PINAuthController::class, 'showLogin'])->name('login');
    Route::post('login', [PINAuthController::class, 'login']);
    
    Route::get('register', [PINAuthController::class, 'showRegister'])->name('register');
    Route::post('register', [PINAuthController::class, 'register']);
    Route::get('register/pin', [PINAuthController::class, 'showCreatePin'])->name('register.pin');
    Route::post('register/pin', [PINAuthController::class, 'createPin']);
    
    // Caregiver Auth
    Route::get('caregiver/login', [CaregiverAuthController::class, 'showLogin'])->name('caregiver.login');
    Route::post('caregiver/login', [CaregiverAuthController::class, 'login']);
    Route::get('caregiver/register', [CaregiverAuthController::class, 'showRegister'])->name('caregiver.register');
    Route::post('caregiver/register', [CaregiverAuthController::class, 'register']);
    
    // Password Recovery
    Route::get('recover-access', [CaregiverAuthController::class, 'showRecoverAccess'])->name('recover-access');
    Route::post('recover-access', [CaregiverAuthController::class, 'recoverAccess']);
});

Route::middleware('auth')->group(function () {
    Route::post('logout', [PINAuthController::class, 'logout'])->name('logout');
});
