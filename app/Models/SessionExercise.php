<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SessionExercise extends Model
{
    use HasFactory;

    protected $fillable = [
        'session_id',
        'exercise_variant_id',
        'score',
        'mistakes',
        'hints_used',
        'response_time',
    ];

    public function trainingSession()
    {
        return $this->belongsTo(TrainingSession::class, 'session_id');
    }

    public function variant()
    {
        return $this->belongsTo(ExerciseVariant::class, 'exercise_variant_id');
    }
}
