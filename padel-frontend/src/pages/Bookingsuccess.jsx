import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';

const BookingSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Ambil dari state ATAU sessionStorage
  const bookingData = location.state?.bookingData 
    || JSON.parse(sessionStorage.getItem('bookingData') || 'null');

  console.log("location.state:", location.state);
  console.log("sessionStorage:", sessionStorage.getItem('bookingData'));
  console.log("bookingData final:", bookingData);

  const canvasRef = useRef(null);

  // ✅ Hapus sessionStorage setelah 3 detik (beri waktu komponen render dulu)
  useEffect(() => {
    const timer = setTimeout(() => {
      sessionStorage.removeItem('bookingData');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Generate simple QR code visual using canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = 160;
    canvas.width = size;
    canvas.height = size;

    const bookingId = bookingData?.booking_id || '0000';
    const seed = parseInt(String(bookingId).replace(/\D/g, '') || '1234');
    const cells = 21;
    const cellSize = size / cells;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    const pseudoRandom = (x, y) => {
      const val = Math.sin(seed * 9301 + x * 49297 + y * 233) * 49013;
      return val - Math.floor(val);
    };

    ctx.fillStyle = '#1a1a2e';

    const drawCornerSquare = (x, y) => {
      ctx.fillRect(x * cellSize, y * cellSize, 7 * cellSize, 7 * cellSize);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect((x + 1) * cellSize, (y + 1) * cellSize, 5 * cellSize, 5 * cellSize);
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect((x + 2) * cellSize, (y + 2) * cellSize, 3 * cellSize, 3 * cellSize);
    };

    drawCornerSquare(0, 0);
    drawCornerSquare(cells - 7, 0);
    drawCornerSquare(0, cells - 7);

    for (let y = 0; y < cells; y++) {
      for (let x = 0; x < cells; x++) {
        const inCorner =
          (x < 8 && y < 8) ||
          (x > cells - 9 && y < 8) ||
          (x < 8 && y > cells - 9);
        if (!inCorner && pseudoRandom(x, y) > 0.45) {
          ctx.fillStyle = '#1a1a2e';
          ctx.fillRect(x * cellSize, y * cellSize, cellSize - 0.5, cellSize - 0.5);
        }
      }
    }
  }, [bookingData]);

  const bookingId = bookingData?.booking_id
    ? `#PK-${String(bookingData.booking_id).padStart(4, '0')}`
    : '#PK-0000';

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  // ✅ Jika tidak ada data sama sekali, tampilkan fallback
  if (!bookingData) return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f0f7f4' }}>
      <p style={{ color: '#5a7a65', fontSize: 16, marginBottom: 16 }}>Data booking tidak ditemukan.</p>
      <button
        onClick={() => navigate('/')}
        style={{ padding: '12px 24px', background: '#006c49', color: '#fff', border: 'none', borderRadius: 12, fontWeight: 700, cursor: 'pointer' }}
      >
        Kembali ke Beranda
      </button>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#f0f7f4', fontFamily: "'Inter', sans-serif" }}>

      {/* Top accent bar */}
      <div style={{ height: 4, background: 'linear-gradient(90deg, #006c49, #00a86b, #006c49)' }} />

      {/* Navbar placeholder spacing */}
      <div style={{ height: 64 }} />

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '48px 24px 80px' }}>

        {/* Success Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'linear-gradient(135deg, #006c49, #00a86b)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px', boxShadow: '0 8px 32px rgba(0,108,73,0.25)'
          }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, color: '#1a2e1f', margin: '0 0 10px', letterSpacing: '-0.5px' }}>
            Booking Berhasil!
          </h1>
          <p style={{ color: '#5a7a65', fontSize: 15, maxWidth: 420, margin: '0 auto', lineHeight: 1.6 }}>
            Pembayaran diterima. Tunjukkan QR Code saat tiba di lapangan.
          </p>
        </div>

        {/* Main Card Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>

          {/* Left: Booking Summary */}
          <div style={{
            background: '#ffffff', borderRadius: 20,
            padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.06)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: '#e8f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="18" rx="3" stroke="#006c49" strokeWidth="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" stroke="#006c49" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a2e1f', margin: 0 }}>Ringkasan Pesanan</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                { label: 'Booking ID', value: bookingId, highlight: true },
                { label: 'Nama Lapangan', value: bookingData?.courtName || '-' },
                { label: 'Tanggal', value: formatDate(bookingData?.date) },
                { label: 'Waktu', value: bookingData?.slots?.length > 0
                    ? `${bookingData.slots[0]} - ${String(parseInt(bookingData.slots[bookingData.slots.length - 1].split(':')[0]) + 1).padStart(2,'0')}:00 (${bookingData.slots.length} Jam)`
                    : '-'
                },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '14px 0',
                  borderBottom: i < 3 ? '1px solid #f0f5f2' : 'none'
                }}>
                  <span style={{ color: '#7a9485', fontSize: 14 }}>{item.label}</span>
                  <span style={{
                    fontSize: 14, fontWeight: item.highlight ? 700 : 600,
                    color: item.highlight ? '#006c49' : '#1a2e1f',
                    fontFamily: item.highlight ? 'monospace' : 'inherit'
                  }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div style={{
              marginTop: 20, padding: '16px 20px',
              background: 'linear-gradient(135deg, #006c49, #00a86b)',
              borderRadius: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, fontWeight: 600 }}>Total Pembayaran</span>
              <span style={{ color: '#ffffff', fontSize: 20, fontWeight: 800 }}>
                Rp {(bookingData?.total || 0).toLocaleString('id-ID')}
              </span>
            </div>

            {/* Info note */}
            <div style={{
              marginTop: 16, padding: '12px 16px',
              background: '#f0f7f4', borderRadius: 12, borderLeft: '3px solid #006c49',
              display: 'flex', gap: 10, alignItems: 'flex-start'
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ marginTop: 1, flexShrink: 0 }}>
                <circle cx="12" cy="12" r="10" stroke="#006c49" strokeWidth="2" />
                <path d="M12 8v4m0 4h.01" stroke="#006c49" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <p style={{ color: '#4a7060', fontSize: 13, margin: 0, lineHeight: 1.5 }}>
                Konfirmasi dan QR Code telah dikirim ke email Anda. Tunjukkan saat tiba di lokasi.
              </p>
            </div>
          </div>

          {/* Right: QR Code */}
          <div style={{
            background: '#ffffff', borderRadius: 20,
            padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28, alignSelf: 'flex-start' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: '#e8f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="7" height="7" rx="1" stroke="#006c49" strokeWidth="2" />
                  <rect x="14" y="3" width="7" height="7" rx="1" stroke="#006c49" strokeWidth="2" />
                  <rect x="3" y="14" width="7" height="7" rx="1" stroke="#006c49" strokeWidth="2" />
                  <path d="M14 14h2v2h-2zM18 14h3M14 18h3M18 18h3v3" stroke="#006c49" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1a2e1f', margin: 0 }}>QR Check-in</h2>
            </div>

            <div style={{
              padding: 16, background: '#f8faf9', borderRadius: 16,
              border: '1px solid #e0ede6', marginBottom: 16
            }}>
              <canvas ref={canvasRef} style={{ display: 'block', borderRadius: 8 }} />
            </div>

            <p style={{ color: '#7a9485', fontSize: 13, textAlign: 'center', margin: '0 0 24px', lineHeight: 1.5 }}>
              Tunjukkan kode ini kepada petugas<br />untuk akses masuk lapangan
            </p>

            <button
              onClick={() => {
                const canvas = canvasRef.current;
                if (!canvas) return;
                const link = document.createElement('a');
                link.download = `booking-${bookingId}.png`;
                link.href = canvas.toDataURL();
                link.click();
              }}
              style={{
                width: '100%', padding: '13px 20px',
                background: 'transparent', border: '2px solid #006c49',
                borderRadius: 12, color: '#006c49', fontWeight: 700,
                fontSize: 14, cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#006c49'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#006c49'; }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 15V3m0 12l-4-4m4 4l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Download QR Code
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '14px 32px', borderRadius: 12,
              background: 'linear-gradient(135deg, #006c49, #00a86b)',
              border: 'none', color: '#ffffff', fontWeight: 700,
              fontSize: 15, cursor: 'pointer', boxShadow: '0 4px 16px rgba(0,108,73,0.3)',
              display: 'flex', alignItems: 'center', gap: 8
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 12l9-9 9 9M5 10v9a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1v-9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Kembali ke Beranda
          </button>
          <button
            onClick={() => navigate('/booking')}
            style={{
              padding: '14px 32px', borderRadius: 12,
              background: '#ffffff', border: '2px solid #e0ede6',
              color: '#1a2e1f', fontWeight: 700, fontSize: 15,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8
            }}
          >
            Pesan Lagi
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;