import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      // Devolver lista
      return NextResponse.json({ disponibles: [{ id: '1', nombre: 'All-Star Game' }] });
    }

    // Devolver datos del juego (Asegúrate de que esta estructura coincida con lo que usas en page.tsx)
    return NextResponse.json({
      favorito: "National League",
      home_team: "American League",
      away_team: "National League",
      prob1: 50.8,
      prob2: 49.2,
      edge: 17.4
    });
  } catch (error) {
    // Si algo falla en el código, devolvemos un JSON válido en lugar de romper el navegador
    return NextResponse.json({ error: "Error en servidor" }, { status: 500 });
  }
}
