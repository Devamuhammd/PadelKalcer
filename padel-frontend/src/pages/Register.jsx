import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { Mail, Lock, User, Apple } from 'lucide-react'; 
import heroImg from '../assets/padelll.jpg';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      // Menambahkan password_confirmation agar sesuai dengan aturan Laravel 'confirmed'
      await api.post('/register', { 
        name, 
        email, 
        password,
        password_confirmation: password // Mengirim nilai yang sama
      });
      
      alert('Registrasi Berhasil! Silakan masuk.');
      window.location.href = '/login'; 
    } catch (error) {
      // Menampilkan detail error dari backend jika ada (misal: email sudah terpakai)
      console.log(error.response?.data);
      alert(error.response?.data?.message || 'Registrasi Gagal');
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
            {/* 2. Perbaikan typo: text-3xl */}
            <h1 className="text-3xl font-bold text-white mb-2">Bergabung Bersama Kami.</h1>
            <p className="text-lg text-white/90">Daftarkan diri Anda dan mulai petualangan padel Anda bersama PadelPro.</p>
          </div>
        </div>
      </div>

      {/* Right Side: Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gradient-to-br from-green-50 to-white">
        <div className="w-full max-w-[480px]">
          <div className="mb-10 text-center lg:text-left">
            <span className="text-2xl font-extrabold text-[#006c49] mb-2 block">PadelPro</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Buat Akun Baru</h2>
            <p className="text-gray-500">Silakan lengkapi data diri Anda untuk memulai.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Nama Lengkap</label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <input 
                  type="text" 
                  className="w-full pl-12 pr-4 py-3 bg-gray-100 border-none rounded-xl focus:ring-2 focus:ring-[#006c49] transition-all" 
                  placeholder="Nama Lengkap Anda" 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                />
              </div>
            </div>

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
              <label className="block text-sm font-semibold text-gray-700">Kata Sandi</label>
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
              Daftar Sekarang
            </button>
          </form>

          {/* Social Logins */}
          <div className="mt-8">
            <div className="relative flex items-center mb-6">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink mx-4 text-gray-500 text-sm">Atau daftar dengan</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 shadow-sm transition">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" className="w-5 h-5" alt="Google" />
                <span className="font-semibold text-gray-700">Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 shadow-sm transition">
                <Apple size={20} className="text-black" />
                <span className="font-semibold text-gray-700">Apple</span>
              </button>
            </div>
          </div>

          {/* 3. Penggunaan Link yang benar */}
          <p className="mt-8 text-center text-gray-600">
            Sudah punya akun? <Link to="/login" className="text-[#006c49] font-bold hover:underline">Masuk di sini</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;