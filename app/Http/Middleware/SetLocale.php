<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $locale = config('app.locale');

        if (Auth::check()) {
            $user = Auth::user();
            $locale = $user->preferred_language ?: $locale;
        } elseif (session()->has('locale')) {
            $locale = session('locale');
        }

        app()->setLocale($locale);

        return $next($request);
    }
}
