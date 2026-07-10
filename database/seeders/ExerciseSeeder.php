<?php

namespace Database\Seeders;

use App\Models\Exercise;
use App\Models\ExerciseCategory;
use Illuminate\Database\Seeder;

class ExerciseSeeder extends Seeder
{
    public function run(): void
    {
        $memoria = ExerciseCategory::where('slug', 'memoria')->first()->id;
        $atencion = ExerciseCategory::where('slug', 'atencion')->first()->id;
        $lenguaje = ExerciseCategory::where('slug', 'lenguaje')->first()->id;
        $velocidad = ExerciseCategory::where('slug', 'velocidad')->first()->id;

        $exercises = [
            // Memoria
            [
                'category_id' => $memoria,
                'title' => 'Secuencia de imágenes',
                'slug' => 'secuencia-imagenes',
                'description' => 'Recuerda el orden de las imágenes mostradas y reordénalas.',
                'instructions' => 'Se mostrará una secuencia de imágenes por unos segundos. Cuando desaparezcan, colócalas en el mismo orden que las viste.',
                'estimated_duration' => 60,
                'minimum_level' => 1,
                'maximum_level' => 3,
                'component_name' => 'MemorySequence',
                'active' => true,
            ],
            [
                'category_id' => $memoria,
                'title' => 'Recordar palabras',
                'slug' => 'recordar-palabras',
                'description' => 'Memoriza una lista de palabras y luego indica cuáles viste.',
                'instructions' => 'Lee y memoriza las palabras presentadas en pantalla. Después, elige cuáles de las opciones mostradas estaban en la lista original.',
                'estimated_duration' => 60,
                'minimum_level' => 1,
                'maximum_level' => 3,
                'component_name' => 'MemoryWords',
                'active' => true,
            ],
            // Atención
            [
                'category_id' => $atencion,
                'title' => 'Encuentra el símbolo',
                'slug' => 'encuentra-simbolo',
                'description' => 'Busca y selecciona un símbolo específico dentro de un conjunto.',
                'instructions' => 'Observa el símbolo objetivo en la parte superior. Encuentra y toca todos los símbolos idénticos en la cuadrícula.',
                'estimated_duration' => 60,
                'minimum_level' => 1,
                'maximum_level' => 3,
                'component_name' => 'AttentionSymbols',
                'active' => true,
            ],
            [
                'category_id' => $atencion,
                'title' => 'Selección rápida',
                'slug' => 'seleccion-rapida',
                'description' => 'Encuentra elementos que pertenezcan a una categoría dada.',
                'instructions' => 'Se te pedirá seleccionar elementos de una categoría (por ejemplo: animales). Toca únicamente los elementos correctos.',
                'estimated_duration' => 60,
                'minimum_level' => 1,
                'maximum_level' => 3,
                'component_name' => 'AttentionSelection',
                'active' => true,
            ],
            // Lenguaje
            [
                'category_id' => $lenguaje,
                'title' => 'Completar frases',
                'slug' => 'completar-frases',
                'description' => 'Selecciona la palabra adecuada para completar la oración.',
                'instructions' => 'Lee la frase con atención y selecciona la palabra lógica que completa el espacio en blanco.',
                'estimated_duration' => 60,
                'minimum_level' => 1,
                'maximum_level' => 3,
                'component_name' => 'LanguageComplete',
                'active' => true,
            ],
            [
                'category_id' => $lenguaje,
                'title' => 'Clasificar palabras',
                'slug' => 'clasificar-palabras',
                'description' => 'Organiza los conceptos en las categorías correctas.',
                'instructions' => 'Clasifica las palabras que aparecen arrastrándolas o tocando la categoría correcta a la que pertenecen.',
                'estimated_duration' => 60,
                'minimum_level' => 1,
                'maximum_level' => 3,
                'component_name' => 'LanguageCategories',
                'active' => true,
            ],
            // Velocidad de Procesamiento
            [
                'category_id' => $velocidad,
                'title' => 'Comparación sencilla',
                'slug' => 'comparacion-sencilla',
                'description' => 'Elige rápidamente el elemento que cumpla con la regla.',
                'instructions' => 'Compara los dos elementos en pantalla y selecciona lo más rápido posible el que responda a la pregunta (ejemplo: ¿Cuál es más grande?).',
                'estimated_duration' => 60,
                'minimum_level' => 1,
                'maximum_level' => 3,
                'component_name' => 'SpeedComparison',
                'active' => true,
            ],
            [
                'category_id' => $velocidad,
                'title' => 'Decisión rápida',
                'slug' => 'decision-rapida',
                'description' => 'Responde Verdadero o Falso a afirmaciones muy sencillas.',
                'instructions' => 'Lee la afirmación y responde si es Verdadera o Falsa lo más rápido que puedas sin frustrarte.',
                'estimated_duration' => 60,
                'minimum_level' => 1,
                'maximum_level' => 3,
                'component_name' => 'SpeedDecision',
                'active' => true,
            ],
        ];

        foreach ($exercises as $exercise) {
            Exercise::updateOrCreate(['slug' => $exercise['slug']], $exercise);
        }
    }
}
