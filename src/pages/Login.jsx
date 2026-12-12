import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, Database } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from '../components/ui/BrandLogo';
import { BRAND } from '../config/brand';

const Login = () => {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await signIn(email, password);
    if (error?.message) {
      setNotice(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full bg-[#ff007f]/15 blur-[140px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-zinc-300 hover:text-white text-sm font-semibold mb-6"
        >
          <ArrowLeft size={17} /> Volver al menú
        </Link>

        <div className="bg-[#121216] border border-[#ff007f]/30 rounded-3xl p-7 md:p-8 shadow-2xl">
          <div className="flex flex-col items-center text-center mb-6">
            <BrandLogo size="lg" className="mb-3" />
            <h1 className="font-display text-4xl tracking-wider text-white leading-none">
              {BRAND.name}
            </h1>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1.5">
              Acceso de clientes y panel del local
            </p>
          </div>

          <div className="mb-5 p-3.5 rounded-2xl bg-[#ff007f]/10 border border-[#ff007f]/30 text-xs text-zinc-200 flex items-start gap-2.5">
            <Database size={16} className="text-[#ff007f] flex-shrink-0 mt-0.5" />
            <span>
              <strong>Primer boceto listo para presentar:</strong> el login, POS y Panel Admin se activan en la etapa de conexión con Neon PostgreSQL.
            </span>
          </div>

          {notice && (
            <div className="mb-4 p-3 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-200 text-xs">
              {notice}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="admin@malditashamburguesas.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#ff007f] focus:outline-none text-white text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                Contraseña
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-[#ff007f] focus:outline-none text-white text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#ff007f] hover:bg-[#d9006c] text-white font-extrabold text-sm shadow-neon transition-all flex items-center justify-center gap-2 border-0 cursor-pointer"
            >
              <Lock size={16} />
              <span>Ingresar</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
