<?php

namespace App\Services;

use App\Models\User;
use App\Models\Exercise;
use App\Models\ExerciseVariant;
use App\Models\ExerciseCategory;

class ExerciseGeneratorService
{
    /**
     * Generate a session containing 4 exercises (1 per category: Memoria, Atención, Lenguaje, Velocidad)
     * matching the user's preferred difficulty level.
     */
    public function generateSessionExercises(User $user): array
    {
        $sessionExercises = [];
        $difficulty = $user->difficulty_level;

        // Fetch the 4 categories
        $categories = ExerciseCategory::all();

        foreach ($categories as $category) {
            // Find a random active exercise in this category
            $exercise = Exercise::where('category_id', $category->id)
                ->where('active', true)
                ->inRandomOrder()
                ->first();

            if ($exercise) {
                // Find a variant matching user's difficulty level. 
                // Fallback to closest available difficulty if exact level variant doesn't exist
                $variant = ExerciseVariant::where('exercise_id', $exercise->id)
                    ->where('difficulty', $difficulty)
                    ->first();

                if (!$variant) {
                    $variant = ExerciseVariant::where('exercise_id', $exercise->id)
                        ->orderByRaw('ABS(difficulty - ?)', [$difficulty])
                        ->first();
                }

                if ($variant) {
                    $sessionExercises[] = [
                        'exercise_id' => $exercise->id,
                        'variant_id' => $variant->id,
                        'title' => $exercise->title,
                        'slug' => $exercise->slug,
                        'category_name' => $category->name,
                        'category_slug' => $category->slug,
                        'instructions' => $exercise->instructions,
                        'component_name' => $exercise->component_name,
                        'payload' => $variant->payload_json,
                    ];
                }
            }
        }

        return $sessionExercises;
    }
}
