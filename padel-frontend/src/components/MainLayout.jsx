import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';


const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet /> {/* Halaman anak seperti UserPage akan muncul di sini */}
      </main>
    </>
  );
};

export default MainLayout;