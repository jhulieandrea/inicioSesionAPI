//Creado por Jhulie Borda

import { useState } from 'react';
import './App.css';

// Front simple que consume la API de autenticación
export default function App() {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const API_BASE = 'http://localhost:4000'; // backend corre en el puerto 4000

  async function ingresar() {
    try {
      const resp = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, clave }),
      });
      const data = await resp.json();
      if (resp.ok) alert(data.message);
      else alert(data.error || 'Error en autenticación');
    } catch (err) {
      console.error(err);
      alert('Error de conexión con la API');
    }
  }

  async function registrar() {
    try {
      const resp = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, clave }),
      });
      const data = await resp.json();
      if (resp.ok) alert(data.message);
      else alert(data.error || 'Error en registro');
    } catch (err) {
      console.error(err);
      alert('Error de conexión con la API');
    }
  }

  return (
    <main style={{ padding: 20 }}>
      <h2>BIENVENIDO, PARA CONTINUAR DEBE INICIAR SESIÓN</h2>

      <input
        placeholder="usuario"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      />

      <input
        placeholder="clave"
        type="password"
        value={clave}
        onChange={(e) => setClave(e.target.value)}
      />

      <div style={{ marginTop: 10 }}>
        <button onClick={ingresar}>Ingresar</button>
        <button onClick={registrar} style={{ marginLeft: 8 }}>
          Registrar
        </button>
      </div>
    </main>
  );
}
