<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $projectProfile = config('cms.project_profile');
        $projectSeeders = config('cms.project_seeders', []);

        if (! is_string($projectProfile) || ! array_key_exists($projectProfile, $projectSeeders)) {
            throw new \RuntimeException("CMS project profile [{$projectProfile}] is not registered.");
        }

        $this->call(CoreCmsSeeder::class);

        $projectSeeder = $projectSeeders[$projectProfile];

        if (is_string($projectSeeder)) {
            $this->call($projectSeeder);
        }
    }
}
