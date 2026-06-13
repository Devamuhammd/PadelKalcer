import { Link } from 'react-router-dom';
import heroImg from '../assets/landingPage.jpg';

function LandingPage() {
  return (
    <main className="relative flex items-center justify-center w-full min-h-screen py-8 overflow-hidden bg-gray-900">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg}
          alt="Padel Court" 
          className="object-cover w-full h-full opacity-60" 
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-[480px] px-4 sm:px-6 flex flex-col items-center">
        {/* Responsive Padding: p-6 di HP, p-10 di Laptop */}
        <div className="w-full p-6 text-center shadow-2xl bg-white/90 backdrop-blur-xl sm:p-10 rounded-3xl">
          {/* Responsive Text: text-2xl di HP, text-3xl di Laptop */}
          <h1 className="mb-4 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
            Main Padel Jadi Lebih Seru di PadelKalcer
          </h1>
          <p className="mb-8 text-sm text-gray-600 sm:text-base">
            Nikmati pengalaman booking lapangan kelas dunia, pantau jadwal komunitas, dan tingkatkan permainan Anda dengan mudah.
          </p>
          
          <div className="space-y-3 sm:space-y-4">
            <Link to="/register" className="flex items-center justify-center w-full bg-[#006c49] text-white py-3.5 sm:py-4 rounded-xl font-bold hover:bg-[#005236] transition-all text-sm sm:text-base shadow-md">
              Daftar Sekarang →
            </Link>
            <Link to="/login" className="block w-full border-2 border-gray-200 py-3.5 sm:py-4 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-all text-sm sm:text-base">
              Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default LandingPage;