const CourtCard = ({ name, location, price, rating, image, id, buttonText = "Booking Sekarang", onClick }) => {
  
  // Fungsi default jika tidak ada onClick kustom yang dikirim dari luar
  const handleDefaultClick = () => {
    if (onClick) {
      onClick(); // Menjalankan fungsi kustom jika ada
    } else {
      // Diubah ke /booking/ agar langsung mengarah ke bookingpage bawaan Anda
      window.location.href = `/booking/${id || ''}`; 
    }
  };

  return (
    <div className="overflow-hidden bg-white border border-gray-100 shadow-lg rounded-2xl">
      <img src={image} alt={name} className="object-cover w-full h-48" />
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-950">{name}</h3>
          <span className="text-sm bg-amber-50 text-amber-600 px-2 py-0.5 rounded-lg font-semibold">
            ⭐ {rating}
          </span>
        </div>
        <p className="mb-4 text-sm text-gray-500">{location}</p>
        <div className="flex items-center justify-between pt-3 border-t border-gray-50">
          <div>
            <span className="block text-xs text-gray-400">Harga / Jam</span>
            <span className="font-bold text-[#006c49]">Rp {price}</span>
          </div>
          
          <button 
            onClick={handleDefaultClick}
            className="px-4 py-2 text-sm font-bold text-white transition bg-blue-600 rounded-lg cursor-pointer hover:bg-blue-700"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourtCard;