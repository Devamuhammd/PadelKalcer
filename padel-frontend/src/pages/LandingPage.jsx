import { Link } from 'react-router-dom';
import heroImg from '../assets/landingPage.jpg';

function LandingPage() {
  return (
    <main className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gray-900">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg}
          alt="Padel Court" 
          className="w-full h-full object-cover opacity-60" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/70 z-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-[480px] px-6 flex flex-col items-center">
        <div className="bg-white/90 backdrop-blur-xl p-10 rounded-3xl shadow-2xl text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
            Main Padel Jadi Lebih Seru di PadelPro
          </h1>
          <p className="text-gray-600 mb-8">
            Nikmati pengalaman booking lapangan kelas dunia, pantau jadwal komunitas, dan tingkatkan permainan Anda dengan mudah.
          </p>
          
          <div className="space-y-4">
            <Link to="/register" className="flex items-center justify-center w-full bg-[#006c49] text-white py-4 rounded-xl font-bold hover:bg-[#005236] transition-all">
              Daftar Sekarang →
            </Link>
            <Link to="/login" className="block w-full border-2 border-gray-200 py-4 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-all">
              Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default LandingPage;