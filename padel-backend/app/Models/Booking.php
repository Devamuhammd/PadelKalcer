<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    // Mendefinisikan kolom yang bisa diisi (Mass Assignment)
    protected $fillable = [
        'user_id',
        'court_id',
        'start_time',
        'end_time',
        'status',
        'total_price',
    ];

    // Relasi ke User
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relasi ke Court (Lapangan)
    public function court()
    {
        return $this->belongsTo(Court::class);
    }
}
