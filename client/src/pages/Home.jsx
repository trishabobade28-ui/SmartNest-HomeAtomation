import React, { useEffect, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Lock, Eye, Monitor, Lightbulb, Video, HelpCircle, PhoneCall, Sparkles, Thermometer, Zap, Heart } from 'lucide-react';
import API from '../services/api';
import EnquiryModal from '../components/EnquiryModal';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Home = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { isUserAuthenticated } = useAuth();

  const [categories, setCategories] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedObjectName, setSelectedObjectName] = useState('');
  const heroRef = useRef(null);

  // Load wishlist if logged in
  useEffect(() => {
    if (isUserAuthenticated) {
      API.get('/user/wishlist')
        .then(res => {
          if (res.data.success) {
            setWishlist(res.data.data.map(item => item._id || item));
          }
        })
        .catch(err => console.error('Error fetching wishlist:', err));
    } else {
      setWishlist([]);
    }
  }, [isUserAuthenticated]);

  const handleWishlistToggle = async (productId, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isUserAuthenticated) {
      toast.info('Please log in to add products to your wishlist.');
      navigate('/login', { state: { from: location } });
      return;
    }
    try {
      const res = await API.post('/user/wishlist/toggle', { productId });
      if (res.data.success) {
        toast.success(res.data.message || 'Wishlist updated');
        if (wishlist.includes(productId)) {
          setWishlist(prev => prev.filter(id => id !== productId));
        } else {
          setWishlist(prev => [...prev, productId]);
        }
      }
    } catch (error) {
      console.error('Error toggling wishlist item:', error);
      toast.error('Could not update wishlist.');
    }
  };

  // Fetch categories & latest products on mount
  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const catRes = await API.get('/categories');
        if (catRes.data.success) {
          setCategories(catRes.data.data);
        }

        const prodRes = await API.get('/products');
        if (prodRes.data.success) {
          // Get first 3 active products
          setLatestProducts(prodRes.data.data.slice(0, 3));
        }
      } catch (error) {
        console.error('Error loading homepage data:', error);
      }
    };
    loadHomeData();

    // GSAP Text Reveal Animation on Hero
    gsap.fromTo('.hero-reveal', 
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
    );
  }, []);

  const openEnquiryForObject = (name) => {
    if (!isUserAuthenticated) {
      toast.info('Please log in to make a product request.');
      navigate('/login', { state: { from: location } });
    } else {
      setSelectedObjectName(name);
      setModalOpen(true);
    }
  };

  // Hotspot data mapping positions (in percentages) on the Smart Room render
  const hotspots = [
    { name: 'Door Lock', icon: <Lock size={16} />, top: '65%', left: '12%', label: 'hotspots.doorLock' },
    { name: 'CCTV Camera', icon: <Video size={16} />, top: '15%', left: '45%', label: 'hotspots.camera' },
    { name: 'Touch Panel', icon: <Monitor size={16} />, top: '48%', left: '82%', label: 'hotspots.touchPanel' },
    { name: 'Smart Light', icon: <Lightbulb size={16} />, top: '10%', left: '25%', label: 'hotspots.smartLight' },
    { name: 'Curtains', icon: <HelpCircle size={16} />, top: '35%', left: '8%', label: 'hotspots.curtain' },
    { name: 'Motion Sensor', icon: <Eye size={16} />, top: '52%', left: '38%', label: 'hotspots.sensor' }
  ];

  return (
    <div className="bg-offwhite min-h-screen">
      {/* 1. HERO SECTION (Split Grid) */}
      <section ref={heroRef} className="pt-36 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Text Content */}
        <div className="lg:col-span-5 text-left space-y-6 hero-reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal/10 border border-royal/20 text-[10px] font-extrabold text-royal uppercase tracking-widest">
            <Sparkles size={11} className="text-royal animate-pulse" />
            <span>Smart Living, Simplified</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-navy leading-tight tracking-tight">
            Make Your Home <br />
            Smarter
          </h1>
          
          <p className="text-sm md:text-base text-navy-light font-medium leading-relaxed max-w-md">
            Smart Automation. Enhanced Security.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link 
              to="/products" 
              className="btn-primary cursor-pointer shadow-md rounded-xl font-bold text-xs uppercase tracking-wider bg-royal hover:bg-royal-dark text-white flex items-center justify-center gap-2 transition duration-300 py-3.5 px-6"
            >
              <span>Explore Products</span>
              <ArrowRight size={14} />
            </Link>
            <button 
              onClick={() => openEnquiryForObject('Custom Consultation')}
              className="btn-secondary border border-[#E8E1D6] hover:border-royal bg-white text-navy hover:bg-offwhite-dark px-6 py-3.5 transition rounded-xl font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              <span>Request Consultation</span>
            </button>
          </div>
        </div>

        {/* Right Column: Large Rounded image card */}
        <div className="lg:col-span-7 w-full rounded-[32px] overflow-hidden shadow-xl border border-[#E8E1D6] relative aspect-[16/10] sm:aspect-video bg-offwhite-dark">
          <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80" 
            alt="Smart nest luxury living room interior" 
            className="w-full h-full object-cover filter brightness-[0.95] hover:scale-[1.01] transition-transform duration-700"
          />
        </div>
      </section>

      {/* 2. SMART HOME CATEGORY CARDS (Highlights grid) */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {[
            { title: 'Smart Security', sub: 'Stay Protected', icon: <Lock className="text-royal" size={18} /> },
            { title: 'Smart Lighting', sub: 'Set the Perfect Mood', icon: <Lightbulb className="text-royal" size={18} /> },
            { title: 'Smart Climate', sub: 'Comfort, Always', icon: <Thermometer className="text-royal" size={18} /> },
            { title: 'Smart Entertainment', sub: 'Premium Experience', icon: <Video className="text-royal" size={18} /> },
            { title: 'Smart Automation', sub: 'Effortless Control', icon: <Monitor className="text-royal" size={18} /> },
            { title: 'Energy Management', sub: 'Save Energy', icon: <Zap className="text-royal" size={18} /> }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-[#E8E1D6] p-6 rounded-3xl shadow-sm flex flex-col items-center text-center space-y-3 hover:shadow-glass hover:-translate-y-1 transition duration-300 transform">
              <div className="w-10 h-10 rounded-xl bg-royal/10 border border-royal/15 flex items-center justify-center">
                {item.icon}
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-black text-navy leading-tight">{item.title}</h4>
                <p className="text-[9px] text-navy-light/80 font-semibold uppercase tracking-wider">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TRUSTED BRANDS */}
      <section className="py-12 border-y border-[#E8E1D6]/40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 bg-white/40">
        <span className="text-[9px] text-navy-light uppercase font-bold tracking-widest block">Trusted By Leading Brands</span>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-80 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
          {[
            { name: 'Yale', color: 'text-navy' },
            { name: 'HIKVISION', color: 'text-rose-700 font-mono font-extrabold' },
            { name: 'PHILIPS', color: 'text-sky-800 font-serif' },
            { name: 'Godrej', color: 'text-emerald-700 font-serif italic' },
            { name: 'Mi', color: 'text-orange-500 font-extrabold' },
            { name: 'SAMSUNG', color: 'text-blue-800 font-extrabold tracking-tight' },
            { name: 'BOSCH', color: 'text-slate-800 font-bold' },
            { name: 'Schneider Electric', color: 'text-green-600 font-bold' }
          ].map((brand, idx) => (
            <span key={idx} className={`text-sm md:text-base font-black tracking-wide ${brand.color}`}>
              {brand.name}
            </span>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div>
            <span className="text-royal text-xs font-bold uppercase tracking-widest">Premium Catalog</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy mt-2">
              {t('sections.latestProducts')}
            </h2>
          </div>
          <Link 
            to="/products" 
            className="flex items-center gap-1.5 text-royal hover:text-navy font-semibold text-sm transition"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestProducts.map((prod) => (
            <div key={prod._id} className="bg-white border border-[#E8E1D6] rounded-3xl overflow-hidden flex flex-col h-full shadow-sm hover:shadow-glass hover:-translate-y-1 transition duration-300 transform">
              <div className="relative aspect-video overflow-hidden bg-offwhite-dark border-b border-[#E8E1D6]/40">
                <img 
                  src={prod.image} 
                  alt={prod.name} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                
                {/* Wishlist Heart Toggle */}
                <button
                  onClick={(e) => handleWishlistToggle(prod._id, e)}
                  className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 border border-[#E8E1D6] shadow-sm hover:bg-white hover:scale-105 flex items-center justify-center transition duration-200 cursor-pointer"
                >
                  <Heart 
                    size={14} 
                    fill={wishlist.includes(prod._id) ? "#ef4444" : "none"} 
                    className={wishlist.includes(prod._id) ? "text-red-500" : "text-navy-light/60 hover:text-red-500"}
                  />
                </button>

                {prod.brand && (
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-lg border border-[#E8E1D6]/80 text-navy">
                    {prod.brand.name}
                  </span>
                )}
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-navy truncate">{prod.name}</h3>
                  
                  {/* Price & Availability status display */}
                  <div className="flex justify-between items-center bg-offwhite-dark/40 px-3 py-2 rounded-xl border border-[#E8E1D6]/40">
                    <span className="text-royal font-extrabold text-base">
                      {prod.price ? `₹${prod.price.toLocaleString('en-IN')}` : 'Contact for Price'}
                    </span>
                    <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded ${
                      prod.availabilityStatus === 'In Stock' 
                        ? 'text-green-700 bg-green-50 border border-green-200' 
                        : 'text-rose-700 bg-rose-50 border border-rose-200'
                    }`}>
                      {prod.availabilityStatus || 'In Stock'}
                    </span>
                  </div>

                  <p className="text-navy-light text-xs line-clamp-2 leading-relaxed font-medium">{prod.description}</p>
                </div>
                <div className="flex justify-between items-center border-t border-[#E8E1D6] pt-4 mt-auto">
                  <span className="text-navy-light/60 text-xs font-semibold uppercase tracking-wider font-mono">SKU: {prod.sku}</span>
                  <Link 
                    to={`/products/${prod.slug}`}
                    className="text-royal hover:text-navy font-semibold text-sm flex items-center gap-1 transition"
                  >
                    <span>View Details</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. INTERACTIVE SMART ROOM SECTION */}
      <section id="smart-room" className="py-24 bg-white border-y border-[#E8E1D6]/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-royal text-xs font-extrabold uppercase tracking-widest">Smart Room Experience</span>
            <h2 className="text-3xl md:text-4xl font-black text-navy leading-tight tracking-tight">
              {t('sections.smartRoom')}
            </h2>
            <p className="text-navy-light text-sm md:text-base leading-relaxed font-medium">
              {t('sections.smartRoomDesc')}
            </p>
          </div>

          {/* Interactive Room Canvas */}
          <div className="relative w-full max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-xl border border-[#E8E1D6]/60 aspect-video">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"
              alt="Luxury Living Room Interior"
              className="w-full h-full object-cover filter brightness-[0.55]"
            />

            {/* Render Hotspots */}
            {hotspots.map((spot) => (
              <div
                key={spot.name}
                className="absolute z-20 group"
                style={{ top: spot.top, left: spot.left }}
              >
                {/* Glowing ring */}
                <span className="absolute -inset-2.5 rounded-full bg-royal/40 hotspot-ring pointer-events-none" />
                
                <button
                  onClick={() => openEnquiryForObject(t(spot.label))}
                  className="relative w-7 h-7 rounded-full bg-royal hover:bg-white text-white hover:text-royal flex items-center justify-center shadow-lg transition-colors duration-300 cursor-pointer"
                >
                  {spot.icon}
                </button>

                {/* Hotspot label tooltip */}
                <div className="absolute left-1/2 -translate-x-1/2 bottom-9 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none whitespace-nowrap bg-navy text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-xl">
                  {t(spot.label)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CATEGORIES SECTION (dynamic categories from DB) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">
            {t('sections.categories')}
          </h2>
          <div className="w-16 h-1 bg-royal mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat._id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Link 
                to={`/products?category=${cat.slug}`}
                className="group relative block aspect-square rounded-2xl overflow-hidden glass-card shadow-sm"
              >
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.6] group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent group-hover:from-royal/80 transition duration-500" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">Category 0{index + 1}</span>
                  <h3 className="text-xl font-bold text-white group-hover:text-white transition duration-300">
                    {cat.name}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. GENERAL ENQUIRY CALL TO ACTION */}
      <section className="py-20 bg-offwhite-dark border-t border-[#E8E1D6]/40">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-black text-navy leading-tight tracking-tight">
            Ready to Transform Your Home into a Smart Nest?
          </h2>
          <p className="text-navy-light max-w-xl mx-auto text-sm leading-relaxed font-medium">
            Get a tailored technical design plan and customized device integration mapping for your luxury residence.
          </p>
          <div className="flex justify-center pt-4">
            <button
              onClick={() => openEnquiryForObject('Custom Home Quote')}
              className="btn-primary py-3.5 px-6"
            >
              <PhoneCall size={18} />
              <span>Contact an Integration Expert</span>
            </button>
          </div>
        </div>
      </section>

      {/* Enquiry Modal Popup */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialObjectName={selectedObjectName}
      />

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <a
          href="https://wa.me/918261936781?text=Hello%20SmartNest!%20I'm%20interested%20in%20your%20home%20automation%20products."
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition duration-300 relative group cursor-pointer"
          title="Chat on WhatsApp"
        >
          <span className="absolute -inset-1 rounded-full bg-green-500/30 animate-ping pointer-events-none" />
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.01 14.07 1.006 11.43 1.006c-5.437 0-9.862 4.372-9.866 9.801-.002 1.994.521 3.945 1.517 5.67L2.14 22l5.707-1.493c1.7.927 3.197 1.353 4.966 1.353v-.004zm12.336-7.85c-.328-.164-1.942-.959-2.242-1.069-.3-.11-.518-.164-.736.164-.219.328-.847 1.069-1.038 1.288-.19.219-.38.246-.708.082-.328-.164-1.386-.51-2.64-1.627-.975-.87-1.633-1.946-1.824-2.274-.19-.328-.02-.505.144-.669.148-.147.328-.383.493-.574.164-.192.219-.328.328-.547.11-.219.055-.411-.027-.574-.082-.164-.736-1.776-1.009-2.434-.267-.641-.561-.554-.736-.563-.19-.01-.41-.01-.628-.01-.219 0-.573.082-.873.411-.3.328-1.147 1.121-1.147 2.734 0 1.613 1.174 3.173 1.338 3.393.164.22 2.313 3.532 5.6 4.952.782.338 1.393.54 1.868.692.788.25 1.503.215 2.07.13.632-.095 1.942-.793 2.215-1.56.273-.766.273-1.422.191-1.56-.081-.137-.3-.219-.628-.383z"/>
          </svg>
          {/* Tooltip */}
          <span className="absolute left-16 scale-0 group-hover:scale-100 bg-navy text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap transition-transform duration-300">
            Chat on WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
};

export default Home;
