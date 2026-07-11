<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\User;
use App\Models\TrainingSession;
use App\Models\ExerciseCategory;
use App\Models\Exercise;
use App\Models\ExerciseVariant;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class TrainingTest extends TestCase
{
    use RefreshDatabase;

    protected $user;
    protected $categories = [];
    protected $exercises = [];
    protected $variants = [];

    protected function setUp(): void
    {
        parent::setUp();

        // 1. Create a user
        $this->user = User::create([
            'first_name' => 'Gonzalo',
            'nickname' => 'Gonza',
            'birth_year' => 1950,
            'pin_hash' => Hash::make('1234'),
            'preferred_language' => 'es',
            'font_size' => 'large',
            'voice_enabled' => true,
            'speech_speed' => 'medium',
        ]);

        // Create a cognitive assessment for the user so they are considered onboarded
        $this->user->cognitiveAssessments()->create([
            'memory_score' => 80,
            'attention_score' => 80,
            'language_score' => 80,
            'processing_speed_score' => 80,
            'overall_score' => 80,
            'difficulty_recommended' => 2,
            'completed_at' => now(),
        ]);

        // 2. Seed categories, exercises and variants
        $slugs = ['memoria', 'atencion', 'lenguaje', 'velocidad'];
        foreach ($slugs as $slug) {
            $category = ExerciseCategory::create([
                'name' => ucfirst($slug),
                'slug' => $slug,
                'description' => "Juegos de {$slug}",
                'icon' => 'brain',
            ]);
            $this->categories[$slug] = $category;

            $exercise = Exercise::create([
                'category_id' => $category->id,
                'title' => "Juego de {$slug}",
                'slug' => "juego-{$slug}",
                'instructions' => "Instrucciones de {$slug}",
                'component_name' => 'MemorySequence',
                'active' => true,
            ]);
            $this->exercises[$slug] = $exercise;

            $variant = ExerciseVariant::create([
                'exercise_id' => $exercise->id,
                'difficulty' => 2,
                'payload_json' => ['data' => 'test'],
            ]);
            $this->variants[$slug] = $variant;
        }
    }

    /**
     * Test starting a training session, posting exercise results, and completing the session.
     */
    public function test_complete_training_session_flow(): void
    {
        $this->actingAs($this->user);

        // 1. Visit start session to create training session
        $response = $this->get('/training/session');
        $response->assertStatus(200);

        // Retrieve created session
        $session = TrainingSession::where('user_id', $this->user->id)->first();
        $this->assertNotNull($session);
        $this->assertFalse($session->completed);

        // 2. Submit exercise results for each category
        foreach ($this->variants as $slug => $variant) {
            $submitResponse = $this->postJson('/training/submit-exercise', [
                'session_id' => $session->id,
                'variant_id' => $variant->id,
                'score' => 90,
                'mistakes' => 1,
                'hints_used' => 0,
                'response_time' => 15,
            ]);

            $submitResponse->assertStatus(200);
            $submitResponse->assertJson(['success' => true]);
        }

        // Verify session exercises were saved
        $this->assertEquals(4, $session->sessionExercises()->count());

        // 3. Complete the training session
        $finishResponse = $this->post('/training/finish', [
            'session_id' => $session->id,
        ]);

        $finishResponse->assertRedirect('/training/result');

        // 4. Assert session is now updated in DB with proper type casts
        $session->refresh();
        $this->assertTrue($session->completed);
        $this->assertEquals(90, $session->score);
        $this->assertNotNull($session->finished_at);
        $this->assertIsInt($session->duration_seconds);

        // Assert statistics were aggregated
        $this->assertDatabaseHas('weekly_statistics', [
            'user_id' => $this->user->id,
            'average_score' => 90,
            'completed_sessions' => 1,
        ]);
    }
}
