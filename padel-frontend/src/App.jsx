import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout'; 
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import UserPage from './pages/Userpage';
import ProfilePage from './pages/Profile';
import SearchPage from './pages/SearchPage'; 
import DetailPage from './pages/DetailPage';
import BookingPage from './pages/BookingPage';
import CourtDetail from './pages/CourtDetail';
import PaymentPage from './pages/PaymentPage';
import BookingSuccess from './pages/Bookingsuccess';
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* ====================================================================
            1. HALAMAN TANPA NAVBAR & FOOTER USER (HALAMAN UTAMA / AUTH)
           ==================================================================== */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ====================================================================
            2. HALAMAN KHUSUS ADMIN (BERDIRI SENDIRI, TERPISAH DARI ELEMEN USER)
           ==================================================================== */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        {/* ====================================================================
            3. HALAMAN DENGAN NAVBAR & FOOTER (MENGGUNAKAN MAINLAYOUT)
           ==================================================================== */}
        <Route element={<MainLayout />}>
          <Route path="/userpage" element={<UserPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          
          {/* Rute Utama Peta Web-GIS / Pencarian Lapangan */}
          <Route path="/searchpage" element={<SearchPage />} />
          <Route path="/detail/:id" element={<DetailPage />} />
          <Route path="/booking/:id" element={<BookingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/booking-success" element={<BookingSuccess />} />
          
          {/* Rute Detail Lapangan & Grid Jam Booking */}
          <Route path="/court/:id" element={<CourtDetail />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;