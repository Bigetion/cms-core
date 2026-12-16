<?php

namespace App\Models;

use Database\Factories\SiteContentFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable([
    'type', 'title', 'slug', 'subtitle', 'excerpt', 'body', 'featured_media_id',
    'action_label', 'action_url', 'event_at', 'rating', 'sort_order', 'status',
    'published_at', 'created_by', 'updated_by',
])]
class SiteContent extends Model
{
    /** @use HasFactory<SiteContentFactory> */
    use HasFactory, SoftDeletes;

    public const TYPES = [
        'service' => 'Layanan / Program',
        'team_member' => 'Tim / Guru',
        'testimonial' => 'Testimoni',
        'announcement' => 'Pengumuman',
        'gallery' => 'Galeri',
    ];

    protected function casts(): array
    {
        return [
            'event_at' => 'datetime',
            'published_at' => 'datetime',
            'rating' => 'integer',
            'sort_order' => 'integer',
        ];
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now());
    }

    public function featuredMedia(): BelongsTo
    {
        return $this->belongsTo(Media::class, 'featured_media_id');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
