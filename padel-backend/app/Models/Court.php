<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Court extends Model
{
    // Mendefinisikan kolom yang bisa diisi
    protected $fillable = [
        'name',
        'price_per_hour',
        'status',
    ];

    // Relasi ke Booking (Satu lapangan bisa punya banyak booking)
    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
