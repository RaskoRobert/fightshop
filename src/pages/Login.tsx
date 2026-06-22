import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Zap, BarChart3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Logo } from '../components/layout/Logo';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@fightshop.sk');
  const [password, setPassword] = useState('demo123');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login(email, password);
      navigate('/dashboard');
    }, 350);
  };

  return (
    <div className="min-h-screen flex bg-white dark:bg-ink-950">
      {/* Left: form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-white dark:bg-ink-950">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <Logo size="lg" />
          </div>
          <h1 className="text-3xl font-bold text-ink-900 dark:text-white mb-2">Vitajte späť</h1>
          <p className="text-ink-500 dark:text-ink-300 mb-8">Prihláste sa do administračného panelu Fightshop.</p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="label">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input pl-10"
                  placeholder="admin@fightshop.sk"
                  required
                />
              </div>
            </div>
            <div>
              <label className="label">Heslo</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input pl-10 pr-10"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 dark:hover:text-ink-100"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded-fs-sm border-ink-300 dark:border-ink-700 text-navy-600 focus:ring-navy-600/30"
                />
                <span className="text-ink-700 dark:text-ink-200">Zapamätať si ma</span>
              </label>
              <Link to="/zabudnute-heslo" className="text-navy-600 hover:text-navy-700 font-semibold">
                Zabudnuté heslo?
              </Link>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-2.5">
              {loading ? 'Prihlasovanie...' : (<>Prihlásiť sa <ArrowRight className="h-4 w-4" /></>)}
            </button>
          </form>

          <div className="mt-6 p-4 rounded-fs bg-ink-50 dark:bg-ink-900 border border-ink-200 dark:border-ink-800">
            <p className="text-xs font-semibold text-ink-700 dark:text-ink-200 mb-1">Demo prihlasovanie</p>
            <p className="text-xs text-ink-500 dark:text-ink-400">
              E-mail: <code className="text-navy-700 dark:text-navy-300 font-semibold">admin@fightshop.sk</code>
            </p>
            <p className="text-xs text-ink-500 dark:text-ink-400">
              Heslo: <code className="text-navy-700 dark:text-navy-300 font-semibold">demo123</code>
            </p>
          </div>
        </div>
      </div>

      {/* Right: brand */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-gradient-to-br from-navy-700 via-navy-600 to-navy-900 items-center justify-center p-12">
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: 'radial-gradient(circle at 28% 18%, rgba(211, 45, 42, 0.45), transparent 52%), radial-gradient(circle at 78% 82%, rgba(23, 58, 107, 0.6), transparent 55%)',
        }} />
        <div className="absolute inset-0 opacity-[0.08]" style={{
          backgroundImage: 'linear-gradient(45deg, transparent 48%, rgba(255,255,255,0.18) 49%, rgba(255,255,255,0.18) 51%, transparent 52%)',
          backgroundSize: '22px 22px',
        }} />
        <div className="relative z-10 text-center max-w-md">
          <div className="text-7xl mb-6">🥊</div>
          <h2 className="font-display text-5xl font-black text-white mb-3 uppercase tracking-tight">
            Sila &amp; disciplína
          </h2>
          <p className="text-white/70 mb-10 text-lg">
            Kompletný admin panel pre eshop bojových športov — riadenie skladu, objednávok a tímu na jednom mieste.
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur border border-white/15 rounded-fs-lg p-4">
              <ShieldCheck className="h-6 w-6 text-brand-400 mx-auto mb-2" />
              <p className="text-xs text-white font-semibold uppercase tracking-wide">Detailné<br />práva tímu</p>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/15 rounded-fs-lg p-4">
              <Zap className="h-6 w-6 text-brand-400 mx-auto mb-2" />
              <p className="text-xs text-white font-semibold uppercase tracking-wide">Automatická<br />fakturácia</p>
            </div>
            <div className="bg-white/10 backdrop-blur border border-white/15 rounded-fs-lg p-4">
              <BarChart3 className="h-6 w-6 text-brand-400 mx-auto mb-2" />
              <p className="text-xs text-white font-semibold uppercase tracking-wide">Real-time<br />štatistiky</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 left-0 right-0 text-center">
          <p className="text-xs text-white/50">© 2026 Fightshop.sk · Ivánska cesta 26, Bratislava</p>
        </div>
      </div>
    </div>
  );
}
