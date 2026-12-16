<?php

namespace Tests\Feature;

use App\Models\ContactSubmission;
use App\Models\Role;
use App\Models\User;
use Database\Seeders\CoreCmsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ContactWorkflowTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(CoreCmsSeeder::class);
    }

    public function test_public_contact_form_stores_a_valid_submission_in_the_inbox(): void
    {
        $this->get('/kontak')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Website/SentraGuard/Contact'));

        $this->post('/kontak', $this->submissionData())
            ->assertRedirect('/kontak');

        $this->assertDatabaseHas('contact_submissions', [
            'name' => 'A Visitor',
            'email' => 'visitor@example.test',
            'subject' => 'CCTV consultation',
            'status' => 'new',
        ]);
    }

    public function test_contact_form_validates_required_fields_without_creating_a_submission(): void
    {
        $this->post('/kontak', [
            'name' => 'A Visitor',
            'email' => 'invalid',
            'subject' => '',
            'message' => '',
        ])->assertSessionHasErrors(['email', 'subject', 'message']);

        $this->assertDatabaseCount('contact_submissions', 0);
    }

    public function test_editor_can_review_and_update_contact_submissions_but_author_cannot(): void
    {
        $submission = ContactSubmission::factory()->create();
        $editorRole = Role::query()->where('slug', 'editor')->firstOrFail();
        $editor = User::factory()->create(['role_id' => $editorRole->id, 'active' => true]);

        $this->actingAs($editor)
            ->get('/admin/contact-submissions')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/ContactSubmissions/Index')
                ->has('submissions.data', 1));

        $this->actingAs($editor)
            ->get("/admin/contact-submissions/{$submission->id}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/ContactSubmissions/Show')
                ->where('submission.email', $submission->email));

        $this->actingAs($editor)
            ->patch("/admin/contact-submissions/{$submission->id}", [
                'status' => 'replied',
                'admin_note' => 'Responded by phone.',
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('contact_submissions', [
            'id' => $submission->id,
            'status' => 'replied',
            'handled_by' => $editor->id,
            'admin_note' => 'Responded by phone.',
        ]);

        $authorRole = Role::query()->where('slug', 'author')->firstOrFail();
        $author = User::factory()->create(['role_id' => $authorRole->id, 'active' => true]);

        $this->actingAs($author)->get('/admin/contact-submissions')->assertForbidden();
    }

    public function test_contact_submission_endpoint_is_rate_limited(): void
    {
        for ($index = 1; $index <= 3; $index++) {
            $this->post('/kontak', $this->submissionData([
                'email' => "visitor{$index}@example.test",
            ]))->assertRedirect('/kontak');
        }

        $this->post('/kontak', $this->submissionData([
            'email' => 'visitor4@example.test',
        ]))->assertTooManyRequests();
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function submissionData(array $overrides = []): array
    {
        return [
            'name' => 'A Visitor',
            'email' => 'visitor@example.test',
            'phone' => '+62 812 1234 5678',
            'subject' => 'CCTV consultation',
            'message' => 'I would like to discuss a security camera setup.',
            ...$overrides,
        ];
    }
}
