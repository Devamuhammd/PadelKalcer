import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout'; // Impor layout
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import UserPage from './pages/Userpage';
import ProfilePage from './pages/Profile';

function App() {
  return (
    <Router>
      <Routes>
        {/* Halaman Tanpa Navbar */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Halaman Dengan Navbar */}
        <Route element={<MainLayout />}>
          <Route path="/userpage" element={<UserPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;