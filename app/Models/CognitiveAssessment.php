<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CognitiveAssessment extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'memory_score',
        'attention_score',
        'language_score',
        'processing_speed_score',
        'overall_score',
        'difficulty_recommended',
        'completed_at',
    ];

    protected $casts = [
        'completed_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
