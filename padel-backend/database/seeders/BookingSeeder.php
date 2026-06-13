<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BookingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run()
{
    // 1. Pastikan User ada
    $user = \App\Models\User::firstOrCreate(
        ['email' => 'test@example.com'],
        ['name' => 'User Test', 'password' => bcrypt('password')]
    );

    // 2. Pastikan Court ada (Menyesuaikan kolom tabel Anda)
    $court = \App\Models\Court::firstOrCreate(
        ['id' => 1],
        [
            'nama'     => 'Lapangan Padel A',
            'alamat'   => 'Jl. Contoh No. 1',
            'lat'      => -6.2000,
            'lng'      => 106.8166,
            'fasilitas'=> json_encode(['Toilet', 'Parkir']),
            'rating'   => '5',
            'harga'    => '150000',
            'lapangan' => 'Outdoor',
            'jam'      => '08:00 - 22:00'
        ]
    );

    // 3. Buat Booking-nya
    \App\Models\Booking::create([
        'user_id' => $user->id,
        'court_id' => $court->id,
        'start_time' => '2026-06-15 10:00:00',
        'end_time' => '2026-06-15 11:00:00',
        'status' => 'pending',
        'total_price' => 150000,
    ]);
}
}
