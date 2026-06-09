<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Midtrans\Config;
use Midtrans\Snap;
use Illuminate\Support\Facades\Mail;
use App\Mail\BookingConfirmed;

class PaymentController extends Controller
{
    public function __construct()
    {
        Config::$serverKey = config('services.midtrans.server_key');
        Config::$isProduction = false;
        Config::$isSanitized = true;
        Config::$is3ds = true;
    }

    public function createPayment(Request $request)
    {
        $request->validate([
            'booking_id' => 'required|exists:bookings,id',
        ]);

        $booking = Booking::with('user')->find($request->booking_id);

        $params = [
            'transaction_details' => [
                'order_id' => 'BOOK-' . $booking->id,
                'gross_amount' => (int) $booking->total_price,
            ],
            'customer_details' => [
                'first_name' => $booking->user->name,
                'email' => $booking->user->email,
            ],
        ];

        $snapToken = Snap::getSnapToken($params);
        return response()->json(['snap_token' => $snapToken]);
    }

    // FUNGSI CALLBACK (PENTING UNTUK AUTOMASI)
    public function callback(Request $request)
    {
        $serverKey = config('services.midtrans.server_key');
        $hashed = hash("sha512", $request->order_id . $request->status_code . $request->gross_amount . $serverKey);

        // Validasi keamanan (signature key)
        if ($hashed !== $request->signature_key) {
            return response()->json(['message' => 'Invalid signature'], 403);
        }

        // Cek status transaksi
        if ($request->transaction_status == 'settlement' || $request->transaction_status == 'capture') {
            // Mengambil ID dari order_id (contoh: BOOK-1 -> 1)
            $orderId = explode('-', $request->order_id)[1];
            $booking = Booking::with('user')->find($orderId);

            if ($booking && $booking->status !== 'confirmed') {
                $booking->update(['status' => 'confirmed']);

                // Mengirim email otomatis ke user
                Mail::to($booking->user->email)->send(new BookingConfirmed($booking));
            }
        }

        return response()->json(['message' => 'OK']);
    }
}
