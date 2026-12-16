<?php

namespace Database\Seeders;

use App\Models\SiteContent;
use Illuminate\Database\Seeder;

class SiteContentSeeder extends Seeder
{
    public function run(): void
    {
        SiteContent::withTrashed()
            ->whereIn('slug', [
                'instalasi-cctv',
                'perawatan-sistem',
                'budi-santoso',
                'siti-rahmawati',
                'rina-pratama',
                'andi-wibowo',
                'konsultasi-keamanan',
            ])
            ->update(['status' => 'draft']);
    }
}
