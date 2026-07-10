<?php

namespace Database\Seeders;

use App\Models\ExerciseCategory;
use Illuminate\Database\Seeder;

class ExerciseCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Memoria',
                'slug' => 'memoria',
                'icon' => 'brain',
                'description' => 'Ejercicios para estimular el recuerdo, la asociación y la memoria inmediata.',
            ],
            [
                'name' => 'Atención',
                'slug' => 'atencion',
                'icon' => 'eye',
                'description' => 'Ejercicios para estimular la concentración y la búsqueda visual.',
            ],
            [
                'name' => 'Lenguaje',
                'slug' => 'lenguaje',
                'icon' => 'message-square',
                'description' => 'Ejercicios para estimular la asociación de palabras y la comprensión.',
            ],
            [
                'name' => 'Velocidad',
                'slug' => 'velocidad',
                'icon' => 'zap',
                'description' => 'Ejercicios para trabajar la rapidez de decisión sin presión negativa.',
            ],
        ];

        foreach ($categories as $category) {
            ExerciseCategory::updateOrCreate(['slug' => $category['slug']], $category);
        }
    }
}
