<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Model;

class CctvCategory extends Model
{
    protected $fillable = ['name', 'slug', 'description', 'sort_order'];

    public function packages(): HasMany
    {
        return $this->hasMany(CctvPackage::class, 'category_id');
    }
}
