<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MonthlyStatistic extends Model
{
    use HasFactory;

    protected $table = 'monthly_statistics';

    protected $fillable = [
        'user_id',
        'month',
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
