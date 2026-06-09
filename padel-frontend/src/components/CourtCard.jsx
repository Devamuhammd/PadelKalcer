const CourtCard = ({ name, location, price, rating, image }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all">
    <img src={image} alt={name} className="w-full h-48 object-cover" />
    <div className="p-6">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-lg">{name}</h3>
        <span className="text-sm font-bold bg-yellow-50 text-yellow-600 px-2 py-1 rounded">★ {rating}</span>
      </div>
      <p className="text-gray-500 text-sm mb-4">{location}</p>
      <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
        <div>
          <span className="text-xs text-gray-400 block">Harga / Jam</span>
          <span className="font-bold text-[#006c49]">Rp {price}</span>
        </div>
        <button className="bg-[#006c49] text-white px-4 py-2 rounded-lg text-sm font-bold">Booking</button>
      </div>
    </div>
  </div>
);

export default CourtCard;