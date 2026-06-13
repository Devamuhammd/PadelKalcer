import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Calendar } from 'lucide-react';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");

const venueData = {
    name: "Elite Padel Senayan",
    courts: [
        { id: 1, name: 'Lapangan Padel A', price: 150000 }, // ✅ id pakai angka, sesuai database
    ]
};

  const [times] = useState([
    { time: "07:00", available: true },
    { time: "08:00", available: false },
    { time: "09:00", available: true },
    { time: "10:00", available: true },
    { time: "11:00", available: true },
    { time: "12:00", available: true },
    { time: "13:00", available: false },
    { time: "14:00", available: true },
    { time: "15:00", available: true },
    { time: "16:00", available: true },
    { time: "17:00", available: true },
    { time: "18:00", available: true },
    { time: "19:00", available: true },
    { time: "20:00", available: true },
    { time: "21:00", available: true },
  ]);

  const [selectedCourt, setSelectedCourt] = useState(venueData.courts[0]);
  const adminFee = 5000;

  const toggleSlot = (slot) => {
    if (!slot.available) return;
    setSelectedSlots(prev => 
      prev.includes(slot.time) 
        ? prev.filter(t => t !== slot.time) 
        : [...prev, slot.time]
    );
  };

  const totalCost = (selectedSlots.length * selectedCourt.price) + (selectedSlots.length > 0 ? adminFee : 0);
  const today = new Date().toISOString().split('T')[0];

const handleNavigateToPayment = async () => {
    if (!selectedDate) { alert("Pilih tanggal!"); return; }
    if (selectedSlots.length === 0) { alert("Pilih slot waktu!"); return; }

    try {
        const token = localStorage.getItem('token');

        // ✅ Ambil jam pertama dan terakhir dari slots yang dipilih
        const sortedSlots = [...selectedSlots].sort();
        const startTime = sortedSlots[0];                    // "07:00"
        const lastSlot  = sortedSlots[sortedSlots.length - 1];
        const endHour   = parseInt(lastSlot.split(':')[0]) + 1;
        const endTime   = `${endHour.toString().padStart(2, '0')}:00`; // "09:00"

        const response = await fetch("http://localhost:8000/api/bookings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                court_id:    selectedCourt.id,  
                date:        selectedDate,
                start_time:  startTime,
                end_time:    endTime,
                total_price: totalCost,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            alert("Gagal membuat booking: " + (data.message || "Terjadi kesalahan"));
            return;
        }

        // ✅ Navigate ke payment dengan booking_id dari response
        navigate('/payment', {
            state: {
                bookingData: {
                    booking_id: data.id,
                    courtName:  selectedCourt.name,
                    date:       selectedDate,
                    slots:      selectedSlots,
                    total:      totalCost,
                }
            }
        });

    } catch (error) {
        console.error("Error:", error);
        alert("Terjadi kesalahan, coba lagi.");
    }
};

  return (
    <div className="min-h-screen px-6 pt-24 pb-12 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="mb-6 font-bold hover:text-[#006c49]">← Kembali ke Detail</button>
        
        <h1 className="mb-6 text-2xl font-bold">
          Pesan Lapangan: {venueData.name} 
          <span className="ml-2 text-lg font-normal text-gray-400">(ID: {id})</span>
        </h1>
        
        <div className="p-6 bg-white border shadow-sm rounded-2xl">
          {/* Pilih Lapangan */}
          <div className="mb-6">
            <label className="text-sm font-bold">Pilih Lapangan</label>
            <div className="grid grid-cols-1 gap-3 mt-2 md:grid-cols-3">
              {venueData.courts.map((court) => (
                <button
                  key={court.id}
                  onClick={() => {
                    setSelectedCourt(court);
                    setSelectedSlots([]); 
                  }}
                  className={`p-3 border-2 rounded-xl text-sm font-semibold transition ${
                    selectedCourt.id === court.id 
                      ? 'border-[#006c49] bg-[#e6f4ef] text-[#006c49]' 
                      : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                  }`}
                >
                  {court.name}
                </button>
              ))}
            </div>
          </div>

          {/* Pilih Tanggal */}
          <div className="mb-6">
            <label className="text-sm font-bold">Pilih Tanggal</label>
            <div className="relative mt-2">
              <input 
                type="date" 
                min={today}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-[#006c49]" 
              />
              <Calendar className="absolute text-gray-400 pointer-events-none right-3 top-3" size={18} /> 
            </div>
          </div>

          {/* Pilih Slot Waktu */}
          <div className="mb-6">
            <label className="text-sm font-bold">Pilih Slot Waktu</label>
            <div className="grid grid-cols-3 gap-2 mt-2 md:grid-cols-5">
              {times.map((slot) => (
                <button 
                  key={slot.time} 
                  onClick={() => toggleSlot(slot)}
                  disabled={!slot.available}
                  className={`p-2 border rounded-lg transition ${
                    !slot.available 
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200' 
                      : selectedSlots.includes(slot.time) 
                        ? 'bg-[#006c49] text-white border-[#006c49]' 
                        : 'hover:border-[#006c49] border-gray-200'
                  }`}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>

          {/* Ringkasan Harga */}
          <div className="p-4 mb-6 bg-slate-50 rounded-xl">
            <div className="flex justify-between text-gray-600">
              <span>Biaya Sewa ({selectedCourt.name} x {selectedSlots.length} jam)</span>
              <span>Rp {(selectedSlots.length * selectedCourt.price).toLocaleString()}</span>
            </div>
            <div className="flex justify-between mt-2 text-lg font-bold">
              <span>Total</span>
              <span>Rp {totalCost.toLocaleString()}</span>
            </div>
          </div>

          <button 
            onClick={handleNavigateToPayment}
            className="w-full py-4 bg-[#006c49] text-white font-bold rounded-xl hover:bg-[#005a3d] transition"
          >
            Lanjutkan ke Pembayaran
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;