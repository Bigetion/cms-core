<?php

return [
    'project_profile' => env('CMS_PROJECT_PROFILE', 'blank'),
    'project_seeders' => [
        'blank' => null,
    ],
    'modules' => [
        'posts' => env('CMS_MODULE_POSTS', false),
        'site_content' => env('CMS_MODULE_SITE_CONTENT', false),
    ],
];
