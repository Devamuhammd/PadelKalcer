const Footer = () => (
  <footer className="bg-white py-12 border-t mt-12">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h4 className="font-bold text-[#006c49] text-lg mb-4">PadelPro</h4>
        <p className="text-gray-500 text-sm">Sistem booking padel tercanggih.</p>
      </div>
      {/* Tambahkan kolom link lainnya di sini */}
    </div>
    <div className="text-center mt-8 text-sm text-gray-400">© 2026 PadelPro. All rights reserved.</div>
  </footer>
);

export default Footer;