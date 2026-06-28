import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { Lock, Mail, Phone, User, ArrowRight, Eye, EyeOff } from 'lucide-react';

const CustomerAuth = () => {
  const { loginCustomer, registerCustomer } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const from = location.state?.from?.pathname || '/home';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error('Please enter email and password.');
      return;
    }

    setLoading(true);

    if (isRegister) {
      if (!formData.name || !formData.phone) {
        toast.error('All fields (Name, Email, Phone, Password) are required.');
        setLoading(false);
        return;
      }
      
      const res = await registerCustomer(formData.name, formData.email, formData.phone, formData.password);
      if (res.success) {
        toast.success('Registration successful! Welcome to SmartNest.');
        navigate(from, { replace: true });
      } else {
        toast.error(res.message || 'Registration failed.');
      }
    } else {
      const res = await loginCustomer(formData.email, formData.password);
      if (res.success) {
        toast.success('Logged in successfully!');
        navigate(from, { replace: true });
      } else {
        toast.error(res.message || 'Invalid credentials.');
      }
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-36 pb-20 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-offwhite">
      <div className="max-w-md w-full space-y-8 glass p-8 rounded-3xl border border-[#E8E1D6] shadow-2xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-royal/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-royal-dark/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center relative z-10">
          <h2 className="text-3xl font-extrabold text-navy tracking-tight">
            {isRegister ? 'Join SmartNest' : 'Welcome Back'}
          </h2>
          <p className="mt-2 text-sm text-navy-light font-medium">
            {isRegister
              ? 'Create a customer account to request custom automation estimates.'
              : 'Log in to enquire about digital door locks, sensors, and premium CCTV packages.'}
          </p>
        </div>

        <form className="mt-8 space-y-6 relative z-10" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {isRegister && (
              <>
                {/* Name Field */}
                <div>
                  <label className="block text-xs font-semibold text-navy-light uppercase tracking-wider mb-2">Full Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-navy-light/60">
                      <User size={16} />
                    </span>
                    <input
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="input-field pl-10 border-[#E8E1D6] focus:border-royal focus:ring-royal"
                      required={isRegister}
                    />
                  </div>
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-xs font-semibold text-navy-light uppercase tracking-wider mb-2">Phone Number</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-navy-light/60">
                      <Phone size={16} />
                    </span>
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 99999 99999"
                      className="input-field pl-10 border-[#E8E1D6] focus:border-royal focus:ring-royal"
                      required={isRegister}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-navy-light uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-navy-light/60">
                  <Mail size={16} />
                </span>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. john@example.com"
                  className="input-field pl-10 border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-semibold text-navy-light uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-navy-light/60">
                  <Lock size={16} />
                </span>
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input-field pl-10 pr-10 border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-navy-light/60 hover:text-navy cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 px-4 font-semibold text-sm cursor-pointer shadow-lg shadow-royal/10 bg-gradient-to-r from-navy to-royal text-white"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{isRegister ? 'Register Account' : 'Log In'}</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </form>

        <div className="text-center relative z-10 pt-4 border-t border-[#E8E1D6] text-xs">
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setFormData({ name: '', email: '', phone: '', password: '' });
            }}
            className="text-royal hover:underline font-semibold cursor-pointer"
          >
            {isRegister
              ? 'Already have an account? Log In'
              : "Don't have an account? Register here"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerAuth;
