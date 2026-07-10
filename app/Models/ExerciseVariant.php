<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ExerciseVariant extends Model
{
    use HasFactory;

    protected $fillable = [
        'exercise_id',
        'difficulty',
        'payload_json',
        'estimated_seconds',
    ];

    protected $casts = [
        'payload_json' => 'array',
    ];

    public function exercise()
    {
        return $this->belongsTo(Exercise::class);
    }

    public function sessionExercises()
    {
        return $this->hasMany(SessionExercise::class);
    }
}
