import './globals.css';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

export const metadata = {
  title: 'Formulario - La Salle Barceloneta',
  description: 'Formulario para la convivencia escolar de La Salle Barceloneta',
  openGraph: {
    title: 'Formulario - La Salle Barceloneta',
    description: 'Formulario para la convivencia escolar de La Salle Barceloneta',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Formulario - La Salle Barceloneta',
    description: 'Formulario para la convivencia escolar de La Salle Barceloneta',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
