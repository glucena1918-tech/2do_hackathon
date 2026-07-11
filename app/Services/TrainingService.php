<?php

namespace App\Services;

use App\Models\User;
use App\Models\TrainingSession;
use App\Models\SessionExercise;
use App\Models\WeeklyStatistic;
use App\Models\MonthlyStatistic;
use App\Models\Achievement;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class TrainingService
{
    protected $difficultyService;

    public function __construct(AdaptiveDifficultyService $difficultyService)
    {
        $this->difficultyService = $difficultyService;
    }

    /**
     * Start a new daily training session.
     */
    public function createTrainingSession(User $user): TrainingSession
    {
        return TrainingSession::create([
            'user_id' => $user->id,
            'started_at' => now(),
            'completed' => false,
            'adaptive_level_used' => $user->difficulty_level ?: 1,
        ]);
    }

    /**
     * Record results for a single exercise within a session.
     */
    public function submitExerciseResult(int $sessionId, int $variantId, float $score, int $mistakes, int $hintsUsed, int $responseTime): SessionExercise
    {
        return SessionExercise::create([
            'session_id' => $sessionId,
            'exercise_variant_id' => $variantId,
            'score' => $score,
            'mistakes' => $mistakes,
            'hints_used' => $hintsUsed,
            'response_time' => $responseTime,
        ]);
    }

    /**
     * Finish the training session, computing scores, updating statistics, checking badges.
     */
    public function completeTrainingSession(int $sessionId): TrainingSession
    {
        return DB::transaction(function () use ($sessionId) {
            $session = TrainingSession::lockForUpdate()->findOrFail($sessionId);

            if ($session->completed) {
                return $session;
            }

            $exercises = $session->sessionExercises;
            $avgScore = $exercises->count() > 0 ? $exercises->avg('score') : 0;
            
            $finishedAt = now();
            $durationSeconds = (int) round(Carbon::parse($session->started_at)->diffInSeconds($finishedAt));

            $session->update([
                'finished_at' => $finishedAt,
                'duration_seconds' => $durationSeconds,
                'score' => $avgScore,
                'completed' => true,
            ]);

            $user = $session->user;

            // 1. Adjust adaptive difficulty
            $this->difficultyService->adjustUserDifficulty($user, $session);

            // 2. Aggregate statistics
            $this->aggregateStatistics($user, $session);

            // 3. Evaluate Achievements
            $this->evaluateAchievements($user);

            return $session;
        });
    }

    /**
     * Aggregate statistics for weekly/monthly reporting.
     */
    private function aggregateStatistics(User $user, TrainingSession $session): void
    {
        $date = Carbon::parse($session->finished_at);
        $week = $date->weekOfYear;
        $month = $date->month;
        $year = $date->year;

        // Fetch completed sessions in the current week
        $weeklySessions = $user->trainingSessions()
            ->where('completed', true)
            ->whereYear('finished_at', $year)
            ->where(function ($query) use ($date) {
                $query->whereBetween('finished_at', [
                    $date->copy()->startOfWeek(),
                    $date->copy()->endOfWeek()
                ]);
            })
            ->get();

        $weeklyCount = $weeklySessions->count();
        $weeklyAvgScore = $weeklySessions->avg('score') ?: 0;
        $weeklyAvgTime = $weeklySessions->avg('duration_seconds') ?: 0;

        WeeklyStatistic::updateOrCreate(
            ['user_id' => $user->id, 'week' => $week, 'year' => $year],
            [
                'average_score' => $weeklyAvgScore,
                'average_time' => (int) $weeklyAvgTime,
                'completed_sessions' => $weeklyCount,
                'memory_average' => $weeklyAvgScore, // Simplification for demo
                'attention_average' => $weeklyAvgScore,
                'language_average' => $weeklyAvgScore,
                'speed_average' => $weeklyAvgScore,
            ]
        );

        // Fetch completed sessions in current month
        $monthlySessions = $user->trainingSessions()
            ->where('completed', true)
            ->whereYear('finished_at', $year)
            ->whereMonth('finished_at', $month)
            ->get();

        $monthlyCount = $monthlySessions->count();
        $monthlyAvgScore = $monthlySessions->avg('score') ?: 0;
        $monthlyAvgTime = $monthlySessions->avg('duration_seconds') ?: 0;

        MonthlyStatistic::updateOrCreate(
            ['user_id' => $user->id, 'month' => $month, 'year' => $year],
            [
                'average_score' => $monthlyAvgScore,
                'average_time' => (int) $monthlyAvgTime,
                'completed_sessions' => $monthlyCount,
                'memory_average' => $monthlyAvgScore,
                'attention_average' => $monthlyAvgScore,
                'language_average' => $monthlyAvgScore,
                'speed_average' => $monthlyAvgScore,
            ]
        );
    }

    /**
     * Check conditions and unlock achievements for the user.
     */
    private function evaluateAchievements(User $user): void
    {
        $completedSessions = $user->trainingSessions()->where('completed', true)->get();
        $sessionsCount = $completedSessions->count();

        // Calculate current active streak
        $streak = $this->calculateActiveStreak($user);

        // Calculate total individual exercises completed
        $exercisesCount = SessionExercise::whereIn('session_id', $completedSessions->pluck('id'))->count();

        $unlockedIds = $user->achievements()->pluck('achievements.id')->toArray();
        $allAchievements = Achievement::all();

        foreach ($allAchievements as $achievement) {
            if (in_array($achievement->id, $unlockedIds)) {
                continue;
            }

            $shouldUnlock = false;

            switch ($achievement->condition_type) {
                case 'sessions':
                    if ($sessionsCount >= $achievement->condition_value) {
                        $shouldUnlock = true;
                    }
                    break;
                case 'streak':
                    if ($streak >= $achievement->condition_value) {
                        $shouldUnlock = true;
                    }
                    break;
                case 'exercises_count':
                    if ($exercisesCount >= $achievement->condition_value) {
                        $shouldUnlock = true;
                    }
                    break;
                case 'level':
                    if ($user->difficulty_level >= $achievement->condition_value) {
                        $shouldUnlock = true;
                    }
                    break;
                case 'all_categories':
                    // If they have done at least 1 of each of the 4 categories
                    $categoriesTrained = DB::table('session_exercises')
                        ->join('exercise_variants', 'session_exercises.exercise_variant_id', '=', 'exercise_variants.id')
                        ->join('exercises', 'exercise_variants.exercise_id', '=', 'exercises.id')
                        ->join('training_sessions', 'session_exercises.session_id', '=', 'training_sessions.id')
                        ->where('training_sessions.user_id', $user->id)
                        ->where('training_sessions.completed', true)
                        ->distinct('exercises.category_id')
                        ->count('exercises.category_id');

                    if ($categoriesTrained >= 4) {
                        $shouldUnlock = true;
                    }
                    break;
            }

            if ($shouldUnlock) {
                $user->achievements()->attach($achievement->id, ['unlocked_at' => now()]);
                
                // Log achievement unlock in notifications
                $user->notifications()->create([
                    'type' => 'achievement',
                    'title' => '¡Logro Desbloqueado!',
                    'message' => "¡Felicidades! Has ganado la medalla: {$achievement->name}. \"{$achievement->description}\"",
                ]);
            }
        }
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
        $today = Carbon::today();
        $yesterday = Carbon::yesterday();

        // If their last session wasn't today or yesterday, streak is broken (0)
        $latestSessionDate = Carbon::parse($dates[0]);
        if (!$latestSessionDate->isToday() && !$latestSessionDate->isYesterday()) {
            return 0;
        }

        $currentDate = $latestSessionDate;
        $streak = 1;

        for ($i = 1; $i < $dates->count(); $i++) {
            $prevDate = Carbon::parse($dates[$i]);
            if ($currentDate->diffInDays($prevDate) === 1) {
                $streak++;
                $currentDate = $prevDate;
            } else {
                break;
            }
        }

        return $streak;
    }
}
