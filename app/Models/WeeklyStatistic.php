<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WeeklyStatistic extends Model
{
    use HasFactory;

    protected $table = 'weekly_statistics';

    protected $fillable = [
        'user_id',
        'week',
        'year',
        'average_score',
        'average_time',
        'completed_sessions',
        'memory_average',
        'attention_average',
        'language_average',
        'speed_average',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
