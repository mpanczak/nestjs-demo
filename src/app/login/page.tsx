"use client";

import { useState } from "react";
import { Eye, EyeOff, Facebook, Mail, Loader2 } from "lucide-react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const res = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (res?.ok) {
            router.push("/admin");
        } else {
            alert("Błędne dane logowania (użyj: admin@edupro.pl / admin)");
            setLoading(false);
        }
    };

    return (
        <section style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 'calc(100vh - 80px - 300px)',
            padding: 'var(--spacing-lg) var(--spacing-sm)'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '400px',
                backgroundColor: 'var(--bg-card)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid var(--bg-muted)'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Witaj ponownie</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Zaloguj się do swojego konta</p>
                </div>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="jan@kowalski.pl"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid #cbd5e1',
                                fontSize: '1rem'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Hasło</label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-sm)',
                                    border: '1px solid #cbd5e1',
                                    fontSize: '1rem'
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '0.75rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: 'var(--text-muted)'
                                }}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                        <label style={{ display: 'flex', gap: '0.5rem', cursor: 'pointer' }}>
                            <input type="checkbox" /> Zapamiętaj mnie
                        </label>
                        <Link href="#" style={{ color: 'var(--accent)' }}>Nie pamiętasz hasła?</Link>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={loading}>
                        {loading ? <Loader2 className="animate-spin" /> : "Zaloguj się"}
                    </button>
                </form>

                <div style={{
                    margin: '2rem 0',
                    textAlign: 'center',
                    position: 'relative'
                }}>
                    <span style={{
                        backgroundColor: 'var(--bg-card)',
                        padding: '0 1rem',
                        color: 'var(--text-muted)',
                        position: 'relative',
                        zIndex: 1
                    }}>
                        lub zaloguj przez
                    </span>
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: 0,
                        right: 0,
                        height: '1px',
                        backgroundColor: '#e2e8f0',
                        zIndex: 0
                    }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <button className="btn btn-outline" style={{ gap: '0.5rem' }}>
                        <Facebook size={20} /> Facebook
                    </button>
                    <button className="btn btn-outline" style={{ gap: '0.5rem' }}>
                        <Mail size={20} /> Google
                    </button>
                </div>

                <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)' }}>
                    Nie masz konta? <Link href="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>Zarejestruj się</Link>
                </p>
            </div>
        </section>
    );
}
