import { Link } from 'react-router-dom';

const Navbar = () => {
  // Mengambil data user dari localStorage
  // Kita gunakan opsional chaining agar tidak crash jika data kosong
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-4 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="font-bold text-2xl text-[#006c49]">PadelPro</div>
      
      <div className="flex gap-8 text-gray-600 font-medium">
        <Link to="/">Beranda</Link>
        <Link to="/cari-lapangan">Cari Lapangan</Link>
        <Link to="/turnamen">Turnamen</Link>
        <Link to="/membership">Membership</Link>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-gray-700 font-medium">Hai, {user.name}</span>
            <Link 
              to="/profile" 
              className="bg-[#006c49] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#005a3d] transition-all"
            >
              Akun Saya
            </Link>
          </div>
        ) : (
          <>
            <Link to="/login" className="text-[#006c49] font-bold">Login</Link>
            <Link to="/register" className="bg-[#006c49] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#005a3d] transition-all">Daftar</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;