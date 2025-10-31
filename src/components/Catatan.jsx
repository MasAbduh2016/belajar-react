import { useState } from 'react';

const Catatan = () => {
  const [catatan, setCatatan] = useState('');
  const [daftarCatatan, setDaftarCatatan] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (catatan.trim() !== '') {
      setDaftarCatatan([...daftarCatatan, catatan]);
      setCatatan('');
    }
  };

  const hapusCatatan = (index) => {
    const newDaftarCatatan = daftarCatatan.filter((_, i) => i !== index);
    setDaftarCatatan(newDaftarCatatan);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>📝 Aplikasi Catatan Sederhana</h2>
      
      {/* Form Tambah Catatan */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <textarea
          value={catatan}
          onChange={(e) => setCatatan(e.target.value)}
          placeholder="Tulis catatan Anda di sini..."
          rows="4"
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '16px',
            border: '1px solid #ddd',
            borderRadius: '5px',
            resize: 'vertical'
          }}
        />
        <br />
        <button 
          type="submit"
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            marginTop: '10px'
          }}
        >
          Tambah Catatan
        </button>
      </form>

      {/* Daftar Catatan */}
      <div>
        <h3>Daftar Catatan ({daftarCatatan.length})</h3>
        {daftarCatatan.length === 0 ? (
          <p style={{ color: '#666', fontStyle: 'italic' }}>
            Belum ada catatan. Silakan tambah catatan baru!
          </p>
        ) : (
          daftarCatatan.map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#f8f9fa',
                padding: '15px',
                margin: '10px 0',
                border: '1px solid #dee2e6',
                borderRadius: '5px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{item}</span>
              <button
                onClick={() => hapusCatatan(index)}
                style={{
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  padding: '5px 10px',
                  cursor: 'pointer'
                }}
              >
                Hapus
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Catatan;