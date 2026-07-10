<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NotificationPreference extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'enabled',
        'preferred_time',
        'active_days',
    ];

    protected $casts = [
        'enabled' => 'boolean',
        'active_days' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
