import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Mail, Lock, } from 'lucide-react';
import heroImg from '../assets/padelll.jpg';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

 const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/login', { email, password });
      
      // Simpan data user ke localStorage
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      // Pindahkan ke halaman userpage setelah login sukses
      navigate('/userpage'); 
      
      // Reload agar Navbar mendeteksi perubahan data di localStorage
      window.location.reload(); 
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Login Gagal: Cek kembali email dan password Anda');
    }
  };

  return (
    <div className="flex min-h-screen overflow-hidden bg-white font-sans">
      {/* Left Side: Visual Anchor */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img 
          alt="Padel Action" 
          className="absolute inset-0 w-full h-full object-cover object-center" 
          src={heroImg}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="absolute bottom-12 left-12 right-12">
          <div className="bg-white/30 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-2xl">
            <h1 className="text-3xl font-bold text-white mb-2">Dominasi Lapangan.</h1>
            <p className="text-lg text-white/90">Bergabunglah dengan komunitas padel eksklusif dan tingkatkan permainan Anda hari ini.</p>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gradient-to-br from-green-50 to-white">
        <div className="w-full max-w-[480px]">
          <div className="mb-10 text-center lg:text-left">
            <span className="text-2xl font-extrabold text-[#006c49] mb-2 block">PadelPro</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Selamat Datang Kembali</h2>
            <p className="text-gray-500">Silakan masuk ke akun Anda untuk melanjutkan pemesanan lapangan.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Alamat Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <input 
                  type="email" 
                  className="w-full pl-12 pr-4 py-3 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-[#006c49] transition-all" 
                  placeholder="nama@email.com" 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-semibold text-gray-700">Kata Sandi</label>
                <a href="#" className="text-sm text-[#006c49] hover:underline font-semibold">Lupa Kata Sandi?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <input 
                  type="password" 
                  className="w-full pl-12 pr-4 py-3 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-[#006c49] transition-all" 
                  placeholder="••••••••" 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-[#006c49] hover:bg-[#005236] text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98]">
              Masuk
            </button>
          </form>

          <p className="mt-8 text-center text-gray-600">
            Belum punya akun? <Link to="/register" className="text-[#006c49] font-bold hover:underline">Daftar Sekarang</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;