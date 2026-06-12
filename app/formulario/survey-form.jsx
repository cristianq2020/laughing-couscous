'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

const levels = ['Ciclo Formativo Grado Básico','Ciclo Formativo Grado Medio','Ciclo Formativo Grado Superior','Bachillerato'];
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

export default function SurveyForm(){
  const [level, setLevel] = useState('');
  const [answers, setAnswers] = useState({});
  const [location, setLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState('idle');
  const [locationMessage, setLocationMessage] = useState('Campo obligatorio');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const completed = useMemo(() => {
    const n = (location ? 1 : 0) + (level ? 1 : 0) + Object.keys(answers).length;
    return Math.round((n / (questions.length + 2)) * 100);
  }, [level, answers, location]);

  const requestLocation = () => {
    setError('');
    if (!navigator.geolocation) {
      setLocationStatus('error');
      setLocationMessage('Tu navegador no permite compartir ubicación.');
      return;
    }

    setLocationStatus('loading');
    setLocationMessage('Solicitando permiso de ubicación…');

    navigator.geolocation.getCurrentPosition(async (position) => {
      const coords = {
        permission: 'granted',
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        altitude: position.coords.altitude,
        altitudeAccuracy: position.coords.altitudeAccuracy,
        heading: position.coords.heading,
        speed: position.coords.speed,
        capturedAt: new Date(position.timestamp || Date.now()).toISOString(),
        address: '',
        addressDetails: null,
      };

      try {
        const response = await fetch('/api/geocode', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(coords),
        });
        const data = await response.json();
        coords.address = data.address || '';
        coords.addressDetails = data.raw || null;
      } catch {}

      setLocation(coords);
      setLocationStatus('granted');
      setLocationMessage(coords.address ? 'Ubicación permitida y sitio detectado' : 'Ubicación permitida');
    }, () => {
      setLocation(null);
      setLocationStatus('error');
      setLocationMessage('Debes permitir la ubicación para enviar el formulario.');
    }, {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0,
    });
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!location || !level || Object.keys(answers).length < questions.length) {
      setError('Permite la ubicación, completa el nivel formativo y responde las 15 preguntas antes de enviar.');
      return;
    }
    setError(''); setLoading(true);
    const response = await fetch('/api/respuestas', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ level, answers, location }) }).catch(() => null);
    setLoading(false);
    if (!response?.ok) {
      setError('No se ha podido guardar el formulario. Inténtalo de nuevo.');
      return;
    }
    setSent(true);
    window.scrollTo({top:0, behavior:'smooth'});
  };

  if (sent) return <main className="container form-container"><div className="success-card"><div className="success-icon">✓</div><h1>Gracias por participar</h1><p>Tu respuesta se ha enviado correctamente junto con la ubicación permitida.</p><div className="button-row"><Link className="btn btn-primary" href="/">Volver al inicio</Link><Link className="btn btn-secondary" href="/informacion">Saber más</Link></div></div></main>;

  return (
    <main className="container form-container">
      <div className="form-heading">
        <h1>Test de Convivencia y Respeto</h1>
        <p>Formulario 100% anónimo. No se recoge ningún dato personal ni identificador. Responde con total sinceridad.</p>
        <div className="progress-row"><div className="progress"><span style={{width:`${completed}%`}} /></div><span>{completed}% completado</span></div>
      </div>
      <form className="survey-form" onSubmit={submit}>
        <section className="card form-card">
          <div className="card-header"><h3>1. Permitir ubicación</h3><p>{locationMessage}</p></div>
          <div className="card-content location-content">
            <button className={'location-btn ' + (locationStatus === 'granted' ? 'ok' : '')} type="button" onClick={requestLocation} disabled={locationStatus === 'loading'}>
              {locationStatus === 'loading' ? 'Solicitando…' : locationStatus === 'granted' ? 'Ubicación permitida' : 'Permitir ubicación'}
            </button>
          </div>
        </section>

        <section className="card form-card">
          <div className="card-header"><h3>2. ¿Qué cursas actualmente?</h3><p>Campo obligatorio</p></div>
          <div className="card-content"><label className="sr-only" htmlFor="level">Selecciona tu nivel formativo</label><select id="level" value={level} onChange={e => setLevel(e.target.value)}><option value="">Selecciona tu nivel formativo</option>{levels.map(l => <option key={l} value={l}>{l}</option>)}</select></div>
        </section>

        <section className="card form-card">
          <div className="card-header"><h3>3. Tus opiniones</h3><p>Indica tu grado de acuerdo (1 = Totalmente en desacuerdo · 5 = Totalmente de acuerdo)</p></div>
          <div className="card-content questions-list">
            {questions.map((q, index) => <Question key={q} index={index} text={q} value={answers[index]} onChange={(value) => setAnswers(prev => ({...prev, [index]: value}))} />)}
          </div>
        </section>

        <p className="legal-note">Al enviar este formulario confirmas que has leído y aceptas nuestra <Link href="/privacidad">Política de Privacidad</Link> y el <Link href="/aviso-legal">Aviso Legal</Link>.</p>
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn-primary submit-btn" disabled={loading} type="submit">{loading ? 'Enviando…' : 'Finalizar y enviar'}</button>
      </form>
    </main>
  );
}

function Question({index, text, value, onChange}){
  return <div className="question"><label>{index + 1}. {text}</label><div className="rating" role="radiogroup" aria-label={text}>{[1,2,3,4,5].map(n => <button key={n} type="button" onClick={() => onChange(n)} className={'radio-choice ' + (value === n ? 'selected' : '')} aria-pressed={value === n}><span className="radio-dot"/><span>{n}</span></button>)}</div></div>;
}
