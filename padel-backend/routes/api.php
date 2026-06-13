<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\CourtController;
use App\Http\Controllers\BookingController;
use Illuminate\Support\Facades\Route;

// -------------------------------------------------------
// PUBLIC ROUTES (Tanpa autentikasi)
// -------------------------------------------------------
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

// Midtrans callback (harus public, dipanggil dari server Midtrans)
Route::post('/payment/callback', [PaymentController::class, 'callback']);

// Courts (read only, boleh dilihat tanpa login)
Route::get('/courts',      [CourtController::class, 'index']);
Route::get('/courts/{id}', [CourtController::class, 'show']);

// -------------------------------------------------------
// PROTECTED ROUTES (Butuh login / Bearer Token)
// -------------------------------------------------------
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);

    // Booking
    Route::post('/bookings',      [BookingController::class, 'store']);
    Route::get('/bookings',       [BookingController::class, 'index']);
    Route::get('/bookings/{id}',  [BookingController::class, 'show']);

    // Payment (harus login agar booking_id tervalidasi milik user)
    Route::post('/create-payment', [PaymentController::class, 'createPayment']);

    // Admin only
    Route::prefix('admin')->group(function () {
        Route::post('/courts',        [CourtController::class, 'store']);
        Route::put('/courts/{id}',    [CourtController::class, 'update']);
        Route::delete('/courts/{id}', [CourtController::class, 'destroy']);
    });

});
