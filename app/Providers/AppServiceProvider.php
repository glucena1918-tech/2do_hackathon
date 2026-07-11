<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\URL;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        if (config('app.env') === 'production' || env('APP_ENV') === 'production') {
            URL::forceScheme('https');
            if (isset($_SERVER['HTTP_HOST'])) {
                config(['app.url' => 'https://' . $_SERVER['HTTP_HOST']]);
            }
        }
    }
}
