<?php

namespace App\Http\Controllers;

use App\Services\ReportService;
use App\Services\ProgressService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CaregiverController extends Controller
{
    protected $reportService;
    protected $progressService;

    public function __construct(ReportService $reportService, ProgressService $progressService)
    {
        $this->reportService = $reportService;
        $this->progressService = $progressService;
    }

    public function showDashboard()
    {
        session()->forget('simulate_elder');
        $user = Auth::user(); // The logged in elder user linked to caregiver session
        $caregiver = $user->caregivers()->first();

        if (!$caregiver) {
            return redirect()->route('home');
        }

        // Fetch stats
        $weeklyTrend = $this->progressService->getWeeklyTrend($user);
        $categoryAverages = $this->progressService->getCategoryAverages($user);
        $streakInfo = $this->progressService->getStreakInfo($user);

        // Fetch recent training sessions
        $recentSessions = $user->trainingSessions()
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('Caregiver/Dashboard', [
            'caregiver' => $caregiver,
            'weeklyTrend' => $weeklyTrend,
            'categoryAverages' => $categoryAverages,
            'streakInfo' => $streakInfo,
            'recentSessions' => $recentSessions,
        ]);
    }

    public function showReports()
    {
        $user = Auth::user();
        $reports = $user->reports()->orderBy('generated_at', 'desc')->get();

        return Inertia::render('Caregiver/Reports', [
            'reports' => $reports
        ]);
    }

    public function generateReport()
    {
        $user = Auth::user();
        $report = $this->reportService->generateProgressReport($user);

        if ($report) {
            return back()->with('status', 'Reporte PDF generado y guardado en almacenamiento en la nube correctamente.');
        }

        return back()->withErrors(['error' => 'No se pudo generar el reporte. Verifique que exista un cuidador configurado.']);
    }
}
