import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state?.bookingData; // ✅ Deklarasi dulu

  // ✅ Console.log SETELAH deklarasi bookingData
  console.log("location.state:", location.state);
  console.log("bookingData:", bookingData);
  console.log("booking_id:", bookingData?.booking_id);

  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    const clientKey = import.meta.env.VITE_MIDTRANS_CLIENT_KEY;
    const script = document.createElement("script");
    script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
    script.setAttribute("data-client-key", clientKey);
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handlePayment = async () => {
    const token = localStorage.getItem('token');

    // ✅ Cek dulu sebelum fetch
    console.log("handlePayment dipanggil, booking_id:", bookingData?.booking_id);

    if (!bookingData?.booking_id) {
      alert("Booking ID tidak ditemukan, silakan ulangi pemesanan.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/create-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          booking_id: bookingData.booking_id
        }),
      });

      const data = await response.json();
      console.log("Response create-payment:", data);

      if (window.snap && data.snap_token) {
        sessionStorage.setItem('bookingData', JSON.stringify(bookingData));
        
        window.snap.pay(data.snap_token, {
        onSuccess: (result) => {
            console.log("Payment success:", result);
         navigate('/booking-success', { state: { bookingData } });
        },
        onPending: (result) => console.log("Pembayaran tertunda:", result),
        onError: (result) => console.error("Error:", result),
        onClose: () => console.log("User menutup pop-up"),
        });
      } else {
        alert("Gagal mendapatkan token pembayaran.");
      }
    } catch (error) {
      console.error("Gagal memulai pembayaran:", error);
      alert("Terjadi kendala saat menghubungkan ke sistem.");
    }
  };

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!bookingData) return (
    <div className="p-10 text-center">
      Data tidak ditemukan.
      <button onClick={() => navigate('/')} className="underline text-emerald-600"> Kembali</button>
    </div>
  );

  return (
    <div className="min-h-screen px-6 pt-32 pb-12 bg-slate-50">
      <main className="grid max-w-6xl grid-cols-1 gap-8 mx-auto lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <h1 className="text-3xl font-bold text-gray-900">Pembayaran</h1>
          <div className="p-6 bg-white border shadow-sm rounded-2xl">
            <h2 className="mb-4 font-bold">Metode Pembayaran</h2>
            <div className="p-4 border rounded-xl border-emerald-600 bg-emerald-50">
              <p className="font-semibold text-emerald-800">Pembayaran via Midtrans</p>
              <p className="text-sm text-emerald-600">Selesaikan transaksi melalui pop-up aman kami.</p>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky p-6 bg-white border shadow-lg rounded-2xl top-24">
            <div className="p-4 mb-6 text-center border border-orange-100 bg-orange-50 rounded-xl">
              <p className="text-sm font-bold text-orange-600">Selesaikan dalam</p>
              <p className="font-mono text-2xl font-bold text-orange-600">{formatTime(timeLeft)}</p>
            </div>

            <h3 className="mb-4 font-bold">Ringkasan Pesanan</h3>
            <div className="pb-4 mb-6 space-y-3 border-b">
              <div className="flex justify-between">
                <span className="text-gray-500">Lapangan</span>
                <span className="font-semibold">{bookingData.courtName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Waktu</span>
                <span className="font-semibold">{bookingData.date}</span>
              </div>
            </div>

            <div className="flex justify-between mb-6 text-lg font-bold">
              <span>Total</span>
              <span className="text-emerald-700">Rp {bookingData.total?.toLocaleString()}</span>
            </div>

            <button
              onClick={handlePayment}
              className="w-full py-4 bg-[#006c49] text-white font-bold rounded-xl hover:bg-[#005a3d] transition-colors"
            >
              Bayar Sekarang
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default PaymentPage;