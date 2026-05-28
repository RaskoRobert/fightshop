import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Logo } from '../components/layout/Logo';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-ink-50 dark:bg-ink-950">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo size="lg" />
        </div>
        <div className="card p-8">
          {!sent ? (
            <>
              <h1 className="text-2xl font-bold text-ink-900 dark:text-white mb-2">Obnova hesla</h1>
              <p className="text-sm text-ink-500 dark:text-ink-300 mb-6">
                Zadajte svoj email a pošleme vám odkaz na obnovenie hesla.
              </p>
              <form onSubmit={onSubmit} className="space-y-4">
                <div>
                  <label className="label">E-mail</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="input pl-10"
                      placeholder="vy@fightshop.sk"
                    />
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full justify-center py-2.5">
                  Odoslať odkaz
                </button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h2 className="text-xl font-bold text-ink-900 dark:text-white mb-2">E-mail odoslaný</h2>
              <p className="text-sm text-ink-500 dark:text-ink-300 mb-6">
                Odoslali sme inštrukcie na obnovu hesla na <strong>{email}</strong>. Skontrolujte si schránku (aj spam).
              </p>
            </div>
          )}
          <Link to="/login" className="mt-6 inline-flex items-center gap-2 text-sm text-ink-500 dark:text-ink-300 hover:text-brand-500">
            <ArrowLeft className="h-4 w-4" />
            Späť na prihlásenie
          </Link>
        </div>
      </div>
    </div>
  );
}
