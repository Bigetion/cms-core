<?php

namespace Tests\Feature;

use App\Support\Sections\SectionRegistry;
use Tests\TestCase;

class SectionRegistryTest extends TestCase
{
    public function test_registered_sections_are_available_to_admin_editor(): void
    {
        $registry = app(SectionRegistry::class);
        $types = $registry->definitions();

        $this->assertContains('hero', array_column($types, 'type'));
        $this->assertContains('rich-text', array_column($types, 'type'));
        $this->assertContains('cta', array_column($types, 'type'));
    }

    public function test_valid_section_is_normalized_with_instance_id(): void
    {
        $registry = app(SectionRegistry::class);

        $sections = $registry->normalize([
            [
                'type' => 'hero',
                'enabled' => true,
                'data' => [
                    'title' => 'Welcome',
                    'description' => 'Security solutions',
                    'buttonText' => 'Learn more',
                    'buttonUrl' => '/packages',
                ],
            ],
        ]);

        $this->assertCount(1, $sections);
        $this->assertNotEmpty($sections[0]['id']);
        $this->assertSame('hero', $sections[0]['type']);
    }

    public function test_unknown_section_is_dropped_without_crashing(): void
    {
        $registry = app(SectionRegistry::class);

        $sections = $registry->normalize([
            ['type' => 'removed-project-section', 'enabled' => true, 'data' => []],
        ]);

        $this->assertSame([], $sections);
    }

    public function test_malformed_registered_section_is_rejected(): void
    {
        $registry = app(SectionRegistry::class);

        $this->expectException(\InvalidArgumentException::class);

        $registry->normalize([
            [
                'type' => 'feature-grid',
                'enabled' => true,
                'data' => [
                    'heading' => 'Features',
                    'items' => ['not-an-object'],
                ],
            ],
        ]);
    }

    public function test_rich_text_section_rejects_content_over_the_limit(): void
    {
        $registry = app(SectionRegistry::class);

        $this->expectException(\InvalidArgumentException::class);
        $this->expectExceptionMessage("Invalid data for section 'rich-text'.");

        $registry->normalize([
            [
                'type' => 'rich-text',
                'data' => [
                    'heading' => 'Article body',
                    'content' => str_repeat('x', 100001),
                ],
            ],
        ]);
    }
}
