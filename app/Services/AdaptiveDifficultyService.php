<?php

namespace App\Services;

use App\Models\User;
use App\Models\TrainingSession;

class AdaptiveDifficultyService
{
    /**
     * Evaluate performance of a completed session and adjust the user's difficulty level.
     */
    public function adjustUserDifficulty(User $user, TrainingSession $session): void
    {
        $currentLevel = $user->difficulty_level;
        $score = $session->score;

        $newLevel = $currentLevel;

        if ($score >= 85) {
            // Upgrade difficulty level if not already at maximum (3)
            if ($currentLevel < 3) {
                $newLevel = $currentLevel + 1;
            }
        } elseif ($score < 60) {
            // Downgrade difficulty level to avoid frustration, if not already at minimum (1)
            if ($currentLevel > 1) {
                $newLevel = $currentLevel - 1;
            }
        }

        if ($newLevel !== $currentLevel) {
            $user->update([
                'difficulty_level' => $newLevel
            ]);

            // Track adjustment in audit logs
            $user->auditLogs()->create([
                'action' => 'difficulty_adjusted',
                'details' => [
                    'previous_level' => $currentLevel,
                    'new_level' => $newLevel,
                    'triggering_session_id' => $session->id,
                    'session_score' => $score,
                ],
                'ip' => request()->ip()
            ]);
        }
    }
}
