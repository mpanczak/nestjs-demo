"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav style={{
            borderBottom: '1px solid var(--bg-muted)',
            backgroundColor: 'var(--bg-card)',
            position: 'sticky',
            top: 0,
            zIndex: 50
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '80px'
            }}>
                {/* Logo */}
                <Link href="/" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: 'var(--primary)'
                }}>
                    <GraduationCap size={32} color="var(--accent)" />
                    EduPro
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link href="/" className="nav-link">Strona główna</Link>
                    <Link href="/offer" className="nav-link">Oferta</Link>
                    <Link href="/contact" className="nav-link">Kontakt</Link>
                    <Link href="/login" className="btn btn-primary">Zaloguj się</Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div style={{
                    padding: '1rem',
                    borderTop: '1px solid var(--bg-muted)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    backgroundColor: 'var(--bg-card)'
                }}>
                    <Link href="/" onClick={() => setIsOpen(false)}>Strona główna</Link>
                    <Link href="/offer" onClick={() => setIsOpen(false)}>Oferta</Link>
                    <Link href="/contact" onClick={() => setIsOpen(false)}>Kontakt</Link>
                    <Link href="/login" onClick={() => setIsOpen(false)} className="btn btn-primary" style={{ textAlign: 'center' }}>Zaloguj się</Link>
                </div>
            )}

            <style jsx>{`
        .nav-link {
          font-weight: 500;
          color: var(--text-main);
          transition: color 0.2s;
        }
        .nav-link:hover {
          color: var(--accent);
        }
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
        </nav>
    );
}
