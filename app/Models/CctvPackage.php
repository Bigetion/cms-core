<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class CctvPackage extends Model
{
    protected $fillable = [
        'category_id', 'name', 'slug', 'tagline', 'description', 'camera_count',
        'camera_type', 'recorder_type', 'storage', 'installation_included',
        'remote_view_included', 'inclusions', 'base_price', 'promotional_price',
        'promotion_starts_at', 'promotion_ends_at', 'price_display_mode',
        'featured', 'sort_order', 'status', 'seo_title', 'seo_description',
    ];

    protected function casts(): array
    {
        return [
            'inclusions' => 'array',
            'base_price' => 'decimal:2',
            'promotional_price' => 'decimal:2',
            'promotion_starts_at' => 'datetime',
            'promotion_ends_at' => 'datetime',
            'installation_included' => 'boolean',
            'remote_view_included' => 'boolean',
            'featured' => 'boolean',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(CctvCategory::class, 'category_id');
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', 'published');
    }

    public function activePromotionPrice(): ?string
    {
        if (! $this->promotional_price || ! $this->promotion_starts_at || ! $this->promotion_ends_at) {
            return null;
        }

        $now = now();
        if ($now->lt($this->promotion_starts_at) || $now->gt($this->promotion_ends_at)) {
            return null;
        }

        return $this->promotional_price;
    }
}
