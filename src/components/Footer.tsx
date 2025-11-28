import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer style={{ backgroundColor: 'var(--primary)', color: 'var(--text-inverted)', padding: 'var(--spacing-lg) 0 var(--spacing-md)' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    marginBottom: 'var(--spacing-lg)'
                }}>
                    {/* Column 1: Brand */}
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>EduPro</h3>
                        <p style={{ color: '#94a3b8', marginBottom: '1rem' }}>
                            Twój partner w edukacji. Oferujemy najwyższej jakości kursy i szkolenia dla każdego.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link href="#" style={{ color: 'white' }}><Facebook size={20} /></Link>
                            <Link href="#" style={{ color: 'white' }}><Instagram size={20} /></Link>
                            <Link href="#" style={{ color: 'white' }}><Linkedin size={20} /></Link>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 style={{ marginBottom: '1rem' }}>Szybkie linki</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <li><Link href="/" style={{ color: '#94a3b8' }}>Strona główna</Link></li>
                            <li><Link href="/offer" style={{ color: '#94a3b8' }}>Oferta</Link></li>
                            <li><Link href="/contact" style={{ color: '#94a3b8' }}>Kontakt</Link></li>
                            <li><Link href="/login" style={{ color: '#94a3b8' }}>Logowanie</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact */}
                    <div>
                        <h4 style={{ marginBottom: '1rem' }}>Kontakt</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: '#94a3b8' }}>
                                <MapPin size={18} /> ul. Edukacyjna 123, Warszawa
                            </li>
                            <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: '#94a3b8' }}>
                                <Phone size={18} /> +48 123 456 789
                            </li>
                            <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: '#94a3b8' }}>
                                <Mail size={18} /> kontakt@edupro.pl
                            </li>
                        </ul>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid #334155',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    color: '#64748b',
                    fontSize: '0.875rem'
                }}>
                    &copy; {new Date().getFullYear()} EduPro. Wszelkie prawa zastrzeżone.
                </div>
            </div>
        </footer>
    );
}
