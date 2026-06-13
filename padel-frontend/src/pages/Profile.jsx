import { useState } from 'react';

const ProfilePage = () => {
  // Ambil data user dari localStorage
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'karina', email: 'karina@gmail.com' };
  
  // State untuk mengontrol menu/tab aktif
  const [activeTab, setActiveTab] = useState('booking'); // Pilihan: 'booking', 'membership', 'pengaturan'

  // State mock untuk form pengaturan akun
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: '081234567890',
    password: ''
  });

  // Data dummy untuk riwayat booking lapangan padel
  const bookingHistory = [
    {
      id: "BK-88291",
      courtName: "Elite Padel Club",
      courtType: "Indoor Court A",
      date: "15 Juni 2026",
      time: "16:00 - 18:00 WIB",
      price: "Rp 500.000",
      status: "Mendatang", // Status: Mendatang, Selesai, Dibatalkan
    },
    {
      id: "BK-87102",
      courtName: "The Smash Arena",
      courtType: "Outdoor Court 2",
      date: "08 Juni 2026",
      time: "08:00 - 10:00 WIB",
      price: "Rp 400.000",
      status: "Selesai",
    }
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    alert('Profil berhasil diperbarui!');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-12">
      <div className="max-w-6xl mx-auto">
        
        {/* Banner Selamat Datang */}
        <div className="w-full bg-[#006c49] text-white p-8 rounded-2xl shadow-sm mb-6 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="mb-1 text-3xl font-extrabold">Halo, {user.name}!</h2>
            <p className="text-sm text-white/80">Selamat datang kembali di dashboard profil PadelKalcer Anda</p>
          </div>
          <div className="absolute top-0 bottom-0 right-0 w-1/3 transform -skew-x-12 pointer-events-none bg-gradient-to-l from-white/10 to-transparent"></div>
        </div>

        {/* Layout Utama: Grid Kiri (Menu Utama) & Kanan (Detail Konten Fitur) */}
        <div className="grid items-start grid-cols-1 gap-8 lg:grid-cols-3">
          
          {/* ================= AREA KIRI: KARTU IDENTITAS & MENU UTAMA ================= */}
          <div className="flex flex-col gap-4">
            {/* Kartu Profil Singkat */}
            <div className="flex items-center gap-4 p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
              <div className="w-14 h-14 bg-[#e6f4ef] text-[#006c49] font-black text-2xl rounded-2xl flex items-center justify-center shadow-inner">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">{user.name}</h4>
                <p className="text-xs text-gray-400">{user.email}</p>
              </div>
            </div>

            {/* List Menu Navigasi Akun */}
            <div className="flex flex-col gap-1 p-2 overflow-hidden bg-white border border-gray-100 shadow-sm rounded-2xl">
              <button 
                onClick={() => setActiveTab('booking')}
                className={`w-full flex items-center justify-between p-4 rounded-xl font-bold text-sm transition text-left cursor-pointer outline-none ${activeTab === 'booking' ? 'bg-[#e6f4ef] text-[#006c49]' : 'text-gray-700 hover:bg-slate-50'}`}
              >
                <span>Booking Saya</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
              </button>

              <button 
                onClick={() => setActiveTab('membership')}
                className={`w-full flex items-center justify-between p-4 rounded-xl font-bold text-sm transition text-left cursor-pointer outline-none ${activeTab === 'membership' ? 'bg-[#e6f4ef] text-[#006c49]' : 'text-gray-700 hover:bg-slate-50'}`}
              >
                <span>Membership</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
              </button>

              <button 
                onClick={() => setActiveTab('pengaturan')}
                className={`w-full flex items-center justify-between p-4 rounded-xl font-bold text-sm transition text-left cursor-pointer outline-none ${activeTab === 'pengaturan' ? 'bg-[#e6f4ef] text-[#006c49]' : 'text-gray-700 hover:bg-slate-50'}`}
              >
                <span>Pengaturan Akun</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
              </button>

              <hr className="my-2 border-gray-100" />
              
              <button 
                onClick={handleLogout}
                className="flex items-center justify-between w-full p-4 text-sm font-bold text-left text-red-600 transition outline-none cursor-pointer rounded-xl hover:bg-red-50/60"
              >
                <span>Keluar (Logout)</span>
              </button>
            </div>
          </div>

          {/* ================= AREA KANAN: DETAIL KONTEN FITUR DINAMIS ================= */}
          <div className="lg:col-span-2 bg-white border border-gray-100 p-6 rounded-2xl shadow-sm min-h-[420px]">
            
            {/* TAMPILAN FITUR: BOOKING SAYA */}
            {activeTab === 'booking' && (
              <div>
                <h3 className="mb-1 text-xl font-extrabold text-gray-900">Riwayat Booking</h3>
                <p className="mb-6 text-xs text-gray-400">Pantau jadwal pemesanan lapangan aktif dan riwayat main Anda</p>
                
                <div className="flex flex-col gap-4">
                  {bookingHistory.map((booking, idx) => (
                    <div key={idx} className="flex flex-col items-start justify-between gap-4 p-5 transition bg-white border border-gray-100 rounded-xl hover:shadow-md md:flex-row md:items-center">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[10px] font-bold bg-slate-100 text-gray-500 px-2 py-0.5 rounded-md uppercase tracking-wider">{booking.id}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${booking.status === 'Mendatang' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                            {booking.status}
                          </span>
                        </div>
                        <h4 className="text-base font-extrabold text-gray-900">{booking.courtName}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">{booking.courtType} • {booking.date}</p>
                        <p className="flex items-center gap-1 mt-1 text-xs text-gray-400">🕒 {booking.time}</p>
                      </div>
                      <div className="flex items-end justify-between w-full pt-3 border-t border-gray-100 md:flex-col md:w-auto md:border-none md:pt-0">
                        <span className="text-sm font-black text-gray-900">{booking.price}</span>
                        {booking.status === 'Mendatang' && (
                          <button className="text-xs text-[#006c49] font-bold hover:underline mt-1 cursor-pointer outline-none">
                            Lihat Tiket Masuk &gt;
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAMPILAN FITUR: MEMBERSHIP */}
            {activeTab === 'membership' && (
              <div>
                <h3 className="mb-1 text-xl font-extrabold text-gray-900">Status Keanggotaan</h3>
                <p className="mb-6 text-xs text-gray-400">Nikmati potongan harga eksklusif dan jaminan prioritas booking</p>
                
                {/* ID Card Keanggotaan */}
                <div className="w-full max-w-md bg-gradient-to-br from-[#0c241b] to-[#006c49] text-white p-6 rounded-xl shadow-lg relative overflow-hidden mb-6">
                  <div className="relative z-10 flex items-start justify-between mb-12">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-emerald-300 uppercase">PadelPro Exclusive</span>
                      <h4 className="text-xl font-black mt-0.5">SILVER MEMBER</h4>
                    </div>
                    <span className="px-3 py-1 text-xs font-bold rounded-full bg-white/20 backdrop-blur-md">Aktif</span>
                  </div>
                  <div className="relative z-10 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] text-white/50 uppercase tracking-wider">Nama Anggota</p>
                      <p className="text-sm font-bold tracking-wide">{user.name.toUpperCase()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-white/50 uppercase tracking-wider">Valid Hingga</p>
                      <p className="font-mono text-xs">31 Des 2026</p>
                    </div>
                  </div>
                  {/* Efek Lingkaran Estetik */}
                  <div className="absolute w-32 h-32 rounded-full pointer-events-none -right-10 -bottom-10 bg-emerald-500/10 blur-xl"></div>
                </div>

                {/* List Benefit */}
                <h4 className="mb-3 text-sm font-bold text-gray-900">Keuntungan Member Anda:</h4>
                <ul className="space-y-2 text-xs text-gray-600">
                  <li className="flex items-center gap-2">🟢 Diskon 10% di seluruh mitra lapangan PadelPro.</li>
                  <li className="flex items-center gap-2">🟢 Akses booking lebih awal 3 hari sebelum slot dibuka untuk umum.</li>
                  <li className="flex items-center gap-2">🟢 Free flow air mineral setiap datang ke lapangan utama.</li>
                </ul>
              </div>
            )}

            {/* TAMPILAN FITUR: PENGATURAN AKUN */}
            {activeTab === 'pengaturan' && (
              <div>
                <h3 className="mb-1 text-xl font-extrabold text-gray-900">Informasi Profil</h3>
                <p className="mb-6 text-xs text-gray-400">Perbarui detail personal dan kelola kata sandi keamanan akun Anda</p>
                
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="block mb-1 text-xs font-bold tracking-wider text-gray-500 uppercase">Nama Lengkap</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full p-3 text-sm text-gray-700 bg-slate-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#006c49]/20 focus:border-[#006c49]" 
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-xs font-bold tracking-wider text-gray-500 uppercase">Nomor Telepon</label>
                      <input 
                        type="text" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full p-3 text-sm text-gray-700 bg-slate-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#006c49]/20 focus:border-[#006c49]" 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1 text-xs font-bold tracking-wider text-gray-500 uppercase">Alamat Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      disabled
                      className="w-full p-3 text-sm text-gray-400 border border-gray-200 rounded-lg outline-none cursor-not-allowed bg-slate-100" 
                    />
                  </div>

                  <div>
                    <label className="block mb-1 text-xs font-bold tracking-wider text-gray-500 uppercase">Ubah Kata Sandi (Opsional)</label>
                    <input 
                      type="password" 
                      name="password"
                      placeholder="Masukkan kata sandi baru"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full p-3 text-sm text-gray-700 bg-slate-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#006c49]/20 focus:border-[#006c49]" 
                    />
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit" 
                      className="px-6 py-2.5 bg-[#006c49] hover:bg-[#005236] text-white rounded-lg font-bold text-sm shadow-md transition cursor-pointer outline-none"
                    >
                      Simpan Perubahan
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;