'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ 
      padding: '40px', 
      backgroundColor: '#0f172a', 
      color: 'white', 
      minHeight: '100vh', 
      textAlign: 'center',
      fontFamily: 'sans-serif' 
    }}>
      <h1>MLB Predictor AI</h1>
      <p>Versión 1.0</p>
      
      <div style={{ marginTop: '50px' }}>
        <h3>Próximamente</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>⚾ Juegos del día</li>
          <li>📊 Probabilidad de ganar</li>
        </ul>

        <Link href="/juegos">
          <button style={{ 
            marginTop: '30px', 
            padding: '15px 40px', 
            backgroundColor: '#3b82f6', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px', 
            fontSize: '18px',
            cursor: 'pointer'
          }}>
            Comenzar
          </button>
        </Link>
      </div>
    </div>
  );
}
