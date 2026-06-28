import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, KeyRound, Mail, LogIn, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';

const AdminLogin = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const origin = location.state?.from?.pathname || '/admin/dashboard';
      navigate(origin, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      toast.success('Admin login successful');
      const origin = location.state?.from?.pathname || '/admin/dashboard';
      navigate(origin, { replace: true });
    } else {
      toast.error(result.message || 'Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-offwhite p-4 pt-36">
      <div className="w-full max-w-md space-y-6">
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-navy-light hover:text-navy transition font-medium">
          <ArrowLeft size={14} />
          <span>Back to SmartNest Home</span>
        </Link>

        {/* Login Card */}
        <div className="glass p-8 rounded-3xl border border-[#E8E1D6] shadow-xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-blue-gradient" />
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-royal/10 border border-royal/30 flex items-center justify-center text-royal mx-auto">
              <Shield size={24} />
            </div>
            <h2 className="text-2xl font-bold text-navy tracking-tight">Admin Portal</h2>
            <p className="text-navy-light text-xs uppercase tracking-wider font-semibold">Authorized access only</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-light/60" size={16} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@smartnest.com"
                  className="input-field pl-11 border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">Security Password</label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-light/60" size={16} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-11 border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 mt-2 bg-gradient-to-r from-navy to-royal text-white shadow-md shadow-royal/10"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <LogIn size={18} />
                  <span>Authenticate Session</span>
                </>
              )}
            </button>
          </form>

          <div className="bg-offwhite-dark border border-[#E8E1D6] p-3.5 rounded-2xl text-[11px] text-navy-light text-center leading-relaxed">
            <span className="font-bold text-navy uppercase tracking-wider block mb-1">Demo Credentials</span>
            Email: <span className="text-navy font-bold select-all font-mono">admin@smartnest.com</span> <br />
            Password: <span className="text-navy font-bold select-all font-mono">Admin123!</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
