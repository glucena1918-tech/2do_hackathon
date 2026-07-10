<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Str;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'uuid',
        'first_name',
        'nickname',
        'pin_hash',
        'preferred_language',
        'font_size',
        'voice_enabled',
        'speech_speed',
        'difficulty_level',
        'birth_year',
        'avatar',
        'role',
        'last_login_at',
    ];

    protected $hidden = [
        'pin_hash',
    ];

    protected static function booted()
    {
        static::creating(function ($user) {
            $user->uuid = (string) Str::uuid();
        });
    }

    public function getAuthPasswordName()
    {
        return 'pin_hash';
    }

    // Relationships
    public function caregivers()
    {
        return $this->hasMany(Caregiver::class);
    }

    public function cognitiveAssessments()
    {
        return $this->hasMany(CognitiveAssessment::class);
    }

    public function trainingSessions()
    {
        return $this->hasMany(TrainingSession::class);
    }

    public function achievements()
    {
        return $this->belongsToMany(Achievement::class, 'user_achievements')
                    ->withPivot('unlocked_at');
    }

    public function weeklyStatistics()
    {
        return $this->hasMany(WeeklyStatistic::class);
    }

    public function monthlyStatistics()
    {
        return $this->hasMany(MonthlyStatistic::class);
    }

    public function reports()
    {
        return $this->hasMany(Report::class);
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class);
    }

    public function notificationPreferences()
    {
        return $this->hasOne(NotificationPreference::class);
    }

    public function auditLogs()
    {
        return $this->hasMany(AuditLog::class);
    }

    public function devices()
    {
        return $this->hasMany(UserDevice::class);
    }
}
