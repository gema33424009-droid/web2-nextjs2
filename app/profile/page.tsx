'use client';

export default function ProfilePage() {
  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem' }}>
      <div style={{
        backgroundColor: '#f8f9fa',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
      }}>
        <h1 style={{ color: '#333', marginBottom: '1.5rem' }}>👤 Profil Saya</h1>
        
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '6px' }}>
          <p style={{ marginBottom: '1rem' }}>
            <strong>Nama:</strong> Gema Admaja Abi Iskandar
          </p>
          <p style={{ marginBottom: '1rem' }}>
            <strong>Tanggal Lahir:</strong> 18 April 2006
          </p>
          <p style={{ marginBottom: '1rem' }}>
            <strong>Asal:</strong> Kudus
          </p>
          <p style={{ color: '#666' }}>
            Selamat datang di halaman profil saya.
          </p>
        </div>
      </div>
    </div>
  )
}