import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const CourtDetail = () => {
  const { id } = useParams();

  // State Utama
  const [court, setCourt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('2026-06-11');
  const [selectedSlots, setSelectedSlots] = useState([]);
  
  // State baru untuk kontrol tampilan Pop-up/Modal Sukses Booking
  const [isModalOpen, setIsModalOpen] = useState(false);

  // State untuk jam yang sudah dibooking
  const [bookedSlots] = useState(["09:00", "10:00", "14:00", "18:00"]);

  const times = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];
  
  const hourlyRate = court ? parseInt(court.harga.replace(/[^0-9]/g, '')) * 1000 || 150000 : 150000;
  const adminFee = 5000;

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/courts/${id}`)
      .then(response => {
        setCourt(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Gagal mengambil detail lapangan:", error);
        setLoading(false);
      });
  }, [id]);

  const toggleSlot = (time) => {
    if (selectedSlots.includes(time)) {
      setSelectedSlots(selectedSlots.filter(t => t !== time));
    } else {
      setSelectedSlots([...selectedSlots, time]);
    }
  };

  const duration = selectedSlots.length;
  const subtotal = duration * hourlyRate;
  const total = duration > 0 ? subtotal + adminFee : 0;

  // Fungsi saat tombol "Booking Sekarang" diklik
  const handleBookingSubmit = () => {
    if (selectedSlots.length === 0) {
      alert("Silakan pilih jam bermain terlebih dahulu!");
      return;
    }
    // Langsung buka tampilan modal sukses booking
    setIsModalOpen(true);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center font-bold text-[#006c49]">Memuat Detail Lapangan...</div>;
  }

  if (!court) {
    return <div className="flex items-center justify-center min-h-screen font-bold text-red-500">Lapangan tidak ditemukan!</div>;
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans text-[#0b1c30]">
      <main className="max-w-[1280px] mx-auto pt-24 pb-12 px-6">
        
        <Link to="/search" className="inline-flex items-center gap-2 text-[#565e74] hover:text-[#006c49] font-semibold text-sm mb-6 transition-colors">
          <span className="text-sm material-symbols-outlined">arrow_back</span> Kembali ke Jelajah Peta
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Kolom Kiri */}
          <div className="flex flex-col gap-8 lg:col-span-8">
            <section className="flex flex-col gap-4">
              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden shadow-md group bg-slate-200">
                <img 
                  alt={court.nama} 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" 
                  src={court.images && court.images.length > 0 ? `http://127.0.0.1:8000/${court.images[0]}` : `http://127.0.0.1:8000/${court.image}`}
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1200";
                  }}
                />
                <div className="absolute flex items-center gap-2 px-4 py-2 border rounded-full top-4 left-4 bg-white/70 backdrop-blur-md border-slate-200">
                  <span className="material-symbols-outlined text-[#006c49] text-[18px] font-fill">star</span>
                  <span className="text-xs font-bold">{court.rating || '4.8'} (Rating Lapangan)</span>
                </div>
              </div>
            </section>

            <section className="flex flex-col gap-4 p-6 bg-white border shadow-sm rounded-2xl border-slate-100">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="mb-2 text-2xl font-bold tracking-tight md:text-3xl">{court.nama}</h1>
                  <div className="flex items-center gap-2 text-[#565e74]">
                    <span className="material-symbols-outlined text-[20px] text-[#006c49]">location_on</span>
                    <span className="text-sm font-medium">{court.alamat}</span>
                  </div>
                </div>
                <div className="text-left lg:text-right">
                  <div className="text-[#565e74] text-xs uppercase tracking-wider mb-1">Harga Lapangan</div>
                  <div className="text-[#006c49] font-extrabold text-2xl">{court.harga}<span className="text-[#565e74] text-sm font-normal">/jam</span></div>
                </div>
              </div>

              <div className="h-[1px] bg-slate-100 my-2"></div>
              
              <div>
                <h3 className="mb-4 text-lg font-bold">Fasilitas Tersedia</h3>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {court.fasilitas && (typeof court.fasilitas === 'string' ? JSON.parse(court.fasilitas) : court.fasilitas).map((fas, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 border rounded-xl bg-slate-50 border-slate-100">
                      <span className="material-symbols-outlined text-[#006c49]">check_circle</span>
                      <span className="font-semibold text-[#3c4a42] text-xs">{fas}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Kolom Kanan (Widget Booking) */}
          <div className="lg:col-span-4">
            <div className="sticky flex flex-col gap-6 p-6 border shadow-xl top-24 bg-white/70 backdrop-blur-md border-slate-200 rounded-2xl">
              <h2 className="text-xl font-bold">Pesan Lapangan</h2>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#3c4a42] uppercase">Pilih Tanggal</label>
                <input 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:ring-2 focus:ring-[#006c49] text-sm font-medium" 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold py-1 border-b border-slate-100">
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded bg-white border border-slate-300"></div>
                  <span className="text-[#565e74]">Tersedia</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded bg-[#006c49]"></div>
                  <span className="text-[#565e74]">Pilihanmu</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded bg-red-500"></div>
                  <span className="text-[#565e74]">Sudah Dibooking</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-end justify-between">
                  <label className="text-xs font-bold text-[#3c4a42] uppercase">Pilih Jam</label>
                  <span className="text-xs text-[#565e74]">Durasi: <span className="font-bold text-[#006c49]">{duration} jam</span></span>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {times.map((time, idx) => {
                    const isBooked = bookedSlots.includes(time);
                    const isSelected = selectedSlots.includes(time);

                    return (
                      <button
                        key={idx}
                        disabled={isBooked}
                        onClick={() => toggleSlot(time)}
                        className={`p-2.5 text-xs font-bold rounded-lg border text-center transition-all ${
                          isBooked 
                            ? 'bg-red-500 text-white border-red-500 opacity-80 cursor-not-allowed line-through' 
                            : isSelected 
                            ? 'bg-[#006c49] text-white border-[#006c49] shadow-md' 
                            : 'bg-white text-[#0b1c30] border-slate-200 hover:border-[#006c49] hover:text-[#006c49]'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2 p-4 text-xs font-medium border bg-slate-50 border-slate-100 rounded-xl">
                <div className="flex justify-between text-[#565e74]">
                  <span>Biaya Sewa ({duration} jam)</span>
                  <span className="font-bold text-[#0b1c30]">Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-[#565e74]">
                  <span>Biaya Admin</span>
                  <span className="font-bold text-[#0b1c30]">Rp {adminFee.toLocaleString('id-ID')}</span>
                </div>
                <div className="h-[1px] bg-slate-200 my-1"></div>
                <div className="flex justify-between font-bold text-sm text-[#006c49]">
                  <span>Total Bayar</span>
                  <span>Rp {total.toLocaleString('id-ID')}</span>
                </div>
              </div>

              {/* Memicu fungsi handleBookingSubmit saat diklik */}
              <button 
                onClick={handleBookingSubmit}
                className="w-full bg-[#006c49] hover:bg-[#005236] text-white py-3.5 rounded-xl font-bold text-sm shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                Booking Sekarang
                <span className="text-sm material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* ========================================================= */}
      {/* COMPONENT MODAL POP-UP: TAMPILAN INVOICE / SUKSES BOOKING */}
      {/* ========================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="flex flex-col w-full max-w-md gap-6 p-6 bg-white border shadow-2xl rounded-2xl border-slate-100 animate-scale-up">
            
            {/* Bagian Header Sukses */}
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex items-center justify-center w-16 h-16 mb-2 rounded-full bg-emerald-50 text-emerald-500">
                <span className="text-4xl font-bold material-symbols-outlined">check_circle</span>
              </div>
              <h3 className="text-xl font-bold text-[#0b1c30]">Booking Berhasil!</h3>
              <p className="text-xs text-[#565e74]">Jadwal bermain Anda telah berhasil diamankan.</p>
            </div>

            {/* Bagian Ringkasan Nota (Invoice) */}
            <div className="flex flex-col gap-3 p-4 text-xs border border-dashed border-slate-200 rounded-xl bg-slate-50">
              <div className="flex justify-between pb-2 border-b border-slate-100">
                <span className="text-[#565e74]">Tempat</span>
                <span className="font-bold text-[#0b1c30] text-right">{court.nama}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-100">
                <span className="text-[#565e74]">Tanggal</span>
                <span className="font-bold text-[#0b1c30]">{selectedDate}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-100">
                <span className="text-[#565e74]">Jam Dipilih</span>
                <span className="font-bold text-[#006c49] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 text-[11px]">
                  {selectedSlots.join(', ')}
                </span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-[#565e74]">Total Pembayaran</span>
                <span className="font-extrabold text-sm text-[#006c49]">Rp {total.toLocaleString('id-ID')}</span>
              </div>
            </div>

            {/* Tombol Aksi Tutup */}
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  setSelectedSlots([]); // Reset slot setelah sukses
                }}
                className="w-full bg-[#006c49] hover:bg-[#005236] text-white py-3 rounded-xl font-bold text-sm shadow-md transition"
              >
                Selesai & Tutup
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default CourtDetail;