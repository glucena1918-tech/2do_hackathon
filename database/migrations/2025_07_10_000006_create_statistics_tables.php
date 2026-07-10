<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('weekly_statistics', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->integer('week');
            $table->integer('year');
            $table->decimal('average_score', 5, 2)->default(0);
            $table->integer('average_time')->default(0);
            $table->integer('completed_sessions')->default(0);
            $table->decimal('memory_average', 5, 2)->default(0);
            $table->decimal('attention_average', 5, 2)->default(0);
            $table->decimal('language_average', 5, 2)->default(0);
            $table->decimal('speed_average', 5, 2)->default(0);
            $table->unique(['user_id', 'week', 'year']);
            $table->timestamps();
        });

        Schema::create('monthly_statistics', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->integer('month');
            $table->integer('year');
            $table->decimal('average_score', 5, 2)->default(0);
            $table->integer('average_time')->default(0);
            $table->integer('completed_sessions')->default(0);
            $table->decimal('memory_average', 5, 2)->default(0);
            $table->decimal('attention_average', 5, 2)->default(0);
            $table->decimal('language_average', 5, 2)->default(0);
            $table->decimal('speed_average', 5, 2)->default(0);
            $table->unique(['user_id', 'month', 'year']);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('monthly_statistics');
        Schema::dropIfExists('weekly_statistics');
    }
};
