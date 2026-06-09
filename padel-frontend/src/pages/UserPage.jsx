import Navbar from '../components/Navbar';
import CourtCard from '../components/CourtCard';
import Footer from '../components/Footer';

const UserPage = () => {
  const courts = [
    { id: 1, name: "Elite Padel Club", location: "Senayan, Jakarta Selatan", price: "250.000", rating: "4.9", image: "https://picsum.photos/400/300" },
    { id: 2, name: "The Smash Arena", location: "BSD City, Tangerang", price: "200.000", rating: "4.8", image: "https://picsum.photos/401/300" },
    { id: 3, name: "Urban Padel Roof", location: "Menteng, Jakarta Pusat", price: "300.000", rating: "5.0", image: "https://picsum.photos/402/300" },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[870px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://picsum.photos/1920/1080" className="w-full h-full object-cover" alt="Hero" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1c30]/80 via-[#0b1c30]/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white">
          <h1 className="text-5xl font-bold mb-6 leading-tight max-w-2xl">
            Booking Lapangan Padel Jadi Lebih Mudah dan Cepat
          </h1>
          <p className="text-lg mb-8 text-white/90 max-w-xl">
            Akses ribuan lapangan padel premium di seluruh Indonesia. Booking jadwal favoritmu dalam hitungan detik.
          </p>
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-[#10b981] text-white rounded-xl font-bold hover:scale-105 transition shadow-xl">Cari Lapangan</button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-xl font-bold">Booking Sekarang</button>
          </div>
        </div>
      </section>

      {/* Quick Search Bar (Overlap) */}
      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
        <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-white/40 flex flex-col md:flex-row gap-6 items-end">
          <div className="flex-1 w-full">
            <label className="text-sm font-bold ml-1 mb-2 block">Lokasi</label>
            <select className="w-full bg-slate-100 rounded-lg p-3 outline-none">
              <option>Jakarta Selatan</option>
              <option>Jakarta Pusat</option>
            </select>
          </div>
          <div className="flex-1 w-full">
            <label className="text-sm font-bold ml-1 mb-2 block">Tanggal</label>
            <input type="date" className="w-full bg-slate-100 rounded-lg p-3 outline-none" />
          </div>
          <button className="px-10 py-3.5 bg-[#006c49] text-white rounded-lg font-bold shadow-lg">Cari</button>
        </div>
      </div>

      {/* Popular Courts */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <span className="text-[#006c49] font-bold tracking-widest uppercase text-xs">Pilihan Terbaik</span>
        <h2 className="text-3xl font-bold mt-2 mb-10">Lapangan Populer Pekan Ini</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courts.map(court => <CourtCard key={court.id} {...court} />)}
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default UserPage;