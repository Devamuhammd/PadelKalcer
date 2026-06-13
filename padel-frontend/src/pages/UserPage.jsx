import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CourtCard from '../components/CourtCard';
import Footer from '../components/Footer';

const UserPage = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);
  const [searchLokasi, setSearchLokasi] = useState('Jakarta Selatan');
  const [searchTanggal, setSearchTanggal] = useState('2026-06-11');
  const [searchWaktu, setSearchWaktu] = useState('06:00 - 08:00');

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const courts = [
    { id: 1, name: "Elite Padel Club", location: "Senayan, Jakarta Selatan", price: "250.000", rating: "4.9", image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=600" },
    { id: 2, name: "The Smash Arena", location: "BSD City, Tangerang", price: "200.000", rating: "4.8", image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=600" },
    { id: 3, name: "Urban Padel Roof", location: "Menteng, Jakarta Pusat", price: "300.000", rating: "5.0", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600" },
  ];

  // Fungsi pencarian utama — kirim params ke SearchPage
  const handleSearch = () => {
    const params = new URLSearchParams({
      lokasi: searchLokasi,
      tanggal: searchTanggal,
      waktu: searchWaktu,
    });
    navigate(`/searchpage?${params.toString()}`);
  };

  const goToRegisterMitra = () => {
    navigate('/daftar-mitra');
  };

  const faqs = [
    { q: "Apakah bisa reschedule booking?", a: "Ya, Anda bisa melakukan reschedule jadwal maksimal 24 jam sebelum waktu sewa dimulai melalui menu profil akun Anda." },
    { q: "Metode pembayaran apa saja yang tersedia?", a: "Kami menerima berbagai metode pembayaran instan termasuk QRIS, Transfer Bank (VA), dan Kartu Kredit." },
    { q: "Bagaimana jika saya terlambat datang?", a: "Waktu sewa tetap berjalan sesuai dengan jadwal yang telah Anda pesan. Tidak ada kompensasi perpanjangan waktu." },
    { q: "Apakah peralatan disediakan di lokasi?", a: "Setiap lapangan menyediakan penyewaan raket dan bola padel dengan biaya tambahan di lokasi." }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      {/* 1. HERO SECTION */}
      <section className="relative h-[500px] md:h-[620px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1920"
            className="object-cover w-full h-full brightness-[0.35]"
            alt="Hero Background"
          />
        </div>

        <div className="relative z-10 w-full px-4 mx-auto text-center text-white sm:px-8 md:px-12 max-w-7xl md:text-left">
          <h1 className="max-w-2xl mb-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            Booking Lapangan Padel Jadi Lebih Mudah dan Cepat
          </h1>
          <p className="max-w-2xl mb-8 text-sm leading-relaxed sm:text-base text-white/80">
            Akses ribuan lapangan padel premium di seluruh Indonesia. Booking jadwal favoritmu dalam hitungan detik dan nikmati permainan tanpa hambatan.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
            <button
              onClick={handleSearch}
              className="w-full sm:w-auto px-6 py-3 bg-[#00aa70] hover:bg-[#008f5d] text-white rounded-lg font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-lg text-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              Cari Lapangan
            </button>
            <button
              onClick={goToRegisterMitra}
              className="w-full px-6 py-3 text-sm font-semibold text-white transition border rounded-lg cursor-pointer sm:w-auto bg-white/5 backdrop-blur-md border-white/20 hover:bg-white/15"
            >
              Daftar Menjadi Mitra
            </button>
          </div>
        </div>
      </section>

      {/* 2. QUICK SEARCH BAR */}
      <div className="relative z-20 px-4 mx-auto -mt-20 sm:px-8 md:px-12 md:vw-auto md:-mt-14 max-w-7xl">
        <div className="grid items-end grid-cols-1 gap-4 p-4 border border-gray-100 shadow-xl sm:p-5 md:grid-cols-4 bg-white/90 backdrop-blur-md rounded-xl">
          <div>
            <label className="block mb-1 ml-1 text-[11px] font-bold text-gray-500 uppercase tracking-wider">📍 Lokasi</label>
            <select
              value={searchLokasi}
              onChange={(e) => setSearchLokasi(e.target.value)}
              className="w-full p-2.5 text-sm text-gray-700 bg-slate-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#006c49]/20 focus:border-[#006c49]"
            >
              <option>Jakarta Selatan</option>
              <option>Jakarta Pusat</option>
              <option>Jakarta Utara</option>
              <option>Jakarta Barat</option>
              <option>Tangerang Selatan</option>
              <option>Tangerang</option>
              <option>Bekasi</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 ml-1 text-[11px] font-bold text-gray-500 uppercase tracking-wider">📅 Tanggal</label>
            <input
              type="date"
              value={searchTanggal}
              onChange={(e) => setSearchTanggal(e.target.value)}
              className="w-full p-2.5 text-sm text-gray-700 bg-slate-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#006c49]/20 focus:border-[#006c49]"
            />
          </div>
          <div>
            <label className="block mb-1 ml-1 text-[11px] font-bold text-gray-500 uppercase tracking-wider">🕒 Waktu Main</label>
            <select
              value={searchWaktu}
              onChange={(e) => setSearchWaktu(e.target.value)}
              className="w-full p-2.5 text-sm text-gray-700 bg-slate-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#006c49]/20 focus:border-[#006c49]"
            >
              <option>06:00 - 08:00</option>
              <option>08:00 - 10:00</option>
              <option>16:00 - 18:00</option>
              <option>18:00 - 20:00</option>
            </select>
          </div>
          <button
            onClick={handleSearch}
            className="w-full py-2.5 bg-[#006c49] text-white rounded-lg font-bold shadow-md hover:bg-[#005236] transition cursor-pointer text-sm h-[42px] mt-2 md:mt-0"
          >
            Cari
          </button>
        </div>
      </div>

      {/* 3. POPULAR COURTS SECTION */}
      <section className="px-4 py-12 mx-auto sm:px-8 md:px-12 md:py-16 max-w-7xl">
        <div className="flex items-end justify-between mb-6 md:mb-8">
          <div>
            <span className="text-[#006c49] font-bold tracking-widest uppercase text-[10px] md:text-xs">Pilihan Terbaik</span>
            <h2 className="mt-0.5 text-xl md:text-2xl font-extrabold text-gray-900">Lapangan Populer Pekan Ini</h2>
          </div>
          <button onClick={handleSearch} className="text-xs font-bold text-[#006c49] hover:underline flex items-center gap-1 cursor-pointer shrink-0">
            Lihat Semua <span>&gt;</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {courts.map((court) => (
            <CourtCard
              key={court.id}
              id={court.id}
              name={court.name}
              location={court.location}
              price={court.price}
              rating={court.rating}
              image={court.image}
            />
          ))}
        </div>
      </section>

      {/* 4. CARA BOOKING SECTION */}
      <section className="px-4 py-12 border-gray-100 sm:px-8 md:px-12 md:py-16 bg-slate-50 border-y">
        <div className="mx-auto text-center max-w-7xl">
          <span className="text-[#006c49] font-bold tracking-widest uppercase text-[10px] md:text-xs">Proses Mudah</span>
          <h2 className="mt-0.5 mb-8 md:mb-12 text-xl md:text-2xl font-extrabold text-gray-900">Cara Booking di PadelKalcer</h2>

          <div className="relative flex flex-col items-center justify-between max-w-5xl gap-8 mx-auto md:flex-row md:gap-4">
            <div className="absolute top-10 left-16 right-16 h-0.5 bg-gray-200 hidden md:block z-0"></div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-[200px]">
              <div className="w-14 h-14 bg-white shadow-md border border-gray-100 rounded-xl flex items-center justify-center mb-3 text-[#006c49]">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <h4 className="mb-0.5 text-sm font-bold text-gray-900">Cari Lapangan</h4>
              <p className="text-[11px] text-gray-500">Pilih lokasi dan filter lapangan sesuai kebutuhanmu.</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-[200px]">
              <div className="w-14 h-14 bg-white shadow-md border border-gray-100 rounded-xl flex items-center justify-center mb-3 text-[#006c49]">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
              <h4 className="mb-0.5 text-sm font-bold text-gray-900">Pilih Jadwal</h4>
              <p className="text-[11px] text-gray-500">Pilih waktu main yang tersedia secara real-time.</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-[200px]">
              <div className="w-14 h-14 bg-white shadow-md border border-gray-100 rounded-xl flex items-center justify-center mb-3 text-[#006c49]">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              </div>
              <h4 className="mb-0.5 text-sm font-bold text-gray-900">Bayar Online</h4>
              <p className="text-[11px] text-gray-500">Pembayaran aman dengan berbagai metode instan.</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-[200px]">
              <div className="w-14 h-14 bg-white shadow-md border border-gray-100 rounded-xl flex items-center justify-center mb-3 text-[#006c49]">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0114 0z" /></svg>
              </div>
              <h4 className="mb-0.5 text-sm font-bold text-gray-900">Siap Main!</h4>
              <p className="text-[11px] text-gray-500">Tunjukkan booking ID di lokasi dan selamat bermain.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DUA KOLOM SECTION */}
      <section className="grid grid-cols-1 gap-12 px-4 py-16 mx-auto sm:px-8 md:px-12 max-w-7xl lg:grid-cols-2">

        {/* Kolom Kiri: Testimoni */}
        <div>
          <h3 className="mb-6 text-xl font-extrabold text-gray-900 md:text-2xl">Apa Kata Mereka?</h3>
          <div className="flex flex-col gap-4">
            <div className="p-4 bg-white border border-gray-100 shadow-sm sm:p-5 rounded-xl">
              <div className="flex text-amber-400 gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="mb-4 text-xs italic leading-relaxed text-gray-600 sm:text-sm">
                "PadelKalcer bener-bener ngerubah cara kami booking lapangan. Gak perlu lagi chat admin satu-satu buat tanya slot. UI nya clean banget!"
              </p>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100" className="object-cover w-8 h-8 rounded-full" alt="User" />
                <div>
                  <h5 className="text-xs font-bold text-gray-900">Andi Wijaya</h5>
                  <span className="text-[9px] text-gray-400 uppercase tracking-wider">Padel Enthusiast</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white border border-gray-100 shadow-sm sm:p-5 rounded-xl">
              <div className="flex text-amber-400 gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="mb-4 text-xs italic leading-relaxed text-gray-600 sm:text-sm">
                "Sangat membantu untuk cari lapangan di area baru pas lagi traveling. Pembayaran instan dan langsung dapat konfirmasi."
              </p>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100" className="object-cover w-8 h-8 rounded-full" alt="User" />
                <div>
                  <h5 className="text-xs font-bold text-gray-900">Sarah Putri</h5>
                  <span className="text-[9px] text-gray-400 uppercase tracking-wider">Tournament Player</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: FAQ */}
        <div>
          <h3 className="mb-6 text-xl font-extrabold text-gray-900 md:text-2xl">Pertanyaan Umum</h3>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, index) => (
              <div key={index} className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-xl">
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex items-center justify-between w-full p-4 text-xs font-bold text-left text-gray-800 transition outline-none cursor-pointer sm:text-sm hover:bg-slate-50"
                >
                  <span className="pr-2">{faq.q}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-4 w-4 text-gray-400 shrink-0 transition-transform duration-200 ${openFaq === index ? 'transform rotate-180' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {openFaq === index && (
                  <div className="p-4 pt-0 text-[11px] sm:text-xs leading-relaxed text-gray-500 border-t border-slate-50 bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </section>

      <Footer />

    </div>
  );
};

export default UserPage;