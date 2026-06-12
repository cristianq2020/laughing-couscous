import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="container footer" id="footer">
      <div className="footer-card">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link className="brand footer-brand" href="/">
              <span className="footer-logo"><Image src="/logo.png" alt="La Salle Barceloneta" fill priority sizes="(max-width: 640px) 40px, (max-width: 768px) 48px, 56px" /></span>
              <h3>La Salle Barceloneta</h3>
            </Link>
            <p>Promoviendo el respeto y la convivencia en nuestro centro educativo. Proyecto desarrollado por alumnos de Ciclo Formativo Grado Básico.</p>
          </div>
          <FooterCol title="Contacto" items={[
            ['Web oficial','https://barceloneta.lasalle.cat/'],
            ['secretaria@barceloneta.lasalle.cat','mailto:secretaria@barceloneta.lasalle.cat'],
          ]} extra="C/ Balboa, 18 · 08003 Barcelona" />
          <FooterCol title="Síguenos" items={[
            ['Instagram','https://www.instagram.com/lsbarceloneta'],
            ['Facebook','https://www.facebook.com/LaSalleBarceloneta'],
          ]} />
          <FooterCol title="Legal" items={[
            ['Política de privacidad','/privacidad'],
            ['Aviso legal','/aviso-legal'],
          ]} />
        </div>
        <div className="separator" />
        <div className="copyright">© 2026 Desarrollado por <a href="https://github.com/0xlayout" target="_blank">Cristian Querol</a> / <a href="https://github.com/0xlayout" target="_blank">0xlayout</a> – La Salle Barceloneta. Todos los derechos reservados.</div>
      </div>
    </footer>
  );
}

function FooterCol({title, items, extra}) {
  return <div className="footer-col"><h3>{title}</h3>{items.map(([label, href]) => <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{label}</a>)}{extra && <div>{extra}</div>}</div>;
}
