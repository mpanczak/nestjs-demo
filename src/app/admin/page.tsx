"use client";

import { useState, useEffect } from "react";
import { Save, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        } else if (status === "authenticated") {
            fetch('/api/content')
                .then(res => res.json())
                .then(data => {
                    setContent(data);
                    setLoading(false);
                });
        }
    }, [status, router]);

    const handleSave = async () => {
        setSaving(true);
        await fetch('/api/content', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(content)
        });
        setSaving(false);
        alert('Zapisano zmiany!');
    };

    if (status === "loading" || loading) return <div className="container" style={{ padding: '2rem' }}>Ładowanie...</div>;

    if (!content) return null;

    return (
        <div className="container" style={{ padding: 'var(--spacing-lg) var(--spacing-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                <h1>Panel Administratora</h1>
                <button
                    onClick={handleSave}
                    className="btn btn-primary"
                    disabled={saving}
                >
                    {saving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                    {saving ? 'Zapisywanie...' : 'Zapisz zmiany'}
                </button>
            </div>

            <div style={{ display: 'grid', gap: '2rem' }}>
                <div style={{
                    padding: '1.5rem',
                    backgroundColor: 'var(--bg-card)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid var(--bg-muted)'
                }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Sekcja Hero (Strona główna)</h3>

                    <div style={{ display: 'grid', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Badge (tekst nad tytułem)</label>
                            <input
                                type="text"
                                value={content.hero.badge}
                                onChange={(e) => setContent({ ...content, hero: { ...content.hero, badge: e.target.value } })}
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #cbd5e1' }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Tytuł główny</label>
                            <input
                                type="text"
                                value={content.hero.title}
                                onChange={(e) => setContent({ ...content, hero: { ...content.hero, title: e.target.value } })}
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #cbd5e1' }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Akcent w tytule (kolorowy)</label>
                            <input
                                type="text"
                                value={content.hero.titleAccent}
                                onChange={(e) => setContent({ ...content, hero: { ...content.hero, titleAccent: e.target.value } })}
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #cbd5e1' }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Opis</label>
                            <textarea
                                value={content.hero.description}
                                onChange={(e) => setContent({ ...content, hero: { ...content.hero, description: e.target.value } })}
                                style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #cbd5e1', minHeight: '100px' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
