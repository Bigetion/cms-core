<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class BaselineTest extends TestCase
{
    use RefreshDatabase;

    public function test_application_homepage_renders_through_inertia(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Website/SentraGuard/Home'));
    }
}
