<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('exercise_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('icon')->nullable();
            $table->text('description')->nullable();
            $table->timestamps();
        });

        Schema::create('exercises', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('exercise_categories')->onDelete('cascade');
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->text('instructions')->nullable();
            $table->integer('estimated_duration')->default(60);
            $table->tinyInteger('minimum_level')->default(1);
            $table->tinyInteger('maximum_level')->default(3);
            $table->string('component_name');
            $table->boolean('active')->default(true);
            $table->timestamps();
        });

        Schema::create('exercise_variants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('exercise_id')->constrained()->onDelete('cascade');
            $table->tinyInteger('difficulty')->default(1);
            $table->jsonb('payload_json');
            $table->integer('estimated_seconds')->default(60);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('exercise_variants');
        Schema::dropIfExists('exercises');
        Schema::dropIfExists('exercise_categories');
    }
};
