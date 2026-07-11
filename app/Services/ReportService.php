<?php

namespace App\Services;

use App\Models\User;
use App\Models\Report;
use App\Models\Caregiver;
use App\Models\WeeklyStatistic;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;
use Carbon\Carbon;

class ReportService
{
    protected $storageService;

    public function __construct(SupabaseStorageService $storageService)
    {
        $this->storageService = $storageService;
    }

    /**
     * Generate progress report for an elder user, upload it to Supabase Storage, and save in DB.
     */
    public function generateProgressReport(User $user): ?Report
    {
        $caregiver = $user->caregivers()->first();
        if (!$caregiver) {
            // Cannot generate report without caregiver setup
            return null;
        }

        // Fetch user data
        $sessions = $user->trainingSessions()
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        $totalSessions = $user->trainingSessions()->where('completed', true)->count();
        $avgScore = $user->trainingSessions()->where('completed', true)->avg('score') ?: 0;
        
        // Calculate streak
        $streak = $this->calculateActiveStreak($user);

        $generatedAt = now();
        $formattedDate = $generatedAt->format('Y-m-d_H-i-s');
        $filename = "reporte_progreso_{$user->id}_{$formattedDate}.pdf";

        // Render PDF HTML using barryvdh/laravel-dompdf
        $pdf = Pdf::loadView('reports.progress', [
            'user' => $user,
            'caregiver' => $caregiver,
            'sessions' => $sessions,
            'total_sessions' => $totalSessions,
            'avg_score' => $avgScore,
            'streak' => $streak,
            'generated_at' => $generatedAt->format('d/m/Y H:i'),
        ]);

        $pdfOutput = $pdf->output();

        // 1. Upload to Supabase Storage
        $publicUrl = $this->storageService->uploadFile($filename, $pdfOutput);

        if (!$publicUrl) {
            // Fallback: Save to local storage if Supabase upload fails
            $localPath = "reports/{$filename}";
            Storage::disk('public')->put($localPath, $pdfOutput);
            $publicUrl = asset("storage/{$localPath}");
        }

        // 2. Save report row in database
        return Report::create([
            'user_id' => $user->id,
            'filename' => $filename,
            'storage_path' => $publicUrl,
            'generated_at' => $generatedAt,
        ]);
    }

    private function calculateActiveStreak(User $user): int
    {
        $dates = $user->trainingSessions()
            ->where('completed', true)
            ->orderBy('finished_at', 'desc')
            ->pluck('finished_at')
            ->map(fn($d) => Carbon::parse($d)->toDateString())
            ->unique()
            ->values();

        if ($dates->isEmpty()) {
            return 0;
        }

        $streak = 0;
        $latestSessionDate = Carbon::parse($dates[0]);

        if ($latestSessionDate->isToday() || $latestSessionDate->isYesterday()) {
            $streak = 1;
            $currentDate = $latestSessionDate;

            for ($i = 1; $i < $dates->count(); $i++) {
                $prevDate = Carbon::parse($dates[$i]);
                if ($currentDate->diffInDays($prevDate) === 1) {
                    $streak++;
                    $currentDate = $prevDate;
                } else {
                    break;
                }
            }
        }

        return $streak;
    }
}
