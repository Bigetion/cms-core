<?php

use Database\Seeders\NarmadaSeeder;

return [
    'project_profile' => env('CMS_PROJECT_PROFILE', 'blank'),
    'project_seeders' => [
        'blank' => null,
        'drinking_water' => NarmadaSeeder::class,
    ],
    'modules' => [
        'posts' => env('CMS_MODULE_POSTS', false),
        'site_content' => env('CMS_MODULE_SITE_CONTENT', false),
    ],
];
