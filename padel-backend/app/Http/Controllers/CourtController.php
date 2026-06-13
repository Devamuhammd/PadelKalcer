<?php

namespace App\Http\Controllers;

use App\Models\Court;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CourtController extends Controller
{
    // Digunakan Sisi User: Mengambil data koordinat untuk peta SIG
    public function index()
    {
        $courts = Court::all();
        return response()->json([
            'success' => true,
            'data'    => $courts
        ], 200);
    }

    // Digunakan Sisi Admin Dashboard: Menyimpan data dari form React
    public function store(Request $request)
    {
        // Validasi disesuaikan dengan kolom database kamu
        $validator = Validator::make($request->all(), [
            'nama'      => 'required|string|max:255',
            'alamat'    => 'required|string',
            'lat'       => 'required|numeric',
            'lng'       => 'required|numeric',
            'fasilitas' => 'nullable|array',
            'harga'     => 'required|string',
            'lapangan'  => 'required|string',
            'jam'       => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors'  => $validator->errors()
            ], 422);
        }

        // Simpan data ke database HeidiSQL (Rating otomatis default '0' sesuai migrasi)
        $court = Court::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Data spasial lapangan padel berhasil disimpan ke database!',
            'data'    => $court
        ], 201);
    }
}
