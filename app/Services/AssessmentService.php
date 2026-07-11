<?php

namespace App\Services;

use App\Models\User;
use App\Models\CognitiveAssessment;
use App\Models\Exercise;
use App\Models\ExerciseVariant;
use Illuminate\Support\Facades\DB;

class AssessmentService
{
    /**
     * Get the 6 exercises for the initial evaluation (Memoria x2, Atención x2, Lenguaje x1, Velocidad x1).
     */
    public function getAssessmentExercises(): array
    {
        $exercises = [];

        // 1. Memoria: Secuencia de imágenes (slug: secuencia-imagenes)
        $m1 = Exercise::where('slug', 'secuencia-imagenes')->first();
        if ($m1) {
            $variant = ExerciseVariant::where('exercise_id', $m1->id)->where('difficulty', 1)->first();
            if ($variant) $exercises[] = $this->formatExercisePayload($m1, $variant);
        }

        // 2. Memoria: Recordar palabras (slug: recordar-palabras)
        $m2 = Exercise::where('slug', 'recordar-palabras')->first();
        if ($m2) {
            $variant = ExerciseVariant::where('exercise_id', $m2->id)->where('difficulty', 1)->first();
            if ($variant) $exercises[] = $this->formatExercisePayload($m2, $variant);
        }

        // 3. Atención: Encuentra el símbolo (slug: encuentra-simbolo)
        $a1 = Exercise::where('slug', 'encuentra-simbolo')->first();
        if ($a1) {
            $variant = ExerciseVariant::where('exercise_id', $a1->id)->where('difficulty', 1)->first();
            if ($variant) $exercises[] = $this->formatExercisePayload($a1, $variant);
        }

        // 4. Atención: Selección rápida (slug: seleccion-rapida)
        $a2 = Exercise::where('slug', 'seleccion-rapida')->first();
        if ($a2) {
            $variant = ExerciseVariant::where('exercise_id', $a2->id)->where('difficulty', 1)->first();
            if ($variant) $exercises[] = $this->formatExercisePayload($a2, $variant);
        }

        // 5. Lenguaje: Completar frases (slug: completar-frases)
        $l1 = Exercise::where('slug', 'completar-frases')->first();
        if ($l1) {
            $variant = ExerciseVariant::where('exercise_id', $l1->id)->where('difficulty', 1)->first();
            if ($variant) $exercises[] = $this->formatExercisePayload($l1, $variant);
        }

        // 6. Velocidad: Decisión rápida (slug: decision-rapida)
        $v1 = Exercise::where('slug', 'decision-rapida')->first();
        if ($v1) {
            $variant = ExerciseVariant::where('exercise_id', $v1->id)->where('difficulty', 1)->first();
            if ($variant) $exercises[] = $this->formatExercisePayload($v1, $variant);
        }

        return $exercises;
    }

    private function formatExercisePayload(Exercise $exercise, ExerciseVariant $variant): array
    {
        return [
            'exercise_id' => $exercise->id,
            'variant_id' => $variant->id,
            'title' => $exercise->title,
            'slug' => $exercise->slug,
            'category_name' => $exercise->category->name,
            'category_slug' => $exercise->category->slug,
            'instructions' => $exercise->instructions,
            'component_name' => $exercise->component_name,
            'payload' => $variant->payload_json,
        ];
    }

    /**
     * Process and save the results of the initial evaluation.
     */
    public function saveAssessmentResults(User $user, array $results): CognitiveAssessment
    {
        return DB::transaction(function () use ($user, $results) {
            $scores = [
                'memoria' => [],
                'atencion' => [],
                'lenguaje' => [],
                'velocidad' => [],
            ];

            foreach ($results as $item) {
                $category = $item['category_slug']; // 'memoria', 'atencion', 'lenguaje', 'velocidad'
                $score = floatval($item['score']); // 0 to 100
                $scores[$category][] = $score;
            }

            // Calculate category averages
            $memoryScore = count($scores['memoria']) > 0 ? array_sum($scores['memoria']) / count($scores['memoria']) : 0;
            $attentionScore = count($scores['atencion']) > 0 ? array_sum($scores['atencion']) / count($scores['atencion']) : 0;
            $languageScore = count($scores['lenguaje']) > 0 ? array_sum($scores['lenguaje']) / count($scores['lenguaje']) : 0;
            $speedScore = count($scores['velocidad']) > 0 ? array_sum($scores['velocidad']) / count($scores['velocidad']) : 0;

            // Overall score
            $overallScore = ($memoryScore + $attentionScore + $languageScore + $speedScore) / 4;

            // Recommended Difficulty Level (if overall >= 75% -> level 2, else level 1)
            $difficultyRecommended = $overallScore >= 75 ? 2 : 1;

            // Save assessment record
            $assessment = CognitiveAssessment::create([
                'user_id' => $user->id,
                'memory_score' => $memoryScore,
                'attention_score' => $attentionScore,
                'language_score' => $languageScore,
                'processing_speed_score' => $speedScore,
                'overall_score' => $overallScore,
                'difficulty_recommended' => $difficultyRecommended,
                'completed_at' => now(),
            ]);

            // Update user difficulty level
            $user->update([
                'difficulty_level' => $difficultyRecommended
            ]);

            return $assessment;
        });
    }
}
