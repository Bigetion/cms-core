<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BaselineTest extends TestCase
{
    use RefreshDatabase;

    public function test_blank_profile_has_no_published_homepage(): void
    {
        $this->get('/')->assertNotFound();
    }

    public function test_blank_profile_does_not_register_drinking_water_pages(): void
    {
        $this->get('/produk')->assertNotFound();
    }
}
