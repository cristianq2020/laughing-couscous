import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <section className="container hero-section">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="badge"><span>Anónimo</span><span>100% confidencial</span></div>
          <div className="hero-title"><h1>Test de Convivencia y Respeto<span>La Salle Barceloneta</span></h1></div>
          <p className="hero-text">Este cuestionario anónimo nos ayuda a conocer mejor el clima de respeto y convivencia en nuestro centro. Tus respuestas son completamente confidenciales, no se registra ningún dato personal y solo se analizan de forma agregada para mejorar el ambiente escolar.</p>
          <div className="button-row">
            <Link className="btn btn-primary group" href="/formulario">Comenzar el test <Arrow /></Link>
            <Link className="btn btn-secondary" href="/informacion">Saber más sobre el proyecto</Link>
          </div>
        </div>
        <div className="image-showcase small">
          <div className="image-glow" />
          <Image src="/image.webp" alt="Convivencia y respeto en La Salle Barceloneta" width={1200} height={675} priority className="hero-image" />
          <div className="image-fade" />
        </div>
      </div>
    </section>
  );
}

function Arrow(){return <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>}
