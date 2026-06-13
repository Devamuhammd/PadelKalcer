<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Court extends Model
{
    use HasFactory;

    // Di dalam file App\Models\Court.php
protected $fillable = [
    'nama', 'alamat', 'lat', 'lng', 'fasilitas', 'rating', 'harga', 'lapangan', 'jam'
];

    // Mengubah otomatis array dari React menjadi JSON saat masuk ke database
    protected $casts = [
        'fasilitas' => 'array'
    ];
}
