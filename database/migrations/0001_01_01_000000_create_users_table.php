<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->string('first_name');
            $table->string('nickname')->nullable();
            $table->string('pin_hash');
            $table->string('preferred_language', 5)->default('es');
            $table->enum('font_size', ['standard', 'large', 'extra-large'])->default('large');
            $table->boolean('voice_enabled')->default(true);
            $table->enum('speech_speed', ['slow', 'medium'])->default('medium');
            $table->tinyInteger('difficulty_level')->default(1);
            $table->integer('birth_year')->nullable();
            $table->string('avatar')->nullable();
            $table->enum('role', ['user', 'caregiver'])->default('user');
            $table->timestamp('last_login_at')->nullable();
            $table->timestamps();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sessions');
        Schema::dropIfExists('users');
    }
};
