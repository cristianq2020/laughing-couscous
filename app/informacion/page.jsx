import Image from 'next/image';
import Link from 'next/link';
import { GraduationCap, ShieldCheck, HeartHandshake } from 'lucide-react';

export const metadata = { title: 'Sobre el Proyecto – Test de Convivencia y Respeto' };

const cards = [
  { title: 'Nuestra iniciativa', text: 'Desde Grado Básico decidimos crear algo útil para nuestro centro. Todo el proyecto —idea, diseño, código, textos y despliegue— lo hemos hecho nosotros.', Icon: GraduationCap },
  { title: 'Anonimato absoluto', text: 'Nadie sabe quién responde. No guardamos nombres, correos, IPs ni nada personal. Solo números agregados para entender el clima real del centro.', Icon: ShieldCheck },
  { title: 'Mejorar juntos', text: 'Con vuestras respuestas queremos tener una imagen clara del respeto y la convivencia. Así podremos proponer mejoras reales para que todos estemos mejor en La Salle Barceloneta.', Icon: HeartHandshake },
];

export default function Informacion() {
  return (
    <section className="container hero-section">
      <div className="info-grid">
        <div className="hero-copy wide">
          <div className="badge big"><span>Proyecto 100% creado por</span><span>Alumnos Grado Básico</span></div>
          <div className="hero-title info-title"><h1>Lo construimos nosotros<span>con nuestras propias manos</span></h1></div>
          <p className="hero-text info-text">Somos alumnos del Ciclo Formativo Grado Básico de La Salle Barceloneta. Este test anónimo es nuestro proyecto completo: desde la primera idea hasta la web que estás viendo ahora. Queremos conocer de verdad cómo se vive el respeto y la convivencia en nuestro centro… y mejorarlo juntos.</p>
          <div className="button-row large-gap">
            <Link className="btn btn-primary btn-large" href="/formulario">Participar ahora (100% anónimo) <Arrow /></Link>
            <Link className="btn btn-secondary btn-large" href="/">Volver al inicio</Link>
          </div>
        </div>

        <div className="image-showcase large">
          <div className="image-glow info" />
          <div className="image-frame"><Image src="/theme.jpg" alt="Alumnos de Grado Básico creando el proyecto de convivencia en La Salle Barceloneta" width={1400} height={800} priority className="info-image" /><div className="image-fade" /></div>
        </div>

        <div className="cards-grid">
          {cards.map(({title, text, Icon}) => <article className="info-card" key={title}><div className="icon-bubble"><Icon size={48}/></div><h3>{title}</h3><p>{text}</p></article>)}
        </div>

        <div className="final-cta">
          <h2>Lo hicimos con todo lo que llevamos dentro</h2>
          <p>Este proyecto no es solo código. Es esfuerzo, aprendizaje y ganas de dejar algo bueno en nuestro centro. Desde Grado Básico hemos demostrado que con ilusión y trabajo en equipo se pueden crear cosas que importan de verdad.</p>
          <div className="button-row large-gap"><Link className="btn btn-primary btn-large" href="/formulario">Quiero participar → <Arrow /></Link><Link className="btn btn-secondary btn-large" href="/privacidad">Política de privacidad</Link></div>
        </div>
      </div>
    </section>
  );
}
function Arrow(){return <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>}
