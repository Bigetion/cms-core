<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    /**
     * A basic test example.
     */
    public function test_unknown_public_pages_return_not_found(): void
    {
        $this->get('/page-not-found')->assertNotFound();
    }
}
