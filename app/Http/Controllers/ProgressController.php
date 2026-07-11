<?php

namespace App\Http\Controllers;

use App\Services\ProgressService;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ProgressController extends Controller
{
    protected $progressService;

    public function __construct(ProgressService $progressService)
    {
        $this->progressService = $progressService;
    }

    public function index()
    {
        $user = Auth::user();

        $weeklyTrend = $this->progressService->getWeeklyTrend($user);
        $categoryAverages = $this->progressService->getCategoryAverages($user);
        $streakInfo = $this->progressService->getStreakInfo($user);

        return Inertia::render('Progress/Dashboard', [
            'weeklyTrend' => $weeklyTrend,
            'categoryAverages' => $categoryAverages,
            'streakInfo' => $streakInfo,
        ]);
    }
}
