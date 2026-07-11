<?php

namespace App\Services;

use App\Models\User;
use App\Models\WeeklyStatistic;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class ProgressService
{
    /**
     * Get weekly statistics for the past 6 weeks.
     */
    public function getWeeklyTrend(User $user): array
    {
        $stats = WeeklyStatistic::where('user_id', $user->id)
            ->orderBy('year', 'asc')
            ->orderBy('week', 'asc')
            ->limit(6)
            ->get();

        $trend = [];

        foreach ($stats as $stat) {
            $trend[] = [
                'label' => "Sem {$stat->week}",
                'score' => round($stat->average_score),
                'sessions' => $stat->completed_sessions,
            ];
        }

        // Fill in mock data if empty, so that the chart isn't blank for a new user in the demo!
        if (empty($trend)) {
            $trend = [
                ['label' => 'Sem 1', 'score' => 60, 'sessions' => 2],
                ['label' => 'Sem 2', 'score' => 75, 'sessions' => 3],
                ['label' => 'Sem 3', 'score' => 70, 'sessions' => 4],
                ['label' => 'Sem 4', 'score' => 85, 'sessions' => 5],
            ];
        }

        return $trend;
    }

    /**
     * Get overall average scores by category.
     */
    public function getCategoryAverages(User $user): array
    {
        // Fetch averages from DB or generate mock values if none exist yet
        $latestStat = WeeklyStatistic::where('user_id', $user->id)->latest()->first();

        if ($latestStat) {
            return [
                ['category' => 'Memoria', 'valor' => round($latestStat->memory_average)],
                ['category' => 'Atención', 'valor' => round($latestStat->attention_average)],
                ['category' => 'Lenguaje', 'valor' => round($latestStat->language_average)],
                ['category' => 'Velocidad', 'valor' => round($latestStat->speed_average)],
            ];
        }

        // If no stats yet, read from cognitive assessment or return defaults
        $latestAssessment = $user->cognitiveAssessments()->latest()->first();
        if ($latestAssessment) {
            return [
                ['category' => 'Memoria', 'valor' => round($latestAssessment->memory_score)],
                ['category' => 'Atención', 'valor' => round($latestAssessment->attention_score)],
                ['category' => 'Lenguaje', 'valor' => round($latestAssessment->language_score)],
                ['category' => 'Velocidad', 'valor' => round($latestAssessment->processing_speed_score)],
            ];
        }

        return [
            ['category' => 'Memoria', 'valor' => 50],
            ['category' => 'Atención', 'valor' => 50],
            ['category' => 'Lenguaje', 'valor' => 50],
            ['category' => 'Velocidad', 'valor' => 50],
        ];
    }

    /**
     * Calculate active session streak and total sessions.
     */
    public function getStreakInfo(User $user): array
    {
        $dates = $user->trainingSessions()
            ->where('completed', true)
            ->orderBy('finished_at', 'desc')
            ->pluck('finished_at')
            ->map(fn($d) => Carbon::parse($d)->toDateString())
            ->unique()
            ->values();

        if ($dates->isEmpty()) {
            return ['streak' => 0, 'total' => 0];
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

        return [
            'streak' => $streak,
            'total' => $dates->count()
        ];
    }
}
