<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('training_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->timestamp('started_at');
            $table->timestamp('finished_at')->nullable();
            $table->integer('duration_seconds')->default(0);
            $table->decimal('score', 5, 2)->default(0);
            $table->boolean('completed')->default(false);
            $table->tinyInteger('adaptive_level_used')->default(1);
            $table->timestamps();
        });

        Schema::create('session_exercises', function (Blueprint $table) {
            $table->id();
            $table->foreignId('session_id')->constrained('training_sessions')->onDelete('cascade');
            $table->foreignId('exercise_variant_id')->constrained('exercise_variants')->onDelete('cascade');
            $table->decimal('score', 5, 2)->default(0);
            $table->integer('mistakes')->default(0);
            $table->integer('hints_used')->default(0);
            $table->integer('response_time')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('session_exercises');
        Schema::dropIfExists('training_sessions');
    }
};
