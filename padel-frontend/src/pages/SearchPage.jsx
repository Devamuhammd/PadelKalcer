import { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Filter, MapPin, Star, ChevronDown, X } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapUpdater = ({ courts }) => {
  const map = useMap();
  useEffect(() => {
    if (courts.length === 0) return;
    if (courts.length === 1) {
      map.setView([courts[0].lat, courts[0].lng], 14);
    } else {
      const bounds = L.latLngBounds(courts.map(c => [c.lat, c.lng]));
      map.fitBounds(bounds, { padding: [60, 60] });
    }
  }, [courts, map]);
  return null;
};

const REGIONS = [
  { value: 'semua', label: 'Semua Wilayah' },
  { value: 'Jakarta Pusat', label: 'Jakarta Pusat' },
  { value: 'Jakarta Selatan', label: 'Jakarta Selatan' },
  { value: 'Jakarta Utara', label: 'Jakarta Utara' },
  { value: 'Jakarta Barat', label: 'Jakarta Barat' },
  { value: 'Tangerang Selatan', label: 'Tangerang Selatan' },
  { value: 'Tangerang', label: 'Tangerang' },
  { value: 'Bekasi', label: 'Bekasi' },
];

const PRICE_RANGES = [
  { value: 'semua', label: 'Semua Harga' },
  { value: 'murah', label: '< Rp 200.000' },
  { value: 'sedang', label: 'Rp 200–300rb' },
  { value: 'mahal', label: '> Rp 300.000' },
];

const courtsData = [
  { id: 1, name: "Elite Padel Senayan",     price: 250000, priceStr: "250.000", region: "Jakarta Selatan",   loc: "Jakarta Selatan, 1.2km",   rating: 4.9, lat: -6.2226, lng: 106.8096 },
  { id: 2, name: "PadelPro Kuningan",       price: 275000, priceStr: "275.000", region: "Jakarta Selatan",   loc: "Jakarta Selatan, 2.5km",   rating: 4.8, lat: -6.2300, lng: 106.8300 },
  { id: 3, name: "Urban Padel BSD",         price: 220000, priceStr: "220.000", region: "Tangerang Selatan", loc: "Tangerang Selatan, 12km",  rating: 4.7, lat: -6.3000, lng: 106.6700 },
  { id: 4, name: "The Arena Padel",         price: 300000, priceStr: "300.000", region: "Jakarta Utara",     loc: "Jakarta Utara, 4.8km",     rating: 5.0, lat: -6.1200, lng: 106.8500 },
  { id: 5, name: "Bekasi Padel Club",       price: 175000, priceStr: "175.000", region: "Bekasi",            loc: "Bekasi, 15km",             rating: 4.6, lat: -6.2349, lng: 106.9923 },
  { id: 6, name: "Tangerang Padel Arena",   price: 165000, priceStr: "165.000", region: "Tangerang",         loc: "Tangerang, 14km",          rating: 4.5, lat: -6.1781, lng: 106.6297 },
  { id: 7, name: "Central Padel Jakarta",   price: 260000, priceStr: "260.000", region: "Jakarta Pusat",     loc: "Jakarta Pusat, 3km",       rating: 4.7, lat: -6.1864, lng: 106.8346 },
  { id: 8, name: "West Side Padel",         price: 210000, priceStr: "210.000", region: "Jakarta Barat",     loc: "Jakarta Barat, 7km",       rating: 4.6, lat: -6.1675, lng: 106.7637 },
];

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const filterRef = useRef(null);

  // Baca query params dari UserPage saat pertama load
  const lokasiParam = searchParams.get('lokasi') || 'semua';

  const [visibleCount, setVisibleCount] = useState(2);
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeRegion, setActiveRegion] = useState(lokasiParam);
  const [activePrice, setActivePrice] = useState('semua');
  const [pendingRegion, setPendingRegion] = useState(lokasiParam);
  const [pendingPrice, setPendingPrice] = useState('semua');

  // Tutup dropdown jika klik di luar
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCourts = courtsData.filter(c => {
    const regionOk = activeRegion === 'semua' || c.region === activeRegion;
    const priceOk =
      activePrice === 'semua' ||
      (activePrice === 'murah' && c.price < 200000) ||
      (activePrice === 'sedang' && c.price >= 200000 && c.price <= 300000) ||
      (activePrice === 'mahal' && c.price > 300000);
    return regionOk && priceOk;
  });

  const displayedCourts = filteredCourts.slice(0, visibleCount);

  const applyFilter = () => {
    setActiveRegion(pendingRegion);
    setActivePrice(pendingPrice);
    setVisibleCount(2);
    setFilterOpen(false);
  };

  const clearFilter = () => {
    setActiveRegion('semua');
    setActivePrice('semua');
    setPendingRegion('semua');
    setPendingPrice('semua');
    setVisibleCount(2);
  };

  const hasActiveFilter = activeRegion !== 'semua' || activePrice !== 'semua';
  const activeRegionLabel = REGIONS.find(r => r.value === activeRegion)?.label || 'Semua Wilayah';

  const pageTitle = activeRegion === 'semua'
    ? 'Lapangan Tersedia di Jakarta & Sekitarnya'
    : `Lapangan di ${activeRegion}`;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="flex flex-col gap-3 px-6 py-4 mx-auto max-w-7xl sm:flex-row">
          <div className="relative w-full">
            <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Cari lokasi atau nama lapangan..."
              className="w-full pl-12 pr-4 py-3 text-sm border rounded-xl bg-gray-50 focus:ring-2 focus:ring-[#006c49] outline-none"
            />
          </div>

          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setFilterOpen(prev => !prev)}
              className={`flex items-center justify-center gap-2 px-6 py-3 font-semibold transition border rounded-xl hover:bg-gray-50 whitespace-nowrap ${hasActiveFilter ? 'border-[#006c49] text-[#006c49]' : ''}`}
            >
              <Filter size={18} className="text-[#006c49]" />
              Filter
              {hasActiveFilter && (
                <span className="flex items-center gap-1 bg-[#006c49] text-white text-xs px-2 py-0.5 rounded-full">
                  {activeRegionLabel !== 'Semua Wilayah' ? activeRegion : activePrice}
                  <X size={10} className="cursor-pointer" onClick={(e) => { e.stopPropagation(); clearFilter(); }} />
                </span>
              )}
            </button>

            {filterOpen && (
              <div className="absolute right-0 z-50 p-4 mt-2 bg-white border border-gray-200 shadow-lg top-full w-72 rounded-2xl">
                <p className="mb-3 text-xs font-semibold tracking-wide text-gray-400 uppercase">Wilayah</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {REGIONS.map(r => (
                    <button
                      key={r.value}
                      onClick={() => setPendingRegion(r.value)}
                      className={`px-3 py-1.5 rounded-full text-sm border transition ${
                        pendingRegion === r.value
                          ? 'bg-[#006c49] text-white border-[#006c49]'
                          : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-[#006c49] hover:text-[#006c49]'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>

                <p className="mb-3 text-xs font-semibold tracking-wide text-gray-400 uppercase">Harga per Jam</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {PRICE_RANGES.map(p => (
                    <button
                      key={p.value}
                      onClick={() => setPendingPrice(p.value)}
                      className={`px-3 py-1.5 rounded-full text-sm border transition ${
                        pendingPrice === p.value
                          ? 'bg-[#006c49] text-white border-[#006c49]'
                          : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-[#006c49] hover:text-[#006c49]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button onClick={clearFilter} className="flex-1 py-2 text-sm font-semibold text-gray-600 transition border border-gray-200 rounded-xl hover:bg-gray-50">
                    Reset
                  </button>
                  <button onClick={applyFilter} className="flex-1 py-2 text-sm font-semibold text-white bg-[#006c49] rounded-xl hover:bg-[#005a3d] transition">
                    Terapkan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 gap-8 px-6 py-8 mx-auto max-w-7xl lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900">{pageTitle}</h2>
            {hasActiveFilter && (
              <button onClick={clearFilter} className="flex items-center gap-1 text-xs text-[#006c49] bg-green-50 border border-green-200 px-2 py-1 rounded-full hover:bg-green-100 transition">
                <X size={10} /> Reset filter
              </button>
            )}
          </div>
          <p className="text-sm text-gray-500">{filteredCourts.length} Lapangan ditemukan</p>

          {filteredCourts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-white border border-gray-100 rounded-2xl">
              <MapPin size={40} className="mb-3 text-gray-300" />
              <p className="font-medium text-gray-500">Tidak ada lapangan di area ini</p>
              <p className="mt-1 text-sm text-gray-400">Coba pilih wilayah lain atau reset filter</p>
              <button onClick={clearFilter} className="mt-4 px-5 py-2 text-sm font-semibold text-[#006c49] border border-[#006c49] rounded-xl hover:bg-green-50 transition">
                Reset Filter
              </button>
            </div>
          ) : (
            <>
              {displayedCourts.map((c) => (
                <div
                  key={c.id}
                  className="flex gap-4 p-4 transition-all bg-white border border-gray-100 shadow-sm cursor-pointer rounded-2xl hover:shadow-md hover:border-gray-200"
                  onClick={() => navigate(`/detail/${c.id}`)}
                >
                  <div className="w-40 h-32 bg-gray-200 rounded-xl shrink-0" />
                  <div className="flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="text-lg font-bold">{c.name}</h4>
                        <span className="flex items-center gap-1 bg-yellow-50 text-yellow-600 px-2 py-0.5 rounded text-xs font-bold">
                          <Star size={12} fill="currentColor" /> {c.rating}
                        </span>
                      </div>
                      <div className="flex items-center mt-1 text-sm text-gray-500">
                        <MapPin size={14} className="mr-1" /> {c.loc}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <p className="font-bold text-[#006c49]">Mulai dari Rp {c.priceStr}<span className="font-normal text-gray-400">/jam</span></p>
                      <button
                        className="bg-[#006c49] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#005a3d] transition"
                        onClick={(e) => { e.stopPropagation(); navigate(`/detail/${c.id}`); }}
                      >
                        Lihat Detail
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {visibleCount < filteredCourts.length && (
                <div className="flex justify-center pt-4">
                  <button
                    onClick={() => setVisibleCount(v => v + 2)}
                    className="flex items-center gap-2 px-6 py-3 font-semibold text-gray-700 transition bg-white border border-gray-200 rounded-xl hover:bg-gray-50"
                  >
                    Tampilkan Lebih Banyak <ChevronDown size={18} />
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        <aside className="hidden lg:block lg:col-span-5">
          <div className="sticky top-24 h-[600px] rounded-3xl overflow-hidden shadow-inner border-4 border-white">
            <MapContainer center={[-6.2226, 106.8096]} zoom={12} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <MapUpdater courts={filteredCourts} />
              {filteredCourts.map((c) => (
                <Marker key={c.id} position={[c.lat, c.lng]}>
                  <Popup>
                    <div className="font-bold">{c.name}</div>
                    <div className="text-sm text-[#006c49] font-semibold">Rp {c.priceStr}/jam</div>
                    <div className="text-xs text-gray-500">{c.loc}</div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </aside>
      </main>

      <footer className="py-8 mt-12 bg-white border-t border-gray-100">
        <div className="grid items-center grid-cols-1 gap-8 px-6 mx-auto max-w-7xl md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-[#006c49] mb-2">PadelPro</h2>
            <p className="text-sm text-gray-500">Sistem booking lapangan padel premium terpercaya di Indonesia.</p>
            <p className="mt-4 text-xs text-gray-400">© 2026 PadelPro Booking System. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-start gap-6 text-sm text-gray-600 md:justify-end">
            <a href="#" className="hover:text-[#006c49]">Tentang Kami</a>
            <a href="#" className="hover:text-[#006c49]">Kebijakan Privasi</a>
            <a href="#" className="hover:text-[#006c49]">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-[#006c49]">Bantuan</a>
            <a href="#" className="hover:text-[#006c49]">Karir</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SearchPage;