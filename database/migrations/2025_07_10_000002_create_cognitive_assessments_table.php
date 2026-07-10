<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cognitive_assessments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->decimal('memory_score', 5, 2)->default(0);
            $table->decimal('attention_score', 5, 2)->default(0);
            $table->decimal('language_score', 5, 2)->default(0);
            $table->decimal('processing_speed_score', 5, 2)->default(0);
            $table->decimal('overall_score', 5, 2)->default(0);
            $table->tinyInteger('difficulty_recommended')->default(1);
            $table->timestamp('completed_at');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cognitive_assessments');
    }
};
