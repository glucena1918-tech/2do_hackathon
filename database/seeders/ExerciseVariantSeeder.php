<?php

namespace Database\Seeders;

use App\Models\Exercise;
use App\Models\ExerciseVariant;
use Illuminate\Database\Seeder;

class ExerciseVariantSeeder extends Seeder
{
    public function run(): void
    {
        $variants = [];

        // 1. Secuencia de imágenes (MemorySequence)
        $ex1 = Exercise::where('slug', 'secuencia-imagenes')->first();
        if ($ex1) {
            // Difficulty 1
            $variants[] = [
                'exercise_id' => $ex1->id,
                'difficulty' => 1,
                'payload_json' => [
                    'sequence' => ['🍎', '🏠', '🚗'],
                    'exposure_seconds' => 5,
                    'options' => ['🍎', '🚗', '🏠', '🌳', '🌟']
                ],
                'estimated_seconds' => 30
            ];
            $variants[] = [
                'exercise_id' => $ex1->id,
                'difficulty' => 1,
                'payload_json' => [
                    'sequence' => ['🐱', '🐶', '🐔'],
                    'exposure_seconds' => 5,
                    'options' => ['🐶', '🐱', '🐔', '🐠', '🦋']
                ],
                'estimated_seconds' => 30
            ];
            // Difficulty 2
            $variants[] = [
                'exercise_id' => $ex1->id,
                'difficulty' => 2,
                'payload_json' => [
                    'sequence' => ['🍎', '🏠', '🚗', '🌳', '🌟'],
                    'exposure_seconds' => 7,
                    'options' => ['🍎', '🚗', '🏠', '🌳', '🌟', '🔔', '🐱', '🐶']
                ],
                'estimated_seconds' => 45
            ];
            // Difficulty 3
            $variants[] = [
                'exercise_id' => $ex1->id,
                'difficulty' => 3,
                'payload_json' => [
                    'sequence' => ['🍎', '🏠', '🚗', '🌳', '🌟', '🔔', '🐱'],
                    'exposure_seconds' => 9,
                    'options' => ['🍎', '🚗', '🏠', '🌳', '🌟', '🔔', '🐱', '🐶', '🐠', '🦋']
                ],
                'estimated_seconds' => 60
            ];
        }

        // 2. Recordar palabras (MemoryWords)
        $ex2 = Exercise::where('slug', 'recordar-palabras')->first();
        if ($ex2) {
            // Difficulty 1
            $variants[] = [
                'exercise_id' => $ex2->id,
                'difficulty' => 1,
                'payload_json' => [
                    'words' => ['Sol', 'Flor', 'Casa'],
                    'exposure_seconds' => 8,
                    'options' => ['Sol', 'Flor', 'Casa', 'Pan', 'Libro', 'Silla']
                ],
                'estimated_seconds' => 30
            ];
            // Difficulty 2
            $variants[] = [
                'exercise_id' => $ex2->id,
                'difficulty' => 2,
                'payload_json' => [
                    'words' => ['Árbol', 'Mesa', 'Cielo', 'Agua', 'Luz'],
                    'exposure_seconds' => 12,
                    'options' => ['Árbol', 'Mesa', 'Cielo', 'Agua', 'Luz', 'Viento', 'Tierra', 'Fuego', 'Piedra', 'Papel']
                ],
                'estimated_seconds' => 45
            ];
            // Difficulty 3
            $variants[] = [
                'exercise_id' => $ex2->id,
                'difficulty' => 3,
                'payload_json' => [
                    'words' => ['Zapato', 'Camisa', 'Pantalón', 'Sombrero', 'Guantes', 'Reloj', 'Gafas'],
                    'exposure_seconds' => 15,
                    'options' => ['Zapato', 'Camisa', 'Pantalón', 'Sombrero', 'Guantes', 'Reloj', 'Gafas', 'Corbata', 'Cinturón', 'Bolso', 'Botas', 'Anillo']
                ],
                'estimated_seconds' => 60
            ];
        }

        // 3. Encuentra el símbolo (AttentionSymbols)
        $ex3 = Exercise::where('slug', 'encuentra-simbolo')->first();
        if ($ex3) {
            // Difficulty 1
            $variants[] = [
                'exercise_id' => $ex3->id,
                'difficulty' => 1,
                'payload_json' => [
                    'target' => '⭐',
                    'grid' => [
                        ['⭐', '⭕', '❌'],
                        ['➕', '⭐', '⭕'],
                        ['❌', '➕', '⭕']
                    ],
                    'target_count' => 2
                ],
                'estimated_seconds' => 30
            ];
            // Difficulty 2
            $variants[] = [
                'exercise_id' => $ex3->id,
                'difficulty' => 2,
                'payload_json' => [
                    'target' => '🍀',
                    'grid' => [
                        ['🍀', '💎', '🎈', '🍀'],
                        ['🌸', '🍀', '💎', '🎈'],
                        ['🎈', '🌸', '🍀', '💎'],
                        ['💎', '🎈', '🌸', '🌸']
                    ],
                    'target_count' => 4
                ],
                'estimated_seconds' => 45
            ];
            // Difficulty 3
            $variants[] = [
                'exercise_id' => $ex3->id,
                'difficulty' => 3,
                'payload_json' => [
                    'target' => '🔔',
                    'grid' => [
                        ['🔔', '📦', '🔑', '🔔', '📦'],
                        ['🔑', '🔔', '📦', '🔑', '🔔'],
                        ['📦', '🔑', '🔔', '📦', '🔑'],
                        ['🔑', '📦', '🔑', '🔔', '📦'],
                        ['🔔', '🔑', '📦', '🔑', '🔔']
                    ],
                    'target_count' => 7
                ],
                'estimated_seconds' => 60
            ];
        }

        // 4. Selección rápida (AttentionSelection)
        $ex4 = Exercise::where('slug', 'seleccion-rapida')->first();
        if ($ex4) {
            // Difficulty 1
            $variants[] = [
                'exercise_id' => $ex4->id,
                'difficulty' => 1,
                'payload_json' => [
                    'category' => 'Animales',
                    'items' => [
                        ['item' => '🐱 Gato', 'match' => true],
                        ['item' => '🐶 Perro', 'match' => true],
                        ['item' => '🚗 Carro', 'match' => false],
                        ['item' => '🏠 Casa', 'match' => false]
                    ]
                ],
                'estimated_seconds' => 30
            ];
            // Difficulty 2
            $variants[] = [
                'exercise_id' => $ex4->id,
                'difficulty' => 2,
                'payload_json' => [
                    'category' => 'Frutas',
                    'items' => [
                        ['item' => '🍎 Manzana', 'match' => true],
                        ['item' => '🍌 Plátano', 'match' => true],
                        ['item' => '🍓 Fresa', 'match' => true],
                        ['item' => '🥦 Brócoli', 'match' => false],
                        ['item' => '🥕 Zanahoria', 'match' => false],
                        ['item' => '🥔 Papa', 'match' => false]
                    ]
                ],
                'estimated_seconds' => 45
            ];
            // Difficulty 3
            $variants[] = [
                'exercise_id' => $ex4->id,
                'difficulty' => 3,
                'payload_json' => [
                    'category' => 'Cosas de cocina',
                    'items' => [
                        ['item' => '🍳 Sartén', 'match' => true],
                        ['item' => '🍽️ Plato', 'match' => true],
                        ['item' => '🥄 Cuchara', 'match' => true],
                        ['item' => '🔪 Cuchillo', 'match' => true],
                        ['item' => '🛏️ Cama', 'match' => false],
                        ['item' => '🚗 Auto', 'match' => false],
                        ['item' => '🌳 Árbol', 'match' => false],
                        ['item' => '⚽ Balón', 'match' => false]
                    ]
                ],
                'estimated_seconds' => 60
            ];
        }

        // 5. Completar frases (LanguageComplete)
        $ex5 = Exercise::where('slug', 'completar-frases')->first();
        if ($ex5) {
            // Difficulty 1
            $variants[] = [
                'exercise_id' => $ex5->id,
                'difficulty' => 1,
                'payload_json' => [
                    'sentence' => 'El sol sale por la mañana y se oculta por la _____',
                    'options' => ['Noche', 'Ventana', 'Cocina'],
                    'correct' => 'Noche'
                ],
                'estimated_seconds' => 30
            ];
            $variants[] = [
                'exercise_id' => $ex5->id,
                'difficulty' => 1,
                'payload_json' => [
                    'sentence' => 'Usamos el paraguas cuando empieza a _____',
                    'options' => ['Llover', 'Cantar', 'Correr'],
                    'correct' => 'Llover'
                ],
                'estimated_seconds' => 30
            ];
            // Difficulty 2
            $variants[] = [
                'exercise_id' => $ex5->id,
                'difficulty' => 2,
                'payload_json' => [
                    'sentence' => 'Para cortar el papel de forma precisa, es mejor usar unas _____',
                    'options' => ['Tijeras', 'Cucharas', 'Reglas', 'Pinceles'],
                    'correct' => 'Tijeras'
                ],
                'estimated_seconds' => 45
            ];
            // Difficulty 3
            $variants[] = [
                'exercise_id' => $ex5->id,
                'difficulty' => 3,
                'payload_json' => [
                    'sentence' => 'El sastre utiliza aguja e hilo para coser y confeccionar la _____',
                    'options' => ['Ropa', 'Comida', 'Madera', 'Pintura'],
                    'correct' => 'Ropa'
                ],
                'estimated_seconds' => 60
            ];
        }

        // 6. Categorías (LanguageCategories)
        $ex6 = Exercise::where('slug', 'clasificar-palabras')->first();
        if ($ex6) {
            // Difficulty 1
            $variants[] = [
                'exercise_id' => $ex6->id,
                'difficulty' => 1,
                'payload_json' => [
                    'categories' => ['Frutas', 'Animales'],
                    'items' => [
                        ['name' => 'Manzana', 'category' => 'Frutas'],
                        ['name' => 'Perro', 'category' => 'Animales'],
                        ['name' => 'Plátano', 'category' => 'Frutas'],
                        ['name' => 'Gato', 'category' => 'Animales']
                    ]
                ],
                'estimated_seconds' => 30
            ];
            // Difficulty 2
            $variants[] = [
                'exercise_id' => $ex6->id,
                'difficulty' => 2,
                'payload_json' => [
                    'categories' => ['Transportes', 'Colores', 'Muebles'],
                    'items' => [
                        ['name' => 'Coche', 'category' => 'Transportes'],
                        ['name' => 'Azul', 'category' => 'Colores'],
                        ['name' => 'Silla', 'category' => 'Muebles'],
                        ['name' => 'Barco', 'category' => 'Transportes'],
                        ['name' => 'Rojo', 'category' => 'Colores'],
                        ['name' => 'Mesa', 'category' => 'Muebles']
                    ]
                ],
                'estimated_seconds' => 45
            ];
            // Difficulty 3
            $variants[] = [
                'exercise_id' => $ex6->id,
                'difficulty' => 3,
                'payload_json' => [
                    'categories' => ['Ropa', 'Herramientas', 'Instrumentos', 'Peces'],
                    'items' => [
                        ['name' => 'Camisa', 'category' => 'Ropa'],
                        ['name' => 'Martillo', 'category' => 'Herramientas'],
                        ['name' => 'Guitarra', 'category' => 'Instrumentos'],
                        ['name' => 'Tiburón', 'category' => 'Peces'],
                        ['name' => 'Pantalón', 'category' => 'Ropa'],
                        ['name' => 'Destornillador', 'category' => 'Herramientas'],
                        ['name' => 'Piano', 'category' => 'Instrumentos'],
                        ['name' => 'Salmón', 'category' => 'Peces']
                    ]
                ],
                'estimated_seconds' => 60
            ];
        }

        // 7. Comparación sencilla (SpeedComparison)
        $ex7 = Exercise::where('slug', 'comparacion-sencilla')->first();
        if ($ex7) {
            // Difficulty 1
            $variants[] = [
                'exercise_id' => $ex7->id,
                'difficulty' => 1,
                'payload_json' => [
                    'question' => '¿Cuál de estos animales es más grande?',
                    'options' => [
                        ['item' => '🐘 Elefante', 'correct' => true],
                        ['item' => '🐭 Ratón', 'correct' => false]
                    ]
                ],
                'estimated_seconds' => 20
            ];
            $variants[] = [
                'exercise_id' => $ex7->id,
                'difficulty' => 1,
                'payload_json' => [
                    'question' => '¿Cuál de estos objetos es más caliente?',
                    'options' => [
                        ['item' => '🔥 Fuego', 'correct' => true],
                        ['item' => '❄️ Hielo', 'correct' => false]
                    ]
                ],
                'estimated_seconds' => 20
            ];
            // Difficulty 2
            $variants[] = [
                'exercise_id' => $ex7->id,
                'difficulty' => 2,
                'payload_json' => [
                    'question' => '¿Cuál de estos animales puede volar?',
                    'options' => [
                        ['item' => '🦅 Águila', 'correct' => true],
                        ['item' => '🦁 León', 'correct' => false]
                    ]
                ],
                'estimated_seconds' => 20
            ];
            // Difficulty 3
            $variants[] = [
                'exercise_id' => $ex7->id,
                'difficulty' => 3,
                'payload_json' => [
                    'question' => '¿Cuál de estas frutas tiene cáscara más dura?',
                    'options' => [
                        ['item' => '🥥 Coco', 'correct' => true],
                        ['item' => '🍓 Fresa', 'correct' => false]
                    ]
                ],
                'estimated_seconds' => 20
            ];
        }

        // 8. Decisión rápida (SpeedDecision)
        $ex8 = Exercise::where('slug', 'decision-rapida')->first();
        if ($ex8) {
            // Difficulty 1
            $variants[] = [
                'exercise_id' => $ex8->id,
                'difficulty' => 1,
                'payload_json' => [
                    'statement' => 'El agua de mar es dulce.',
                    'correct' => false
                ],
                'estimated_seconds' => 15
            ];
            $variants[] = [
                'exercise_id' => $ex8->id,
                'difficulty' => 1,
                'payload_json' => [
                    'statement' => 'El sol brilla durante el día.',
                    'correct' => true
                ],
                'estimated_seconds' => 15
            ];
            // Difficulty 2
            $variants[] = [
                'exercise_id' => $ex8->id,
                'difficulty' => 2,
                'payload_json' => [
                    'statement' => 'Un año tiene doce meses completos.',
                    'correct' => true
                ],
                'estimated_seconds' => 15
            ];
            // Difficulty 3
            $variants[] = [
                'exercise_id' => $ex8->id,
                'difficulty' => 3,
                'payload_json' => [
                    'statement' => 'La luna brilla porque tiene luz propia.',
                    'correct' => false
                ],
                'estimated_seconds' => 15
            ];
        }

        foreach ($variants as $variant) {
            ExerciseVariant::create($variant);
        }
    }
}
