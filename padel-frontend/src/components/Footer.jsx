const Footer = () => (
  <footer className="py-12 mt-12 bg-white border-t">
    <div className="grid grid-cols-1 gap-8 px-6 mx-auto max-w-7xl md:grid-cols-4">
      <div>
        <h4 className="font-bold text-[#006c49] text-lg mb-4">PadelKalcer</h4>
        <p className="text-sm text-gray-500">Sistem booking padel tercanggih.</p>
      </div>
      {/* Tambahkan kolom link lainnya di sini */}
    </div>
    <div className="mt-8 text-sm text-center text-gray-400">© 2026 PadelKalcer. All rights reserved.</div>
  </footer>
);

export default Footer;