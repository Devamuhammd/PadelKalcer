import { useState } from 'react';

// ─── PDF Generator ─────────────────────────────────────────────────────────────
const generatePDF = (bookings) => {
  const fmt = (n) => 'Rp ' + Number(n).toLocaleString('id-ID');
  const fmtDate = (d) => new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const totalOmzet = bookings.filter(b => b.status === 'confirmed').reduce((s, b) => s + b.total, 0);

  const rows = bookings.map(b => `
    <tr style="border-bottom:1px solid #e5e7eb">
      <td style="padding:8px 12px">#PK-${String(b.id).padStart(4,'0')}</td>
      <td style="padding:8px 12px">${b.user}</td>
      <td style="padding:8px 12px">${b.court}</td>
      <td style="padding:8px 12px">${fmtDate(b.date)}</td>
      <td style="padding:8px 12px">${b.start} - ${b.end}</td>
      <td style="padding:8px 12px">${fmt(b.total)}</td>
      <td style="padding:8px 12px">
        <span style="padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;
          background:${b.status==='confirmed'?'#dcfce7':'#fef3c7'};
          color:${b.status==='confirmed'?'#166534':'#92400e'}">
          ${b.status === 'confirmed' ? 'Terkonfirmasi' : 'Pending'}
        </span>
      </td>
    </tr>`).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
  <title>Laporan Booking - PadelKalcer</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:Arial,sans-serif;color:#111;background:#fff;padding:40px}
    .header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:32px;border-bottom:3px solid #006c49;padding-bottom:20px}
    .brand{font-size:24px;font-weight:800;color:#006c49}
    .meta{text-align:right;font-size:13px;color:#6b7280}
    .title{font-size:18px;font-weight:700;margin-bottom:4px;color:#111}
    .summary{display:flex;gap:16px;margin-bottom:28px}
    .stat{flex:1;padding:16px;border:1px solid #e5e7eb;border-radius:10px}
    .stat-label{font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px}
    .stat-value{font-size:20px;font-weight:800;color:#006c49}
    table{width:100%;border-collapse:collapse;font-size:13px}
    thead{background:#006c49;color:white}
    thead th{padding:10px 12px;text-align:left;font-weight:600}
    tbody tr:nth-child(even){background:#f9fafb}
    .footer{margin-top:32px;padding-top:16px;border-top:1px solid #e5e7eb;font-size:12px;color:#9ca3af;text-align:center}
  </style></head><body>
  <div class="header">
    <div>
      <div class="brand">PADELKALCER</div>
      <div style="font-size:13px;color:#6b7280;margin-top:4px">Selamat datang di dashboard admin website PadelKalcer</div>
    </div>
    <div class="meta">
      <div class="title">Laporan Data Booking</div>
      <div>Dicetak: ${new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}</div>
      <div>Oleh: Admin Utama</div>
    </div>
  </div>
  <div class="summary">
    <div class="stat"><div class="stat-label">Total Booking</div><div class="stat-value">${bookings.length} Transaksi</div></div>
    <div class="stat"><div class="stat-label">Terkonfirmasi</div><div class="stat-value">${bookings.filter(b=>b.status==='confirmed').length} Transaksi</div></div>
    <div class="stat"><div class="stat-label">Total Omzet</div><div class="stat-value">${fmt(totalOmzet)}</div></div>
  </div>
  <table>
    <thead><tr>
      <th>Booking ID</th><th>User</th><th>Lapangan</th><th>Tanggal</th><th>Waktu</th><th>Total</th><th>Status</th>
    </tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="footer">© 2026 PadelKalcer · Laporan ini digenerate otomatis oleh sistem</div>
  </body></html>`;

  const win = window.open('', '_blank');
  win.document.write(html);
  win.document.close();
  win.print();
};

// ─── Main Component ────────────────────────────────────────────────────────────
const AdminDashboard = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isGisModalOpen, setIsGisModalOpen] = useState(false);
  const [gisFormData, setGisFormData] = useState({ nama:'', alamat:'', lat:'', lng:'', harga:'', lapangan:'', jam:'' });
  const [facilityInput, setFacilityInput] = useState('');
  const [facilitiesList, setFacilitiesList] = useState([]);

  const [bookings, setBookings] = useState([
    { id:7,  user:'Deva Ramadhan', court:'Lapangan Padel A', date:'2026-06-30', start:'19:00', end:'21:00', total:305000, status:'pending' },
    { id:8,  user:'Deva Ramadhan', court:'Lapangan Padel A', date:'2026-06-11', start:'09:00', end:'10:00', total:155000, status:'confirmed' },
    { id:9,  user:'Deva Ramadhan', court:'Lapangan Padel A', date:'2026-06-12', start:'19:00', end:'20:00', total:155000, status:'confirmed' },
    { id:10, user:'Deva Ramadhan', court:'Lapangan Padel A', date:'2026-06-22', start:'20:00', end:'21:00', total:155000, status:'pending' },
    { id:11, user:'Deva Ramadhan', court:'Lapangan Padel A', date:'2026-06-24', start:'21:00', end:'22:00', total:155000, status:'confirmed' },
  ]);

  const [courts, setCourts] = useState([
    { id:1, nama:'Lapangan Padel A', alamat:'Bintaro, Tangerang Selatan', lat:-6.302140, lng:106.652140, harga:150000, status:'Terpetakan' },
  ]);

  const [accountForm, setAccountForm] = useState({ currentPassword:'', newPassword:'', confirmPassword:'' });
  const [accountMsg, setAccountMsg] = useState(null);

  // Facilities State
  const [facilities, setFacilities] = useState([
    { id:1, courtId:1, courtName:'Lapangan Padel A', name:'Toilet',      icon:'wc',            status:'Tersedia' },
    { id:2, courtId:1, courtName:'Lapangan Padel A', name:'Parkir',      icon:'local_parking', status:'Tersedia' },
    { id:3, courtId:1, courtName:'Lapangan Padel A', name:'Musholla',    icon:'mosque',        status:'Tersedia' },
    { id:4, courtId:1, courtName:'Lapangan Padel A', name:'Kantin',      icon:'restaurant',    status:'Tidak Tersedia' },
  ]);
  const [showFacilityModal, setShowFacilityModal] = useState(false);
  const [facilityForm, setFacilityForm] = useState({ courtId:'1', name:'', icon:'star', status:'Tersedia' });

  const facilityIcons = [
    { value:'wc',            label:'Toilet' },
    { value:'local_parking', label:'Parkir' },
    { value:'mosque',        label:'Musholla' },
    { value:'restaurant',    label:'Kantin' },
    { value:'shower',        label:'Shower' },
    { value:'sports_tennis', label:'Raket Rental' },
    { value:'wifi',          label:'WiFi' },
    { value:'medical_services', label:'P3K' },
    { value:'chair',         label:'Loker' },
    { value:'store',         label:'Toko' },
  ];

  const handleAddFacility = (e) => {
    e.preventDefault();
    const court = courts.find(c => c.id === parseInt(facilityForm.courtId));
    const newF = {
      id: facilities.length + 1,
      courtId: parseInt(facilityForm.courtId),
      courtName: court ? court.nama : '-',
      name: facilityForm.name,
      icon: facilityForm.icon,
      status: facilityForm.status,
    };
    setFacilities([...facilities, newF]);
    setShowFacilityModal(false);
    setFacilityForm({ courtId:'1', name:'', icon:'star', status:'Tersedia' });
  };

  const toggleFacilityStatus = (id) => {
    setFacilities(prev => prev.map(f =>
      f.id === id ? { ...f, status: f.status === 'Tersedia' ? 'Tidak Tersedia' : 'Tersedia' } : f
    ));
  };

  const deleteFacility = (id) => {
    if (window.confirm('Hapus fasilitas ini?')) setFacilities(prev => prev.filter(f => f.id !== id));
  };

  // Schedules State
  const DAYS = ['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];
  const SLOTS = ['06:00','07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00','22:00'];

  const initSlots = () => {
    const obj = {};
    DAYS.forEach(d => { obj[d] = {}; SLOTS.forEach(s => { obj[d][s] = 'open'; }); });
    // weekend evening sold out simulation
    ['Sabtu','Minggu'].forEach(d => ['19:00','20:00','21:00'].forEach(s => { obj[d][s] = 'booked'; }));
    obj['Senin']['06:00'] = 'blocked';
    obj['Selasa']['06:00'] = 'blocked';
    return obj;
  };
  const [scheduleCourtId, setScheduleCourtId] = useState(1);
  const [slotData, setSlotData] = useState(initSlots());
  const [selectedSlots, setSelectedSlots] = useState([]);

  const toggleSlotSelect = (day, slot) => {
    if (slotData[day][slot] === 'booked') return;
    const key = `${day}|${slot}`;
    setSelectedSlots(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  const applyBulkAction = (action) => {
    if (!selectedSlots.length) return;
    setSlotData(prev => {
      const next = { ...prev };
      selectedSlots.forEach(key => {
        const [day, slot] = key.split('|');
        if (next[day][slot] !== 'booked') next[day] = { ...next[day], [slot]: action };
      });
      return next;
    });
    setSelectedSlots([]);
  };

  const slotColor = (status) => {
    if (status === 'open')    return 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 cursor-pointer';
    if (status === 'blocked') return 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100 cursor-pointer';
    if (status === 'booked')  return 'bg-red-50 border-red-200 text-red-400 cursor-not-allowed';
    return '';
  };

  const fmt = (n) => 'Rp ' + Number(n).toLocaleString('id-ID');
  const fmtDate = (d) => new Date(d).toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric' });
  const totalOmzet = bookings.filter(b => b.status === 'confirmed').reduce((s, b) => s + b.total, 0);

  const handleLogout = () => {
    localStorage.removeItem('token');
    sessionStorage.clear();
    window.location.href = '/login';
  };

  const handleInputChange = (e) => setGisFormData({ ...gisFormData, [e.target.name]: e.target.value });

  const addFacilityTag = () => {
    const trimmed = facilityInput.trim();
    if (trimmed && !facilitiesList.includes(trimmed)) {
      setFacilitiesList([...facilitiesList, trimmed]);
      setFacilityInput('');
    }
  };

  const removeFacilityTag = (i) => setFacilitiesList(facilitiesList.filter((_, idx) => idx !== i));

  const handleGisFormSubmit = (e) => {
    e.preventDefault();
    const newCourt = {
      id: courts.length + 1,
      nama: gisFormData.nama,
      alamat: gisFormData.alamat,
      lat: parseFloat(gisFormData.lat),
      lng: parseFloat(gisFormData.lng),
      harga: parseInt(gisFormData.harga),
      status: 'Terpetakan',
    };
    setCourts([...courts, newCourt]);
    alert('Sukses menyimpan data lapangan!');
    setIsGisModalOpen(false);
    setGisFormData({ nama:'', alamat:'', lat:'', lng:'', harga:'', lapangan:'', jam:'' });
    setFacilitiesList([]);
  };

  const handleAccountSubmit = (e) => {
    e.preventDefault();
    if (accountForm.newPassword !== accountForm.confirmPassword) {
      setAccountMsg({ type:'error', text:'Password baru dan konfirmasi tidak cocok!' });
      return;
    }
    if (accountForm.newPassword.length < 8) {
      setAccountMsg({ type:'error', text:'Password baru minimal 8 karakter!' });
      return;
    }
    setAccountMsg({ type:'success', text:'Password berhasil diubah!' });
    setAccountForm({ currentPassword:'', newPassword:'', confirmPassword:'' });
    setTimeout(() => setAccountMsg(null), 3000);
  };

  const navItems = [
    { key:'dashboard',  label:'Dashboard',        icon:'dashboard' },
    { key:'courts',     label:'Kelola Lapangan',  icon:'sports_tennis' },
    { key:'facilities', label:'Kelola Fasilitas', icon:'room_service' },
    { key:'schedules',  label:'Kelola Jadwal',    icon:'pending_actions' },
    { key:'bookings',   label:'Kelola Booking',   icon:'book_online' },
    { key:'report',     label:'Laporan PDF',      icon:'picture_as_pdf' },
    { key:'account',    label:'Pengaturan Akun',  icon:'manage_accounts' },
  ];

  return (
    <div className="bg-[#F8FAFC] font-inter text-[#111827] antialiased min-h-screen flex">

      {/* ── SIDEBAR ── */}
      {/*
        PERBAIKAN: Ganti min-h-screen → h-screen (tinggi pas layar).
        Sidebar dibagi 3 zona:
          1. Header (flex-shrink-0) → tidak pernah terpotong
          2. Nav    (flex-1 + overflow-y-auto + min-h-0) → bisa scroll jika menu banyak
          3. Footer (flex-shrink-0) → tombol logout SELALU terlihat di bawah
      */}
      <aside className="w-[280px] bg-[#0A1629] text-white h-screen flex flex-col fixed left-0 top-0 shadow-xl z-40">

        {/* ZONA 1 — Header: tidak boleh menyusut */}
        <div className="flex-shrink-0 p-8">
          <h1 className="text-2xl font-black text-[#74EFC3] tracking-wider">PADELKALCER</h1>
          <div className="flex items-center gap-3 p-3 mt-6 border bg-white/5 rounded-xl border-white/10">
            <div className="w-10 h-10 bg-[#006C49] text-white font-bold rounded-lg flex items-center justify-center flex-shrink-0">A</div>
            <div>
              <p className="text-sm font-bold text-gray-200">Admin Utama</p>
              <p className="text-[11px] text-gray-400">Sistem Web-GIS</p>
            </div>
          </div>
        </div>

        {/* ZONA 2 — Nav: isi sisa ruang, scroll jika overflow */}
        <nav className="flex-1 min-h-0 px-4 space-y-1 overflow-y-auto scrollbar-hide">
          {navItems.map(item => (
            <button
              key={item.key}
              onClick={() => setActivePage(item.key)}
              className={`w-full flex items-center gap-3.5 px-5 py-3 rounded-xl text-sm font-semibold transition-all text-left
                ${activePage === item.key
                  ? 'bg-[#006C49] text-white'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
            >
              <span className="text-lg material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* ZONA 3 — Footer: tidak boleh menyusut, logout selalu kelihatan */}
        <div className="flex-shrink-0 p-4 border-t border-white/10">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full text-left text-gray-400 flex items-center gap-3.5 px-5 py-3 hover:bg-red-500/10 hover:text-red-400 transition-all rounded-xl text-sm font-medium"
          >
            <span className="text-lg material-symbols-outlined">logout</span>
            <span>Keluar Sistem</span>
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 ml-[280px] p-10">

        {/* ════════════════════ DASHBOARD ════════════════════ */}
        {activePage === 'dashboard' && (
          <>
            <header className="flex flex-col gap-4 pb-5 mb-10 border-b border-gray-100 md:flex-row md:justify-between md:items-center">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-gray-900">Dashboard Ringkasan</h2>
                <p className="mt-1 text-xs text-gray-500">Selamat datang di dashboard admin website PadelKalcer</p>
              </div>
              <button
                onClick={() => setIsGisModalOpen(true)}
                className="bg-[#006C49] text-white font-bold text-xs px-5 py-3.5 rounded-xl flex items-center gap-2 hover:bg-[#005236] transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                <span className="text-sm material-symbols-outlined">add_location</span>
                Tambah Lapangan (SIG)
              </button>
            </header>

            <div className="grid grid-cols-1 gap-6 mb-10 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label:'Total Titik Spasial', value:`${courts.length} Lokasi`,       badge:'Aktif',  badgeCls:'bg-emerald-100 text-[#006C49]', iconCls:'bg-emerald-50 text-[#006C49]', icon:'map' },
                { label:'Total Booking',        value:`${bookings.length} Transaksi`, badge:'Semua',  badgeCls:'bg-blue-100 text-blue-600',     iconCls:'bg-blue-50 text-blue-600',     icon:'calendar_month' },
                { label:'Total Omzet',          value:fmt(totalOmzet),                badge:'IDR',    badgeCls:'bg-purple-100 text-purple-600', iconCls:'bg-purple-50 text-purple-600', icon:'payments' },
              ].map((s,i) => (
                <div key={i} className="p-6 bg-white border shadow-sm border-gray-200/60 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2.5 rounded-xl ${s.iconCls}`}><span className="material-symbols-outlined">{s.icon}</span></div>
                    <span className={`text-[11px] px-2 py-0.5 rounded-md font-bold ${s.badgeCls}`}>{s.badge}</span>
                  </div>
                  <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">{s.label}</p>
                  <h3 className="mt-1 text-3xl font-black text-gray-900">{s.value}</h3>
                </div>
              ))}
            </div>

            <div className="overflow-hidden bg-white border shadow-sm border-gray-200/60 rounded-2xl">
              <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/50">
                <h4 className="text-sm font-bold text-gray-900">Log Input Lapangan Terakhir</h4>
                <button onClick={() => setActivePage('courts')} className="text-xs font-semibold text-[#006C49]">Lihat Semua →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="font-bold tracking-wider text-gray-400 uppercase border-b border-gray-100 bg-gray-50">
                    <tr>
                      {['Nama Lapangan','Koordinat (Lat, Lng)','Harga','Status'].map(h => (
                        <th key={h} className="p-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="font-medium text-gray-700 divide-y divide-gray-100">
                    {courts.map(c => (
                      <tr key={c.id} className="transition hover:bg-gray-50/40">
                        <td className="p-4 font-bold text-gray-900">{c.nama}</td>
                        <td className="p-4 font-mono text-gray-500">{c.lat}, {c.lng}</td>
                        <td className="p-4">{fmt(c.harga)} / Jam</td>
                        <td className="p-4"><span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-1 rounded-md text-[10px] font-bold">{c.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ════════════════════ KELOLA LAPANGAN ════════════════════ */}
        {activePage === 'courts' && (
          <>
            <header className="flex items-center justify-between pb-5 mb-8 border-b border-gray-100">
              <div>
                <h2 className="text-2xl font-black text-gray-900">Kelola Lapangan</h2>
                <p className="mt-1 text-xs text-gray-500">Data lapangan padel terdaftar di sistem</p>
              </div>
              <button onClick={() => setIsGisModalOpen(true)} className="bg-[#006C49] text-white font-bold text-xs px-5 py-3.5 rounded-xl flex items-center gap-2 hover:bg-[#005236] transition-all">
                <span className="text-sm material-symbols-outlined">add_location</span>
                Tambah Lapangan
              </button>
            </header>
            <div className="overflow-hidden bg-white border shadow-sm border-gray-200/60 rounded-2xl">
              <table className="w-full text-xs text-left">
                <thead className="font-bold tracking-wider text-gray-400 uppercase border-b border-gray-100 bg-gray-50">
                  <tr>{['ID','Nama Lapangan','Alamat','Koordinat','Harga/Jam','Status'].map(h=><th key={h} className="p-4">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {courts.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50/40">
                      <td className="p-4 font-bold text-[#006C49]">{c.id}</td>
                      <td className="p-4 font-bold text-gray-900">{c.nama}</td>
                      <td className="p-4 text-gray-500">{c.alamat}</td>
                      <td className="p-4 font-mono text-gray-500">{c.lat}, {c.lng}</td>
                      <td className="p-4 font-semibold">{fmt(c.harga)}</td>
                      <td className="p-4"><span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-1 rounded-md text-[10px] font-bold">{c.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ════════════════════ KELOLA BOOKING ════════════════════ */}
        {activePage === 'bookings' && (
          <>
            <header className="pb-5 mb-8 border-b border-gray-100">
              <h2 className="text-2xl font-black text-gray-900">Kelola Booking</h2>
              <p className="mt-1 text-xs text-gray-500">Manajemen semua transaksi booking</p>
            </header>
            <div className="overflow-hidden bg-white border shadow-sm border-gray-200/60 rounded-2xl">
              <table className="w-full text-xs text-left">
                <thead className="font-bold tracking-wider text-gray-400 uppercase border-b border-gray-100 bg-gray-50">
                  <tr>{['Booking ID','User','Lapangan','Tanggal','Waktu','Total','Status','Aksi'].map(h=><th key={h} className="p-4">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookings.map(b => (
                    <tr key={b.id} className="hover:bg-gray-50/40">
                      <td className="p-4 font-bold text-[#006C49] font-mono">#PK-{String(b.id).padStart(4,'0')}</td>
                      <td className="p-4 font-medium text-gray-900">{b.user}</td>
                      <td className="p-4 text-gray-600">{b.court}</td>
                      <td className="p-4 text-gray-500">{fmtDate(b.date)}</td>
                      <td className="p-4 text-gray-500">{b.start} - {b.end}</td>
                      <td className="p-4 font-semibold">{fmt(b.total)}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold border
                          ${b.status==='confirmed'
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                            : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                          {b.status === 'confirmed' ? '✓ Terkonfirmasi' : '⏳ Pending'}
                        </span>
                      </td>
                      <td className="p-4">
                        {b.status === 'pending' && (
                          <button
                            onClick={() => setBookings(prev => prev.map(x => x.id===b.id ? {...x, status:'confirmed'} : x))}
                            className="bg-[#006C49] text-white px-3 py-1.5 rounded-lg font-bold text-[11px] hover:bg-[#005236] transition cursor-pointer"
                          >
                            Konfirmasi
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ════════════════════ LAPORAN PDF ════════════════════ */}
        {activePage === 'report' && (
          <>
            <header className="pb-5 mb-8 border-b border-gray-100">
              <h2 className="text-2xl font-black text-gray-900">Laporan PDF</h2>
              <p className="mt-1 text-xs text-gray-500">Generate dan unduh laporan data booking</p>
            </header>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label:'Total Booking',  value:`${bookings.length} Transaksi`,                                              cls:'text-blue-700',   bg:'bg-blue-50' },
                { label:'Terkonfirmasi', value:`${bookings.filter(b=>b.status==='confirmed').length} Transaksi`,             cls:'text-[#006C49]',  bg:'bg-emerald-50' },
                { label:'Total Omzet',   value:fmt(totalOmzet),                                                              cls:'text-purple-700', bg:'bg-purple-50' },
              ].map((s,i) => (
                <div key={i} className={`${s.bg} rounded-2xl p-5 border border-gray-100`}>
                  <p className="mb-1 text-xs font-semibold tracking-wider text-gray-500 uppercase">{s.label}</p>
                  <p className={`text-2xl font-black ${s.cls}`}>{s.value}</p>
                </div>
              ))}
            </div>
            <div className="mb-6 overflow-hidden bg-white border shadow-sm border-gray-200/60 rounded-2xl">
              <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                <p className="text-sm font-bold text-gray-900">Preview Laporan</p>
                <p className="text-xs text-gray-400 mt-0.5">Data yang akan dicetak ke PDF</p>
              </div>
              <table className="w-full text-xs text-left">
                <thead className="font-bold tracking-wider text-gray-400 uppercase border-b border-gray-100 bg-gray-50">
                  <tr>{['Booking ID','User','Lapangan','Tanggal','Waktu','Total','Status'].map(h=><th key={h} className="p-4">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {bookings.map(b => (
                    <tr key={b.id} className="hover:bg-gray-50/40">
                      <td className="p-4 font-bold text-[#006C49] font-mono">#PK-{String(b.id).padStart(4,'0')}</td>
                      <td className="p-4">{b.user}</td>
                      <td className="p-4">{b.court}</td>
                      <td className="p-4 text-gray-500">{fmtDate(b.date)}</td>
                      <td className="p-4 text-gray-500">{b.start} - {b.end}</td>
                      <td className="p-4 font-semibold">{fmt(b.total)}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${b.status==='confirmed'?'bg-emerald-50 text-emerald-600':'bg-amber-50 text-amber-600'}`}>
                          {b.status === 'confirmed' ? 'Terkonfirmasi' : 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              onClick={() => generatePDF(bookings)}
              className="bg-[#006C49] text-white font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 hover:bg-[#005236] transition shadow-md active:scale-95"
            >
              <span className="text-sm material-symbols-outlined">download</span>
              Download Laporan PDF
            </button>
          </>
        )}

        {/* ════════════════════ PENGATURAN AKUN ════════════════════ */}
        {activePage === 'account' && (
          <>
            <header className="pb-5 mb-8 border-b border-gray-100">
              <h2 className="text-2xl font-black text-gray-900">Pengaturan Akun</h2>
              <p className="mt-1 text-xs text-gray-500">Kelola informasi dan keamanan akun admin</p>
            </header>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="overflow-hidden bg-white border shadow-sm border-gray-200/60 rounded-2xl">
                <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                  <p className="text-sm font-bold text-gray-900">Informasi Akun</p>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#006C49] text-white text-2xl font-black flex items-center justify-center shadow">A</div>
                    <div>
                      <p className="font-black text-gray-900">Admin Utama</p>
                      <p className="text-xs text-gray-500 mt-0.5">Sistem Web-GIS · Super Admin</p>
                    </div>
                  </div>
                  <div className="pt-2 space-y-3">
                    {[
                      { label:'Username',  value:'admin_padelkalcer' },
                      { label:'Role',      value:'Super Admin' },
                      { label:'Bergabung', value:'1 Januari 2026' },
                    ].map((row,i) => (
                      <div key={i} className="flex items-center justify-between py-2 text-xs border-b border-gray-100">
                        <span className="font-semibold text-gray-500">{row.label}</span>
                        <span className="font-bold text-gray-900">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="overflow-hidden bg-white border shadow-sm border-gray-200/60 rounded-2xl">
                <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                  <p className="text-sm font-bold text-gray-900">Ubah Password</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">Minimal 8 karakter</p>
                </div>
                <form onSubmit={handleAccountSubmit} className="p-6 space-y-4 text-xs">
                  {accountMsg && (
                    <div className={`px-4 py-3 rounded-xl font-semibold text-xs flex items-center gap-2
                      ${accountMsg.type === 'success'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        : 'bg-red-50 text-red-600 border border-red-100'}`}>
                      <span className="text-sm material-symbols-outlined">
                        {accountMsg.type === 'success' ? 'check_circle' : 'error'}
                      </span>
                      {accountMsg.text}
                    </div>
                  )}
                  {[
                    { label:'Password Saat Ini',       name:'currentPassword', placeholder:'Masukkan password lama' },
                    { label:'Password Baru',            name:'newPassword',     placeholder:'Minimal 8 karakter' },
                    { label:'Konfirmasi Password Baru', name:'confirmPassword', placeholder:'Ulangi password baru' },
                  ].map(field => (
                    <div key={field.name}>
                      <label className="block mb-1.5 font-bold text-gray-700">{field.label}</label>
                      <input
                        type="password"
                        name={field.name}
                        value={accountForm[field.name]}
                        onChange={e => setAccountForm({...accountForm, [e.target.name]: e.target.value})}
                        placeholder={field.placeholder}
                        required
                        className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49]/20 transition"
                      />
                    </div>
                  ))}
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#006C49] hover:bg-[#005236] text-white font-bold rounded-xl transition shadow-md active:scale-95 mt-2"
                  >
                    Simpan Password Baru
                  </button>
                </form>
              </div>
            </div>
          </>
        )}

        {/* ════════════════════ KELOLA FASILITAS ════════════════════ */}
        {activePage === 'facilities' && (
          <>
            <header className="flex items-center justify-between pb-5 mb-8 border-b border-gray-100">
              <div>
                <h2 className="text-2xl font-black text-gray-900">Kelola Fasilitas</h2>
                <p className="mt-1 text-xs text-gray-500">Fasilitas yang tersedia di setiap lapangan</p>
              </div>
              <button onClick={() => setShowFacilityModal(true)}
                className="bg-[#006C49] text-white font-bold text-xs px-5 py-3.5 rounded-xl flex items-center gap-2 hover:bg-[#005236] transition-all">
                <span className="text-sm material-symbols-outlined">add_circle</span>
                Tambah Fasilitas
              </button>
            </header>

            {/* Summary per lapangan */}
            <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2 lg:grid-cols-3">
              {courts.map(c => {
                const fs = facilities.filter(f => f.courtId === c.id);
                const aktif = fs.filter(f => f.status === 'Tersedia').length;
                return (
                  <div key={c.id} className="p-5 bg-white border shadow-sm border-gray-200/60 rounded-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-xl bg-emerald-50 text-[#006C49]">
                        <span className="material-symbols-outlined">sports_tennis</span>
                      </div>
                      <div>
                        <p className="text-sm font-black text-gray-900">{c.nama}</p>
                        <p className="text-[11px] text-gray-400">{c.alamat}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {fs.length === 0 && <p className="text-xs text-gray-400">Belum ada fasilitas</p>}
                      {fs.map(f => (
                        <span key={f.id} className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold border
                          ${f.status === 'Tersedia' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-gray-100 text-gray-400 border-gray-200 line-through'}`}>
                          <span className="material-symbols-outlined" style={{fontSize:'13px'}}>{f.icon}</span>
                          {f.name}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-[11px] text-gray-400">{aktif} dari {fs.length} fasilitas tersedia</p>
                  </div>
                );
              })}
            </div>

            {/* Tabel fasilitas */}
            <div className="overflow-hidden bg-white border shadow-sm border-gray-200/60 rounded-2xl">
              <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                <p className="text-sm font-bold text-gray-900">Daftar Semua Fasilitas</p>
              </div>
              <table className="w-full text-xs text-left">
                <thead className="font-bold tracking-wider text-gray-400 uppercase border-b border-gray-100 bg-gray-50">
                  <tr>{['ID','Fasilitas','Lapangan','Status','Aksi'].map(h=><th key={h} className="p-4">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {facilities.map(f => (
                    <tr key={f.id} className="hover:bg-gray-50/40">
                      <td className="p-4 font-bold text-[#006C49]">{f.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-lg bg-emerald-50 text-[#006C49]">
                            <span className="material-symbols-outlined" style={{fontSize:'16px'}}>{f.icon}</span>
                          </div>
                          <span className="font-bold text-gray-900">{f.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-500">{f.courtName}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold border
                          ${f.status === 'Tersedia'
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                            : 'bg-gray-100 text-gray-400 border-gray-200'}`}>
                          {f.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => toggleFacilityStatus(f.id)}
                            className="text-[11px] font-bold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition cursor-pointer">
                            {f.status === 'Tersedia' ? 'Nonaktifkan' : 'Aktifkan'}
                          </button>
                          <button onClick={() => deleteFacility(f.id)}
                            className="text-[11px] font-bold px-3 py-1.5 rounded-lg border border-red-100 text-red-500 hover:bg-red-50 transition cursor-pointer">
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Modal Tambah Fasilitas */}
            {showFacilityModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <div className="w-full max-w-md overflow-hidden bg-white border border-gray-100 shadow-2xl rounded-2xl">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
                    <div>
                      <h3 className="text-base font-black text-gray-900">Tambah Fasilitas</h3>
                      <p className="text-[11px] text-gray-500">Tambahkan fasilitas ke lapangan</p>
                    </div>
                    <button onClick={() => setShowFacilityModal(false)} className="text-gray-400 cursor-pointer hover:text-gray-600">
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  </div>
                  <form onSubmit={handleAddFacility} className="p-6 space-y-4 text-xs">
                    <div>
                      <label className="block mb-1.5 font-bold text-gray-700">Lapangan</label>
                      <select value={facilityForm.courtId} onChange={e => setFacilityForm({...facilityForm, courtId: e.target.value})}
                        className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]">
                        {courts.map(c => <option key={c.id} value={c.id}>{c.nama}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block mb-1.5 font-bold text-gray-700">Nama Fasilitas</label>
                      <input type="text" value={facilityForm.name} onChange={e => setFacilityForm({...facilityForm, name: e.target.value})}
                        placeholder="Contoh: Loker, Shower..." required
                        className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]" />
                    </div>
                    <div>
                      <label className="block mb-1.5 font-bold text-gray-700">Ikon</label>
                      <select value={facilityForm.icon} onChange={e => setFacilityForm({...facilityForm, icon: e.target.value})}
                        className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]">
                        {facilityIcons.map(i => <option key={i.value} value={i.value}>{i.label}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block mb-1.5 font-bold text-gray-700">Status</label>
                      <select value={facilityForm.status} onChange={e => setFacilityForm({...facilityForm, status: e.target.value})}
                        className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]">
                        <option>Tersedia</option>
                        <option>Tidak Tersedia</option>
                      </select>
                    </div>
                    <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
                      <button type="button" onClick={() => setShowFacilityModal(false)}
                        className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-500 font-bold hover:bg-gray-50 transition cursor-pointer">Batal</button>
                      <button type="submit"
                        className="px-6 py-2.5 rounded-xl bg-[#006C49] hover:bg-[#005236] text-white font-bold transition shadow-md cursor-pointer">Simpan</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </>
        )}

        {/* ════════════════════ KELOLA JADWAL ════════════════════ */}
        {activePage === 'schedules' && (
          <>
            <header className="flex flex-col gap-4 pb-5 mb-8 border-b border-gray-100 md:flex-row md:justify-between md:items-center">
              <div>
                <h2 className="text-2xl font-black text-gray-900">Kelola Jadwal</h2>
                <p className="mt-1 text-xs text-gray-500">Atur ketersediaan slot waktu per lapangan</p>
              </div>
              {/* Pilih lapangan */}
              <select value={scheduleCourtId} onChange={e => setScheduleCourtId(parseInt(e.target.value))}
                className="text-xs font-bold border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#006c49] bg-white">
                {courts.map(c => <option key={c.id} value={c.id}>{c.nama}</option>)}
              </select>
            </header>

            {/* Legend + Bulk Action */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-4 text-xs font-semibold">
                <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded bg-emerald-200"></span>Tersedia</span>
                <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded bg-amber-200"></span>Diblokir</span>
                <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 bg-red-200 rounded"></span>Terpesan</span>
              </div>
              {selectedSlots.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-gray-500">{selectedSlots.length} slot dipilih</span>
                  <button onClick={() => applyBulkAction('open')}
                    className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition cursor-pointer">
                    Buka Semua
                  </button>
                  <button onClick={() => applyBulkAction('blocked')}
                    className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition cursor-pointer">
                    Blokir Semua
                  </button>
                  <button onClick={() => setSelectedSlots([])}
                    className="text-[11px] font-bold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition cursor-pointer">
                    Batal Pilih
                  </button>
                </div>
              )}
            </div>

            {/* Grid Jadwal */}
            <div className="overflow-x-auto bg-white border shadow-sm border-gray-200/60 rounded-2xl">
              <table className="text-xs border-collapse" style={{minWidth:'700px'}}>
                <thead>
                  <tr>
                    <th className="w-20 p-3 font-bold tracking-wider text-left text-gray-400 uppercase border-b border-r border-gray-100 bg-gray-50">Jam</th>
                    {DAYS.map(d => (
                      <th key={d} className="p-3 font-black text-center text-gray-700 border-b border-gray-100 bg-gray-50">{d}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SLOTS.slice(0, -1).map((slot) => (
                    <tr key={slot} className="divide-x divide-gray-100">
                      <td className="p-3 font-mono font-bold text-gray-400 border-r border-gray-100 bg-gray-50/50 whitespace-nowrap">
                        {slot}
                      </td>
                      {DAYS.map(day => {
                        const status = slotData[day][slot];
                        const key = `${day}|${slot}`;
                        const isSelected = selectedSlots.includes(key);
                        return (
                          <td key={day} className="p-1.5">
                            <div
                              onClick={() => toggleSlotSelect(day, slot)}
                              className={`rounded-lg border px-2 py-2 text-center font-bold text-[10px] transition select-none
                                ${isSelected ? 'ring-2 ring-[#006C49] ring-offset-1' : ''}
                                ${slotColor(status)}`}
                            >
                              {status === 'open'    && '✓'}
                              {status === 'blocked' && '✕'}
                              {status === 'booked'  && '●'}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-400">Klik slot untuk memilih, lalu gunakan tombol Buka/Blokir di atas. Slot merah (terpesan) tidak bisa diubah.</p>
          </>
        )}
      </div>

      {/* ════════════════════ MODAL GIS ════════════════════ */}
      {isGisModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between flex-shrink-0 px-6 py-4 border-b border-gray-100 bg-gray-50">
              <div>
                <h3 className="text-base font-black text-gray-900">Tambah Titik Lapangan Padel</h3>
                <p className="text-[11px] text-gray-500">Integrasi spasial koordinat geografi.</p>
              </div>
              <button onClick={() => setIsGisModalOpen(false)} className="text-gray-400 cursor-pointer hover:text-gray-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleGisFormSubmit} className="flex-1 p-6 space-y-4 overflow-y-auto text-xs">
              <div>
                <label className="block mb-1 font-bold text-gray-700">Nama Lapangan</label>
                <input type="text" name="nama" value={gisFormData.nama} onChange={handleInputChange}
                  className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]"
                  placeholder="Nama tempat..." required />
              </div>
              <div>
                <label className="block mb-1 font-bold text-gray-700">Alamat Lengkap</label>
                <textarea name="alamat" value={gisFormData.alamat} onChange={handleInputChange}
                  className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]"
                  placeholder="Alamat fisik..." rows="2" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-bold text-gray-700">Latitude</label>
                  <input type="number" step="any" name="lat" value={gisFormData.lat} onChange={handleInputChange}
                    className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]"
                    placeholder="-6.12345" required />
                </div>
                <div>
                  <label className="block mb-1 font-bold text-gray-700">Longitude</label>
                  <input type="number" step="any" name="lng" value={gisFormData.lng} onChange={handleInputChange}
                    className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]"
                    placeholder="106.12345" required />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block mb-1 font-bold text-gray-700">Harga per Jam</label>
                  <input type="text" name="harga" value={gisFormData.harga} onChange={handleInputChange}
                    className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]"
                    placeholder="150000" required />
                </div>
                <div>
                  <label className="block mb-1 font-bold text-gray-700">Jml Lapangan</label>
                  <input type="text" name="lapangan" value={gisFormData.lapangan} onChange={handleInputChange}
                    className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]"
                    placeholder="3" required />
                </div>
                <div>
                  <label className="block mb-1 font-bold text-gray-700">Jam Operasional</label>
                  <input type="text" name="jam" value={gisFormData.jam} onChange={handleInputChange}
                    className="w-full rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]"
                    placeholder="07:00-22:00" required />
                </div>
              </div>
              <div>
                <label className="block mb-1 font-bold text-gray-700">Fasilitas</label>
                <div className="flex gap-2">
                  <input type="text" value={facilityInput} onChange={e => setFacilityInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addFacilityTag())}
                    className="flex-1 rounded-xl p-3 border border-gray-200 bg-gray-50/50 outline-none focus:border-[#006c49]"
                    placeholder="Contoh: Shower Room" />
                  <button type="button" onClick={addFacilityTag}
                    className="bg-[#0A1629] text-white px-4 rounded-xl font-bold hover:bg-slate-800 transition cursor-pointer">
                    Tambah
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {facilitiesList.map((f, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 bg-emerald-50 text-[#006C49] font-bold px-2.5 py-1 rounded-lg border border-emerald-100">
                      {f}
                      <button type="button" onClick={() => removeFacilityTag(i)} className="font-black hover:text-red-500">×</button>
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button type="button" onClick={() => setIsGisModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-500 font-bold hover:bg-gray-50 transition cursor-pointer">
                  Batal
                </button>
                <button type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#006C49] hover:bg-[#005236] text-white font-bold transition shadow-md cursor-pointer">
                  Simpan Lokasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ════════════════════ MODAL KONFIRMASI LOGOUT ════════════════════ */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-sm overflow-hidden bg-white border border-gray-100 shadow-2xl rounded-2xl">
            <div className="p-8 text-center">
              <div className="flex items-center justify-center mx-auto mb-4 w-14 h-14 bg-red-50 rounded-2xl">
                <span className="text-red-500 material-symbols-outlined" style={{ fontSize: '28px' }}>logout</span>
              </div>
              <h3 className="mb-2 text-lg font-black text-gray-900">Keluar dari Sistem?</h3>
              <p className="text-sm leading-relaxed text-gray-500">
                Sesi Anda akan diakhiri dan Anda akan diarahkan ke halaman login.
              </p>
            </div>
            {/* PERBAIKAN: tombol Batal & Keluar ditata vertikal agar keduanya terlihat */}
            <div className="flex flex-col gap-2 p-4 border-t border-gray-100">
              <button
                onClick={handleLogout}
                className="w-full py-3 text-sm font-bold text-white transition bg-red-500 cursor-pointer rounded-xl hover:bg-red-600"
              >
                Ya, Keluar
              </button>
              <button
                onClick={() => setShowLogoutModal(false)}
                className="w-full py-3 text-sm font-bold text-gray-500 transition border border-gray-200 cursor-pointer rounded-xl hover:bg-gray-50"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;