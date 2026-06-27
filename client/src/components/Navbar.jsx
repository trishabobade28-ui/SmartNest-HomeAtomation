import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Globe, LogIn, LayoutDashboard, User } from 'lucide-react';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { isAuthenticated, logout, isUserAuthenticated, user, logoutCustomer } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Monitor scroll to change bg blur/shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLangOpen(false);
  };

  const currentLangLabel = () => {
    switch (i18n.language) {
      case 'hi': return 'हिंदी';
      case 'mr': return 'मराठी';
      default: return 'English';
    }
  };

  // Restructured to keep only Home, Products, About Us, Contact Us
  const navItems = [
    { name: t('nav.home', 'Home'), path: '/home' },
    { name: t('nav.products', 'Products'), path: '/products' },
    { name: t('nav.about', 'About Us'), path: '/about' },
    { name: t('nav.contact', 'Contact Us'), path: '/contact' }
  ];

  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-[45] transition-all duration-300 rounded-2xl border ${
      scrolled 
        ? 'py-2.5 bg-white border-[#E8E1D6] shadow-glass' 
        : 'py-4 bg-white/98 backdrop-blur-md border-[#E8E1D6]/80 shadow-glass-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          
          {/* Logo Section */}
          <Link to="/home" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-offwhite-dark flex items-center justify-center border border-[#E8E1D6] text-royal shadow-sm group-hover:border-royal/40 group-hover:bg-royal/5 transition-all duration-300 shrink-0">
              <svg className="w-5 h-5 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {/* House outline */}
                <path d="M3 10.5L12 3l9 7.5v9.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.5z" />
                {/* Window with 4 panes */}
                <rect x="9" y="11" width="6" height="6" rx="0.5" />
                <path d="M12 11v6" />
                <path d="M9 14h6" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold tracking-wider text-navy leading-none group-hover:text-royal transition duration-300">
                SmartNest
              </span>
              <span className="text-[8px] font-bold text-navy-light uppercase tracking-widest mt-1 leading-none">
                Smart Living, Simplified
              </span>
            </div>
          </Link>
 
          {/* Center navigation links */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => 
                  `text-xs uppercase tracking-wider font-extrabold transition duration-200 ${
                    isActive ? 'text-royal font-black border-b border-royal pb-0.5' : 'text-navy-light hover:text-navy'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
 
          {/* Right side controls */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setLangOpen(!langOpen);
                  setUserMenuOpen(false);
                }}
                className="flex items-center gap-1.5 text-navy hover:text-royal text-xs font-bold px-3 py-2 rounded-xl transition duration-200 border border-[#E8E1D6]/80 bg-white/40 cursor-pointer"
              >
                <Globe size={14} className="text-royal" />
                <span>{currentLangLabel()}</span>
                <span className="text-[8px] text-navy/40 ml-0.5">▼</span>
              </button>
 
              {langOpen && (
                <div className="absolute right-0 mt-2 w-36 bg-white border border-[#E8E1D6] rounded-xl shadow-xl overflow-hidden z-50 py-1">
                  <button
                    onClick={() => toggleLanguage('en')}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-navy hover:bg-offwhite-dark hover:text-royal transition"
                  >
                    English
                  </button>
                  <button
                    onClick={() => toggleLanguage('hi')}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-navy hover:bg-offwhite-dark hover:text-royal transition"
                  >
                    हिंदी (Hindi)
                  </button>
                  <button
                    onClick={() => toggleLanguage('mr')}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-navy hover:bg-offwhite-dark hover:text-royal transition"
                  >
                    मराठी (Marathi)
                  </button>
                </div>
              )}
            </div>
 
            {/* Customer Login / Register / User Dropdown */}
            {isUserAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => {
                    setUserMenuOpen(!userMenuOpen);
                    setLangOpen(false);
                  }}
                  className="flex items-center gap-2 text-navy hover:text-royal text-xs font-bold px-3 py-2 rounded-xl transition duration-200 border border-[#E8E1D6]/80 bg-white/40 cursor-pointer"
                >
                  <div className="w-5 h-5 rounded-full bg-royal/10 text-royal flex items-center justify-center text-[10px] font-bold uppercase border border-royal/35">
                    {user.name ? user.name[0] : 'U'}
                  </div>
                  <span>{user.name}</span>
                  <span className="text-[8px] text-navy/40">▼</span>
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-[#E8E1D6] rounded-xl shadow-xl overflow-hidden z-50 py-1">
                    <div className="px-4 py-2 border-b border-[#E8E1D6]/60">
                      <p className="text-[9px] text-navy-light uppercase font-bold tracking-wider">Customer Profile</p>
                      <p className="text-xs font-bold text-navy truncate mt-0.5">{user.email}</p>
                    </div>
                    <Link
                      to="/user/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full block text-left px-4 py-2.5 text-xs font-bold text-navy hover:bg-offwhite-dark hover:text-royal transition border-b border-[#E8E1D6]/40"
                    >
                      My Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        logoutCustomer();
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-bold text-rose-500 hover:bg-rose-50 hover:text-rose-600 transition"
                    >
                      Logout Account
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 text-xs hover:text-royal text-navy hover:bg-offwhite-dark/50 px-3.5 py-2 rounded-xl border border-[#E8E1D6] font-bold transition duration-200"
              >
                <LogIn size={13} className="text-royal" />
                <span>Login / Register</span>
              </Link>
            )}
 
            {/* Admin Dashboard */}
            {isAuthenticated && (
              <div className="flex items-center gap-2">
                <Link
                  to="/admin/dashboard"
                  className="flex items-center gap-1.5 text-xs bg-royal text-white px-4 py-2 rounded-xl border border-royal font-bold hover:brightness-110 shadow-sm hover:shadow transition duration-200"
                >
                  <LayoutDashboard size={13} />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={logout}
                  className="text-xs text-rose-500 hover:text-rose-600 font-bold px-3 py-2 rounded-xl hover:bg-rose-50/50 transition cursor-pointer"
                >
                  Logout Admin
                </button>
              </div>
            )}
          </div>
 
          {/* Mobile hamburger menu */}
          <div className="lg:hidden flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="text-navy-light p-2 rounded-xl border border-[#E8E1D6]/70 bg-white/40"
              >
                <Globe size={16} />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white border border-[#E8E1D6] rounded-xl shadow-xl overflow-hidden z-50 py-1">
                  <button onClick={() => toggleLanguage('en')} className="w-full text-left px-4 py-2 text-xs font-bold text-navy hover:bg-offwhite-dark">English</button>
                  <button onClick={() => toggleLanguage('hi')} className="w-full text-left px-4 py-2 text-xs font-bold text-navy hover:bg-offwhite-dark">हिंदी</button>
                  <button onClick={() => toggleLanguage('mr')} className="w-full text-left px-4 py-2 text-xs font-bold text-navy hover:bg-offwhite-dark">मराठी</button>
                </div>
              )}
            </div>
 
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-navy-light hover:text-navy p-2 rounded-xl border border-[#E8E1D6]/70 bg-white/40 focus:outline-none"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
 
      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-lg border border-[#E8E1D6] rounded-2xl mt-3 absolute top-full left-0 w-full p-4 space-y-3 z-50 shadow-xl">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-navy-light hover:bg-offwhite-dark hover:text-navy text-xs font-bold uppercase tracking-wider transition"
            >
              {item.name}
            </Link>
          ))}
          <div className="border-t border-[#E8E1D6] pt-3 flex flex-col gap-2">
            {isUserAuthenticated ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-4 py-2.5 bg-offwhite-dark rounded-xl text-xs font-bold">
                  <span className="text-navy">Hi, {user.name}</span>
                  <button
                    onClick={() => {
                      logoutCustomer();
                      setIsOpen(false);
                    }}
                    className="text-rose-500 hover:text-rose-600 font-bold"
                  >
                    Logout
                  </button>
                </div>
                <Link
                  to="/user/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-1.5 w-full bg-royal/10 text-royal py-2.5 rounded-xl border border-royal/20 text-xs font-bold"
                >
                  <User size={14} />
                  <span>My Dashboard</span>
                </Link>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-1.5 w-full bg-offwhite-dark text-navy-light py-2.5 rounded-xl border border-[#E8E1D6] text-xs font-bold"
              >
                <LogIn size={14} />
                <span>Customer Login / Register</span>
              </Link>
            )}
 
            {isAuthenticated && (
              <>
                <Link
                  to="/admin/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-1.5 w-full bg-royal/10 text-royal py-2.5 rounded-xl border border-royal/20 text-xs font-bold"
                >
                  <LayoutDashboard size={14} />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="w-full text-center text-xs text-rose-500 py-2 font-bold"
                >
                  Logout Admin
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
