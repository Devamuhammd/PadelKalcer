import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react'; // Import ikon hamburger dan close

function Navbar() {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [isOpenMobile, setIsOpenMobile] = useState(false); // State untuk menu HP

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className="relative z-50 px-4 py-4 bg-white shadow-sm sm:px-8 lg:px-12 lg:py-6">
      <div className="flex items-center justify-between">
        
        {/* LOGO */}
        <Link to={user ? "/userpage" : "/"} className="text-xl sm:text-2xl font-extrabold text-[#006c49]">
          PadelKalcer
        </Link>

        {/* MENU TENGAH (Hanya muncul di Laptop/Tablet: md ke atas) */}
        <div className="hidden gap-8 font-medium text-gray-700 md:flex">
          <Link to={user ? "/userpage" : "/"} className="hover:text-[#006c49] transition-colors">
            Beranda
          </Link>
          <Link to="/searchpage" className="hover:text-[#006c49] transition-colors">
            Cari Lapangan
          </Link>
        </div>

        {/* AUTH SECTION (Desktop: md ke atas) */}
        <div className="items-center hidden gap-4 md:flex">
          {user ? (
            <>
              <span className="font-semibold text-gray-700">Hai, {user.name}</span>
              <div className="relative">
                <button 
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="px-6 py-2 bg-[#006c49] hover:bg-[#005236] text-white rounded-full font-bold transition-all active:scale-[0.98]"
                >
                  Akun Saya
                </button>

                {showDropdown && (
                  <div className="absolute right-0 z-50 w-48 py-2 mt-2 bg-white border border-gray-100 shadow-xl rounded-xl animate-in fade-in slide-in-from-top-1">
                    <Link 
                      to="/profile" 
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-slate-50 font-medium"
                      onClick={() => setShowDropdown(false)}
                    >
                      Profil Saya
                    </Link>
                    <hr className="my-1 border-gray-100" />
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 font-bold"
                    >
                      Keluar (Logout)
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link to="/login" className="px-6 py-2 bg-[#006c49] hover:bg-[#005236] text-white rounded-full font-bold transition-all">
              Masuk
            </Link>
          )}
        </div>

        {/* TOMBOL HAMBURGER (Hanya muncul di HP: di bawah ukuran md) */}
        <div className="flex items-center md:hidden">
          <button 
            onClick={() => setIsOpenMobile(!isOpenMobile)}
            className="text-gray-700 hover:text-[#006c49] focus:outline-none"
          >
            {isOpenMobile ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* TAMPILAN MENU DROP-DOWN MOBILE (Hanya aktif di HP ketika diklik) */}
      {isOpenMobile && (
        <div className="pt-4 mt-4 space-y-4 border-t border-gray-100 md:hidden animate-in fade-in slide-in-from-top-2">
          <Link 
            to={user ? "/userpage" : "/"} 
            className="block font-medium text-gray-700 hover:text-[#006c49] py-1"
            onClick={() => setIsOpenMobile(false)}
          >
            Beranda
          </Link>
          <Link 
            to="/searchpage" 
            className="block font-medium text-gray-700 hover:text-[#006c49] py-1"
            onClick={() => setIsOpenMobile(false)}
          >
            Cari Lapangan
          </Link>
          
          <hr className="my-2 border-gray-100" />
          
          {user ? (
            <div className="pt-1 space-y-3">
              <p className="text-sm font-semibold text-gray-500">Login sebagai: <span className="text-gray-800">{user.name}</span></p>
              <Link 
                to="/profile"
                className="block text-center w-full py-2.5 border border-[#006c49] text-[#006c49] rounded-xl font-bold text-sm"
                onClick={() => setIsOpenMobile(false)}
              >
                Profil Saya
              </Link>
              <button
                onClick={() => { setIsOpenMobile(false); handleLogout(); }}
                className="block w-full py-2.5 bg-red-50 text-red-600 rounded-xl font-bold text-sm text-center"
              >
                Keluar (Logout)
              </button>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="block text-center w-full py-3 bg-[#006c49] text-white rounded-xl font-bold text-sm shadow-md"
              onClick={() => setIsOpenMobile(false)}
            >
              Masuk / Daftar Akun
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;