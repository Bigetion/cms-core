<?php

use Database\Seeders\BlogProfileSeeder;

return [
    'admin' => [
        'name' => env('CMS_ADMIN_NAME', 'CoreCMS Administrator'),
        'email' => env('CMS_ADMIN_EMAIL'),
        'password' => env('CMS_ADMIN_PASSWORD'),
    ],
    'project_profile' => env('CMS_PROJECT_PROFILE', 'blank'),
    'project_seeders' => [
        'blank' => null,
        'blog' => BlogProfileSeeder::class,
    ],
    'modules' => [
        'posts' => env('CMS_MODULE_POSTS', false),
        'site_content' => env('CMS_MODULE_SITE_CONTENT', false),
    ],
];
