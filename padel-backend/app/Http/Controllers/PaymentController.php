<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Midtrans\Config;
use Midtrans\Snap;
use Illuminate\Support\Facades\Mail;
use App\Mail\BookingConfirmed;
use Illuminate\Support\Facades\Log;

class PaymentController extends Controller
{
    public function __construct()
    {
        Config::$serverKey    = config('midtrans.server_key');   // ✅ Ambil dari config/midtrans.php
        Config::$isProduction = config('midtrans.is_production', false);
        Config::$isSanitized  = config('midtrans.is_sanitized', true);
        Config::$is3ds        = config('midtrans.is_3ds', true);
    }

    public function createPayment(Request $request)
    {
        $request->validate([
            'booking_id' => 'required|exists:bookings,id',
        ]);

        // ✅ Debug key (pastikan tidak null)
        Log::debug('Midtrans Server Key: ' . Config::$serverKey);

        $booking = Booking::with('user')->findOrFail($request->booking_id);

        $params = [
            'transaction_details' => [
                'order_id'     => 'BOOK-' . $booking->id . '-' . time(), // ✅ Tambah time() agar order_id unik
                'gross_amount' => (int) $booking->total_price,
            ],
            'customer_details' => [
                'first_name' => $booking->user->name,
                'email'      => $booking->user->email,
            ],
            'callbacks' => [
        'finish' => 'http://localhost:5173/booking-success',
    ],
        ];

        try {
            $snapToken = Snap::getSnapToken($params);
            return response()->json(['snap_token' => $snapToken]);
        } catch (\Exception $e) {
            Log::error('Midtrans Error: ' . $e->getMessage());
            return response()->json(['message' => 'Payment error: ' . $e->getMessage()], 500);
        }
    }

    public function callback(Request $request)
    {
        $serverKey = config('midtrans.server_key'); // ✅ Konsisten pakai config/midtrans.php

        $hashed = hash(
            'sha512',
            $request->order_id . $request->status_code . $request->gross_amount . $serverKey
        );

        if ($hashed !== $request->signature_key) {
            return response()->json(['message' => 'Invalid signature'], 403);
        }

        $transactionStatus = $request->transaction_status;

        if ($transactionStatus === 'settlement' || $transactionStatus === 'capture') {
            // ✅ Ambil booking_id dari format BOOK-{id}-{timestamp}
            $parts     = explode('-', $request->order_id);
            $bookingId = $parts[1] ?? null;

            if (!$bookingId) {
                return response()->json(['message' => 'Invalid order_id format'], 400);
            }

            $booking = Booking::with('user')->find($bookingId);

            if ($booking && $booking->status !== 'confirmed') {
                $booking->update(['status' => 'confirmed']);

                Mail::to($booking->user->email)->send(new BookingConfirmed($booking));
            }
        }

        return response()->json(['message' => 'OK']);
    }
}
