<?php

namespace App\Providers;

use App\Listeners\BackupDatabaseBeforeMigration;
use Illuminate\Database\Events\MigrationsStarted;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        if (! class_exists('XMLWriter')) {
            require_once app_path('Support/Polyfills/XmlWriterPolyfill.php');
        }
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Event::listen(MigrationsStarted::class, BackupDatabaseBeforeMigration::class);

        if (config('database.default') === 'sqlite') {
            try {
                static $configuredPdoIds = [];
                $connection = \Illuminate\Support\Facades\DB::connection();
                $pdo = $connection->getPdo();
                $pdoId = spl_object_id($pdo);

                if (! isset($configuredPdoIds[$pdoId])) {
                    $configuredPdoIds[$pdoId] = true;
                    $pdo->exec('PRAGMA cache_size = -64000;');
                    $pdo->exec('PRAGMA temp_store = MEMORY;');
                }
            } catch (\Throwable) {
                // Ignore in testing or unsupported drivers
            }
        }
    }
}
