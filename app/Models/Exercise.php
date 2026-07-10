<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Exercise extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'title',
        'slug',
        'description',
        'instructions',
        'estimated_duration',
        'minimum_level',
        'maximum_level',
        'component_name',
        'active',
    ];

    public function category()
    {
        return $this->belongsTo(ExerciseCategory::class, 'category_id');
    }

    public function variants()
    {
        return $this->hasMany(ExerciseVariant::class);
    }
}
