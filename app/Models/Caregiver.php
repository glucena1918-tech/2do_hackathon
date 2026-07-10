<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Caregiver extends Model
{
    use HasFactory;

    protected $fillable = [
        'uuid',
        'user_id',
        'name',
        'email',
        'password_hash',
        'relationship',
        'notifications_enabled',
    ];

    protected $hidden = [
        'password_hash',
    ];

    protected static function booted()
    {
        static::creating(function ($caregiver) {
            $caregiver->uuid = (string) Str::uuid();
        });
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
