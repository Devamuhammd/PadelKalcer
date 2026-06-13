<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'court_id'   => 'required|exists:courts,id',
            'date'       => 'required|date|after_or_equal:today',
            'start_time' => 'required|string', // contoh: "07:00"
            'end_time'   => 'required|string', // contoh: "09:00"
            'total_price'=> 'required|numeric|min:0',
        ]);

        // Cek apakah slot sudah dipesan
        $conflict = Booking::where('court_id', $request->court_id)
            ->whereDate('start_time', $request->date)
            ->where(function ($query) use ($request) {
                $query->whereBetween('start_time', [
                    $request->date . ' ' . $request->start_time,
                    $request->date . ' ' . $request->end_time,
                ])->orWhereBetween('end_time', [
                    $request->date . ' ' . $request->start_time,
                    $request->date . ' ' . $request->end_time,
                ]);
            })
            ->where('status', '!=', 'cancelled')
            ->exists();

        if ($conflict) {
            return response()->json([
                'message' => 'Slot waktu sudah dipesan, silakan pilih waktu lain.'
            ], 409);
        }

        $booking = Booking::create([
            'user_id'     => Auth::id(),
            'court_id'    => $request->court_id,
            'start_time'  => $request->date . ' ' . $request->start_time . ':00',
            'end_time'    => $request->date . ' ' . $request->end_time . ':00',
            'total_price' => $request->total_price,
            'status'      => 'pending',
        ]);

        return response()->json($booking, 201);
    }

    public function index()
    {
        $bookings = Booking::with('court')
            ->where('user_id', Auth::id())
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($bookings);
    }

    public function show($id)
    {
        $booking = Booking::with('court')
            ->where('user_id', Auth::id())
            ->findOrFail($id);

        return response()->json($booking);
    }
}
