'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ThemeToggle } from './ThemeScript';

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/formulario', label: 'Formulario' },
  { href: '/informacion', label: 'Información' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-logo"><Image src="/logo.png" alt="La Salle Barceloneta" fill priority sizes="(max-width: 768px) 44px, 56px" /></span>
          <span className="brand-name">La Salle Barceloneta</span>
        </Link>

        <div className="desktop-nav">
          <nav aria-label="Main" className="nav-links">
            {links.map((item) => <Link key={item.href} className="nav-link" href={item.href}>{item.label}</Link>)}
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
            <a className="icon-btn" href="https://github.com/0xlayout" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>
          </div>
        </div>

        <div className="mobile-actions">
          <ThemeToggle />
          <button className="icon-btn" type="button" aria-label="Abrir menú" onClick={() => setOpen(!open)}><MenuIcon /></button>
        </div>
      </div>
      {open && (
        <div className="mobile-panel container">
          {links.map((item) => <Link key={item.href} className="mobile-link" href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
          <a className="mobile-link" href="https://github.com/0xlayout" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      )}
    </header>
  );
}

function GithubIcon(){return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>}
function MenuIcon(){return <svg className="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M4 6h16M4 18h16"/></svg>}
