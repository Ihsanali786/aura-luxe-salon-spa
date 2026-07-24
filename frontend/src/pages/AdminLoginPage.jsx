import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Shield, Lock, Mail, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSystem } from '../context/SystemContext';

export default function AdminLoginPage() {
  const { login } = useAuth();
  const { config } = useSystem();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@auraluxe.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await login(email, password);
    if (res.success) {
      navigate('/admin/dashboard');
    } else {
      setError(res.message || 'Invalid administrator credentials');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-6 relative overflow-hidden text-slate-100">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-md glass-panel p-8 md:p-10 rounded-3xl border border-gold-500/30 shadow-2xl relative z-10">
        
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full border border-gold-400 bg-gold-500/10 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_#D4AF37]">
            <Shield className="w-7 h-7 text-gold-400" />
          </div>
          <h2 className="font-serif text-2xl font-bold uppercase gold-gradient-text">
            Admin Security Portal
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Protected JWT Route • {config.businessName}
          </p>
        </div>

        {/* Credentials Helper Badge */}
        <div className="mb-6 p-3 rounded-xl bg-gold-500/10 border border-gold-500/20 text-center">
          <div className="text-[11px] font-mono text-gold-400 font-bold">DEFAULT MASTER CREDENTIALS:</div>
          <div className="text-xs font-mono text-slate-300">Email: <span className="text-slate-100 font-bold">admin@auraluxe.com</span></div>
          <div className="text-xs font-mono text-slate-300">Pass: <span className="text-slate-100 font-bold">admin123</span></div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 text-center font-mono">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-mono text-gold-400 uppercase mb-2">Administrator Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gold-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-dark-800 border border-gold-500/20 rounded-xl pl-11 pr-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-gold-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-gold-400 uppercase mb-2">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gold-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-dark-800 border border-gold-500/20 rounded-xl pl-11 pr-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-gold-400"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-full gold-gradient-bg text-dark-900 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            <span>{loading ? 'Authenticating...' : 'Authenticate & Enter Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center">
          <a href="/" className="text-xs text-slate-400 hover:text-gold-400 transition-colors font-mono">
            ← Return to Main Website
          </a>
        </div>

      </div>
    </div>
  );
}
