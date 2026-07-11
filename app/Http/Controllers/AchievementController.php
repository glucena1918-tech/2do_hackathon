<?php

namespace App\Http\Controllers;

use App\Models\Achievement;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AchievementController extends Controller
{
    public function index()
    {
        $allAchievements = Achievement::orderBy('id', 'asc')->get();
        $unlockedAchievements = Auth::user()->achievements()->get()->keyBy('id');

        $mappedAchievements = $allAchievements->map(function ($achievement) use ($unlockedAchievements) {
            $unlocked = $unlockedAchievements->get($achievement->id);
            return [
                'id' => $achievement->id,
                'name' => $achievement->name,
                'description' => $achievement->description,
                'icon' => $achievement->icon,
                'category' => $achievement->category,
                'unlocked_at' => $unlocked ? $unlocked->pivot->unlocked_at : null,
            ];
        });

        return Inertia::render('Achievements/Index', [
            'achievements' => $mappedAchievements
        ]);
    }
}
