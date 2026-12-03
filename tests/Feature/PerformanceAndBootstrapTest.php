<?php

use App\Models\Setting;
use App\Models\User;
use App\Services\DesktopBootstrapService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Schema;

uses(RefreshDatabase::class);

test('boot_schema_signature skips redundant migrations on identical boot and runs new migrations on version bump', function () {
    $bootstrap = app(DesktopBootstrapService::class);

    // 1. First boot populates boot_schema_signature without hitting fast path
    $bootstrap->boot();
    expect($bootstrap->lastBootUsedFastPath)->toBeFalse()
        ->and(Setting::get('boot_schema_signature'))->toBe(DesktopBootstrapService::currentSchemaSignature());

    // 2. Second boot with unchanged version & migrations hits fast path
    $bootstrap->boot();
    expect($bootstrap->lastBootUsedFastPath)->toBeTrue();

    // 3. Bump app version AND drop a real migration file into database/migrations
    $probeMigrationPath = database_path('migrations/2099_12_31_999999_create_signature_probe_items_table.php');
    $originalVersion = config('nativephp.version');

    $migrationStub = <<<'PHP'
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('signature_probe_items')) {
            Schema::create('signature_probe_items', function (Blueprint $table) {
                $table->id();
                $table->string('probe_note');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('signature_probe_items');
    }
};
PHP;

    File::put($probeMigrationPath, $migrationStub);

    try {
        config(['nativephp.version' => '9.9.9']);

        // Fast path must NOT skip because version + migration list changed
        $bootstrap->boot();

        expect($bootstrap->lastBootUsedFastPath)->toBeFalse()
            ->and(Schema::hasTable('signature_probe_items'))->toBeTrue()
            ->and(Setting::get('boot_schema_signature'))->toBe(DesktopBootstrapService::currentSchemaSignature());

        // Subsequent boot on the new version/schema hits fast path again
        $bootstrap->boot();
        expect($bootstrap->lastBootUsedFastPath)->toBeTrue();
    } finally {
        File::delete($probeMigrationPath);
        Schema::dropIfExists('signature_probe_items');
        config(['nativephp.version' => $originalVersion]);
    }
});

test('login rate limiting and flash session messages work properly with file cache and file session drivers', function () {
    config([
        'cache.default' => 'file',
        'session.driver' => 'file',
    ]);

    app('cache')->forgetDriver('file');
    app('cache')->setDefaultDriver('file');
    app('session')->forgetDrivers();

    expect(config('cache.default'))->toBe('file')
        ->and(config('session.driver'))->toBe('file')
        ->and(app('cache')->getDefaultDriver())->toBe('file')
        ->and(app('session')->getDefaultDriver())->toBe('file');

    $user = User::factory()->create([
        'username' => 'ratelimituser',
        'password' => 'CorrectPass123!',
        'role' => 'admin',
        'must_change_password' => false,
    ]);

    $throttleKey = 'ratelimituser|127.0.0.1';
    \Illuminate\Support\Facades\RateLimiter::clear($throttleKey);

    try {
        // 5 failed attempts hit file-backed RateLimiter
        for ($i = 1; $i <= 5; $i++) {
            $resp = $this->from('/login')->post('/login', [
                'username' => 'ratelimituser',
                'password' => 'WrongPass!' . $i,
            ]);
            $resp->assertRedirect('/login')
                ->assertSessionHasErrors('username');
        }

        // 6th attempt is throttled ("Too many login attempts") even with valid password
        $lockedResp = $this->followingRedirects()->from('/login')->post('/login', [
            'username' => 'ratelimituser',
            'password' => 'CorrectPass123!',
        ]);
        $lockedResp->assertOk()
            ->assertSee('Too many login attempts');

        // Clear lockout and verify login + flash message across file-session redirect
        \Illuminate\Support\Facades\RateLimiter::clear($throttleKey);

        $loginResp = $this->post('/login', [
            'username' => 'ratelimituser',
            'password' => 'CorrectPass123!',
        ]);
        $loginResp->assertRedirect('/dashboard');

        $settingsResp = $this->actingAs($user)->followingRedirects()->post('/settings', [
            'hospital_name' => 'Bethel Baptist Hospital, Inc.',
            'hospital_short_name' => 'BBH',
            'hospital_address' => 'Fortich St., Sumpong, Malaybalay City',
            'asset_no_prefix' => 'BBHI',
            'tag_width_cm' => '10',
            'tag_height_cm' => '6',
        ]);
        $settingsResp->assertOk()
            ->assertSee('Settings saved successfully.');
    } finally {
        \Illuminate\Support\Facades\RateLimiter::clear($throttleKey);
    }
});
