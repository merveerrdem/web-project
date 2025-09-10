import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div style={{ padding: 16, textAlign: 'center' }}>
      <h1 style={{ color: '#333', marginBottom: 20 }}>Hoş Geldiniz!</h1>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: 30 }}>
        Bu uygulama JSONPlaceholder API'sini kullanarak kullanıcı ve post yönetimi sağlar.
      </p>
      
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link 
          to="/users" 
          style={{
            display: 'block',
            padding: '20px 30px',
            backgroundColor: '#007bff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s',
            minWidth: '200px'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <h3 style={{ margin: '0 0 10px 0' }}> Kullanıcılar</h3>
          <p style={{ margin: 0, opacity: 0.9 }}>
            Kullanıcı listesini görüntüle, ekle, düzenle ve sil
          </p>
        </Link>
        
        <Link 
          to="/posts" 
          style={{
            display: 'block',
            padding: '20px 30px',
            backgroundColor: '#28a745',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s',
            minWidth: '200px'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          <h3 style={{ margin: '0 0 10px 0' }}>📝 Postlar</h3>
          <p style={{ margin: 0, opacity: 0.9 }}>
            Post listesini görüntüle, ekle, düzenle ve sil
          </p>
        </Link>
      </div>
      
      <div style={{ marginTop: 40, padding: 20, backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h3 style={{ color: '#333', marginBottom: 15 }}>Özellikler</h3>
        <ul style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto', color: '#666' }}>
          <li>✅ Kullanıcı CRUD işlemleri (Ekleme, Okuma, Güncelleme, Silme)</li>
          <li>✅ Post CRUD işlemleri</li>
          <li>✅ Kullanıcı ve Post arasındaki ilişki (userId)</li>
          <li>✅ Modern ve kullanıcı dostu arayüz</li>
          <li>✅ JSONPlaceholder API entegrasyonu</li>
        </ul>
      </div>
    </div>
  );
}
