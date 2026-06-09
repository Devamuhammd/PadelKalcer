import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';

const ProfilePage = () => {
  const navigate = useNavigate();
  
  // Mengambil data user
  const [user] = useState(() => {
    return JSON.parse(localStorage.getItem('user'));
  });

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
    window.location.reload();
  };

  // Proteksi rute jika belum login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-8 pb-10">
      {/* Header Profil */}
      <div className="bg-[#006c49] text-white p-8 rounded-2xl mb-8">
        <h2 className="text-2xl font-bold">Halo, {user.name}!</h2>
        <p className="opacity-90">Selamat datang kembali di PadelPro</p>
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Card Info User */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-[#006c49] font-bold text-xl">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-lg">{user.name}</h3>
            <p className="text-gray-500 text-sm">{user.email}</p>
          </div>
        </div>

        {/* Menu Navigasi Utama */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b hover:bg-gray-50 cursor-pointer flex justify-between items-center">
            <span className="font-medium text-gray-700">Booking Saya</span>
            <span className="text-gray-400">&gt;</span>
          </div>
          <div className="p-4 hover:bg-gray-50 cursor-pointer flex justify-between items-center">
            <span className="font-medium text-gray-700">Membership</span>
            <span className="text-gray-400">&gt;</span>
          </div>
        </div>

        {/* Bagian Pengaturan & Logout */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b hover:bg-gray-50 cursor-pointer flex justify-between items-center">
            <span className="font-medium text-gray-700">Pengaturan Akun (Password, dll.)</span>
            <span className="text-gray-400">&gt;</span>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full p-4 text-left text-red-500 font-bold hover:bg-red-50 transition-colors"
          >
            Keluar (Logout)
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;