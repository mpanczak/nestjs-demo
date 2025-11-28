import { BookOpen, Users, Award, ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import fs from 'fs/promises';
import path from 'path';

async function getContent() {
  const contentPath = path.join(process.cwd(), 'src', 'data', 'content.json');
  const data = await fs.readFile(contentPath, 'utf-8');
  return JSON.parse(data);
}

export default async function Home() {
  const content = await getContent();
  const { hero } = content;

  return (
    <main>
      {/* Hero Section */}
      <section style={{
        padding: 'var(--spacing-xl) 0',
        textAlign: 'center',
        background: 'linear-gradient(to bottom, var(--bg-body), var(--bg-muted))'
      }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{
              display: 'inline-block',
              padding: '0.5rem 1rem',
              backgroundColor: 'rgba(245, 158, 11, 0.1)',
              color: 'var(--accent)',
              borderRadius: '2rem',
              fontWeight: 600,
              marginBottom: '1.5rem',
              fontSize: '0.875rem'
            }}>
              {hero.badge}
            </div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: 'var(--spacing-md)', lineHeight: 1.1 }}>
              {hero.title} <span style={{ color: 'var(--accent)' }}>{hero.titleAccent}</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: 'var(--spacing-lg)', lineHeight: 1.6 }}>
              {hero.description}
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                Rozpocznij naukę <ArrowRight size={20} />
              </Link>
              <Link href="/offer" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                Zobacz ofertę
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: 'var(--spacing-lg) 0', borderBottom: '1px solid var(--bg-muted)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            <div>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>10k+</h3>
              <p style={{ color: 'var(--text-muted)' }}>Zadowolonych uczniów</p>
            </div>
            <div>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>500+</h3>
              <p style={{ color: 'var(--text-muted)' }}>Dostępnych kursów</p>
            </div>
            <div>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>50+</h3>
              <p style={{ color: 'var(--text-muted)' }}>Ekspertów</p>
            </div>
            <div>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>4.9</h3>
              <p style={{ color: 'var(--text-muted)' }}>Średnia ocena</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: 'var(--spacing-xl) 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Dlaczego warto wybrać EduPro?</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
              Oferujemy kompleksowe podejście do nauki, łącząc teorię z praktyką.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <BookOpen size={32} />, title: "Bogata biblioteka", desc: "Dostęp do tysięcy materiałów edukacyjnych, wideo i ćwiczeń." },
              { icon: <Users size={32} />, title: "Wsparcie mentorów", desc: "Indywidualne konsultacje z ekspertami w swoich dziedzinach." },
              { icon: <Award size={32} />, title: "Certyfikaty", desc: "Otrzymaj oficjalny certyfikat po ukończeniu każdego kursu." }
            ].map((feature, index) => (
              <div key={index} style={{
                padding: '2rem',
                backgroundColor: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--bg-muted)',
                transition: 'transform 0.2s',
                cursor: 'default'
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  backgroundColor: 'var(--bg-muted)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                  color: 'var(--accent)'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: 'var(--spacing-xl) 0',
        backgroundColor: 'var(--primary)',
        color: 'var(--text-inverted)',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Gotowy na rozwój?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto var(--spacing-md)', opacity: 0.9 }}>
            Dołącz do naszej społeczności i zacznij naukę już dziś. Pierwszy miesiąc za darmo!
          </p>
          <Link href="/register" className="btn btn-accent" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
            Załóż darmowe konto
          </Link>
        </div>
      </section>
    </main>
  );
}
