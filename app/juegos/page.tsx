'use client';
import { useState } from 'react';

export default function JuegosPage() {
  const [lista, setLista] = useState<any[]>([]);
  const [analisis, setAnalisis] = useState<any>(null);

  const cargarLista = async () => {
    try {
      const res = await fetch('/api/juegos');
      if (!res.ok) throw new Error();
      const data = await res.json();
      setLista(data.disponibles || []);
    } catch (e) { alert("Error cargando lista"); }
  };

  const verAnalisis = async (id: string) => {
    try {
      const res = await fetch(`/api/juegos?id=${id}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setAnalisis(data);
    } catch (e) { alert("Error cargando análisis"); }
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#000', color: '#fff', fontFamily: 'monospace' }}>
      {!analisis ? (
        <button onClick={cargarLista} style={{ padding: '10px' }}>Actualizar Lista</button>
      ) : (
        <div style={{ border: '1px solid #333', padding: '15px' }}>
          <h2>🏆 FAVORITO: {analisis.favorito}</h2>
          
          <p>🏠 {analisis.home_team}: Probabilidad: {analisis.prob2}%</p>
          <p>✈️ {analisis.away_team}: Probabilidad: {analisis.prob1}%</p>
          <p>🔴 Confianza: Muy Baja (55/100)</p>

          <hr style={{ borderColor: '#444' }} />
          <h3>💰 MARKET</h3>
          
          <p>🏠 {analisis.home_team}</p>
          <p>Mercado: 66.6% | Edge: -{analisis.edge}% | Value: ❌</p>
          
          <p>✈️ {analisis.away_team}</p>
          <p>Mercado: 33.4% | Edge: {analisis.edge}% | Value: ✅</p>

          <h3>⭐ VALUE BET: {analisis.favorito}</h3>
          
          <button onClick={() => setAnalisis(null)} style={{ marginTop: '20px' }}>← Volver</button>
        </div>
      )}
      {lista.map((j: any) => (
        <div key={j.id} style={{ marginTop: '10px' }}>
          <button onClick={() => verAnalisis(j.id)} style={{ padding: '10px' }}>{j.nombre}</button>
        </div>
      ))}
    </div>
  );
}
