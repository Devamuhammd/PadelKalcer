import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import { Star, Tag, Users, Clock, MapPin, CheckCircle } from 'lucide-react'; 
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix ikon marker
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const court = {
    id: id,
    name: "GO Padel BSD",
    lat: -6.2226, lng: 106.8096,
    rating: "4.8",
    price: "150k",
    capacity: "5 Lapangan",
    operasional: "Setiap Hari (07:00 - 23:00)",
    loc: "JALAN DESA Jl. Jatake-Babakan No.RAYA 78, Kabupaten Tangerang, Banten 15850",
    fasilitas: ["5 Lapangan Indoor", "Penyewaan Raket & Bola", "Parkir Luas", "Toilet Bersih"]
  };

  // Fungsi navigasi langsung ke halaman booking
  const handleBooking = () => {
    navigate(`/booking/${id}`);
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-slate-50 md:px-12">
      <div className="max-w-6xl mx-auto">
        <Link to="/searchpage" className="block mb-6 font-bold text-gray-900 hover:underline">
          ← Kembali ke Jelajah
        </Link>

        {/* Hero Section */}
        <div className="flex items-center justify-center w-full h-64 mb-6 text-2xl font-bold text-gray-700 bg-slate-200 rounded-3xl">
           [Image Placeholder: {court.name}]
        </div>

        <h1 className="mb-6 text-3xl font-extrabold text-gray-900">{court.name}</h1>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-6 md:col-span-2">
            <div className="grid grid-cols-3 gap-4">
              {[ {icon: Star, label: "Rating", val: court.rating}, {icon: Tag, label: "Harga", val: "Rp "+court.price}, {icon: Users, label: "Kapasitas", val: court.capacity} ].map((item, i) => (
                <div key={i} className="p-4 text-center bg-white border border-gray-100 shadow-sm rounded-2xl">
                    <item.icon className="mx-auto mb-2 text-green-700" size={24} />
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <p className="font-bold">{item.val}</p>
                </div>
              ))}
            </div>

            <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
              <h3 className="flex items-center gap-2 mb-3 font-bold text-gray-900"><Clock size={20} /> Jam Operasional</h3>
              <p className="text-gray-600">{court.operasional}</p>
            </div>

            <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
              <h3 className="flex items-center gap-2 mb-3 font-bold text-gray-900"><MapPin size={20} /> Lokasi</h3>
              <p className="text-gray-600">{court.loc}</p>
            </div>

            <div className="p-6 bg-white border border-gray-100 shadow-sm rounded-2xl">
              <h3 className="mb-4 font-bold text-gray-900">Fasilitas</h3>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {court.fasilitas.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 border bg-slate-50 rounded-xl">
                    <CheckCircle className="text-green-600" size={20} />
                    <span className="text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Booking Card (Disederhanakan) */}
          <div className="space-y-6">
            <div className="sticky p-6 bg-white border border-gray-100 shadow-lg rounded-2xl top-4">
              <h3 className="mb-4 text-lg font-bold">Pesan Lapangan</h3>
              
              <button 
                onClick={handleBooking}
                className="w-full py-3 font-bold text-white transition bg-[#006c49] rounded-xl hover:bg-[#005a3d]"
              >
                Booking Sekarang
              </button>
            </div>

            {/* Peta */}
            <div className="p-4 bg-white border border-gray-100 shadow-sm rounded-2xl">
              <div className="w-full h-48 mb-3 overflow-hidden rounded-xl">
                <MapContainer center={[court.lat, court.lng]} zoom={15} style={{ height: '100%', width: '100%' }}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker position={[court.lat, court.lng]} />
                </MapContainer>
              </div>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${court.lat},${court.lng}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-center py-3 bg-[#84cc16] text-white rounded-xl font-bold hover:bg-[#65a30d] transition"
              >
                PETUNJUK ARAH (RUTE PETA)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;