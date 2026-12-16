<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('cctv_packages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->nullable()->constrained('cctv_categories')->nullOnDelete();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('tagline')->nullable();
            $table->text('description')->nullable();
            $table->unsignedInteger('camera_count')->nullable();
            $table->string('camera_type')->nullable();
            $table->string('recorder_type')->nullable();
            $table->string('storage')->nullable();
            $table->boolean('installation_included')->default(false);
            $table->boolean('remote_view_included')->default(false);
            $table->json('inclusions')->nullable();
            $table->decimal('base_price', 14, 2)->nullable();
            $table->decimal('promotional_price', 14, 2)->nullable();
            $table->timestamp('promotion_starts_at')->nullable();
            $table->timestamp('promotion_ends_at')->nullable();
            $table->string('price_display_mode')->default('quote');
            $table->boolean('featured')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('status')->default('draft');
            $table->string('seo_title')->nullable();
            $table->text('seo_description')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cctv_packages');
    }
};
