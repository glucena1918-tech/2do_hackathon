<?php

namespace Database\Seeders;

use App\Models\Achievement;
use Illuminate\Database\Seeder;

class AchievementSeeder extends Seeder
{
    public function run(): void
    {
        $achievements = [
            [
                'name' => 'Primer paso',
                'slug' => 'primer-paso',
                'description' => 'Completaste tu primera sesión de entrenamiento.',
                'icon' => 'award',
                'category' => 'Constancia',
                'condition_type' => 'sessions',
                'condition_value' => 1,
            ],
            [
                'name' => 'Trío saludable',
                'slug' => 'trio-saludable',
                'description' => 'Entrenaste durante 3 días consecutivos.',
                'icon' => 'calendar',
                'category' => 'Constancia',
                'condition_type' => 'streak',
                'condition_value' => 3,
            ],
            [
                'name' => 'Semana de oro',
                'slug' => 'semana-de-oro',
                'description' => 'Entrenaste durante 7 días consecutivos.',
                'icon' => 'calendar-days',
                'category' => 'Constancia',
                'condition_type' => 'streak',
                'condition_value' => 7,
            ],
            [
                'name' => 'Mente curiosa',
                'slug' => 'mente-curiosa',
                'description' => 'Completaste al menos un ejercicio de cada categoría.',
                'icon' => 'compass',
                'category' => 'Exploración',
                'condition_type' => 'all_categories',
                'condition_value' => 1,
            ],
            [
                'name' => 'Constancia de bronce',
                'slug' => 'constancia-bronce',
                'description' => 'Completaste un total de 10 ejercicios cognitivos.',
                'icon' => 'sparkles',
                'category' => 'Progreso',
                'condition_type' => 'exercises_count',
                'condition_value' => 10,
            ],
            [
                'name' => 'Constancia de plata',
                'slug' => 'constancia-plata',
                'description' => 'Completaste un total de 30 ejercicios cognitivos.',
                'icon' => 'medal',
                'category' => 'Progreso',
                'condition_type' => 'exercises_count',
                'condition_value' => 30,
            ],
            [
                'name' => 'Superación',
                'slug' => 'superacion',
                'description' => 'Llegaste al Nivel 3 (Desafiante) en tu entrenamiento.',
                'icon' => 'trending-up',
                'category' => 'Progreso',
                'condition_type' => 'level',
                'condition_value' => 3,
            ],
        ];

        foreach ($achievements as $achievement) {
            Achievement::updateOrCreate(['slug' => $achievement['slug']], $achievement);
        }
    }
}
