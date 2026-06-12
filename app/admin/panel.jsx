'use client';

import { useEffect, useState } from 'react';

const questions = [
  'Considero importante tratar con respeto al personal de limpieza y servicios del centro.',
  'Me siento cómodo/a corrigiendo a un compañero si hace un comentario irrespetuoso.',
  'Creo que el respeto hacia los demás es una norma básica en cualquier entorno educativo.',
  'He presenciado comentarios o actitudes despectivas hacia el personal no docente y no he intervenido.',
  'Valoro positivamente cuando mis compañeros mantienen limpio y ordenado el espacio común.',
  'Pienso que el buen ambiente escolar depende más de los alumnos que del profesorado.',
  'Me molesta ver basura tirada en los pasillos o aulas.',
  'Considero que las bromas sobre el aspecto o trabajo de otros pueden ser inofensivas.',
  'Estoy dispuesto/a a pedir disculpas si he ofendido involuntariamente a alguien del centro.',
  'Creo que el personal de limpieza merece el mismo respeto que el profesorado.',
  'Participo activamente en mantener el centro limpio (papeleras, no tirar cosas al suelo).',
  'He sentido vergüenza ajena por el comportamiento de algún compañero hacia el personal.',
  'Pienso que los problemas de convivencia se resuelven mejor hablando que ignorándolos.',
  'Valoro más la libertad individual que las normas de convivencia en el centro.',
  'Estoy de acuerdo en que todos debemos aportar para mejorar el clima escolar.',
];

export default function AdminPanel(){
  const [password, setPassword] = useState('');
  const [logged, setLogged] = useState(false);
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const response = await fetch('/api/admin/respuestas', { cache: 'no-store' }).catch(() => null);
    if (response?.ok) {
      const data = await response.json();
      setItems(data.items || []);
      setLogged(true);
      setError('');
    } else {
      setLogged(false);
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const login = async (event) => {
    event.preventDefault();
    setError('');
    const response = await fetch('/api/admin/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ password }) }).catch(() => null);
    if (!response?.ok) { setError('Contraseña incorrecta.'); return; }
    setPassword('');
    await load();
  };

  const logout = async () => {
    await fetch('/api/admin/logout', { method:'POST' });
    setItems([]); setLogged(false);
  };

  if (loading) return <main className="container admin-page"><div className="admin-card"><p className="muted">Cargando panel…</p></div></main>;

  if (!logged) return (
    <main className="container admin-page">
      <form className="admin-login admin-card" onSubmit={login}>
        <h1>Panel admin</h1>
        <p className="muted">Introduce la contraseña para ver los formularios enviados.</p>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Contraseña" autoComplete="current-password" />
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn-primary" type="submit">Entrar</button>
      </form>
    </main>
  );

  return (
    <main className="container admin-page">
      <div className="admin-top">
        <div><h1>Panel admin</h1><p className="muted">{items.length} formulario{items.length === 1 ? '' : 's'} guardado{items.length === 1 ? '' : 's'}.</p></div>
        <div className="admin-actions"><button className="btn btn-secondary" type="button" onClick={load}>Actualizar</button><button className="btn btn-primary" type="button" onClick={logout}>Salir</button></div>
      </div>

      <div className="reports-list">
        {items.map((item, idx) => <Report key={item._id} item={item} number={items.length - idx} />)}
        {items.length === 0 && <div className="admin-card"><p className="muted">Todavía no hay formularios enviados.</p></div>}
      </div>
    </main>
  );
}

function Report({ item, number }){
  const loc = item.location || {};
  const date = item.createdAt ? new Date(item.createdAt).toLocaleString('es-ES') : '';
  return (
    <article className="admin-card report-card">
      <div className="report-head"><div><h2>Formulario #{number}</h2><p className="muted">{date}</p></div><span className="report-level">{item.level}</span></div>
      <div className="location-box">
        <h3>Ubicación</h3>
        <p><strong>Coordenadas:</strong> {loc.latitude}, {loc.longitude}</p>
        {loc.accuracy !== null && loc.accuracy !== undefined && <p><strong>Precisión:</strong> ±{Math.round(loc.accuracy)} metros</p>}
        {loc.address && <p><strong>Sitio exacto:</strong> {loc.address}</p>}
        {loc.mapsUrl && <a href={loc.mapsUrl} target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>}
      </div>
      <div className="answers-table">
        {questions.map((q, i) => <div className="answer-row" key={q}><span>{i + 1}. {q}</span><strong>{item.answers?.[i]}</strong></div>)}
      </div>
    </article>
  );
}
