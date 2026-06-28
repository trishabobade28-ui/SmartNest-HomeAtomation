import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { toast } from 'react-toastify';
import { 
  User as UserIcon, 
  Mail, 
  Phone, 
  Heart, 
  Calendar, 
  Clock, 
  MessageSquare, 
  LogOut, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';

const UserDashboard = () => {
  const { user, isUserAuthenticated, logoutCustomer } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('requests'); // 'requests' or 'wishlist'

  useEffect(() => {
    if (!isUserAuthenticated) {
      toast.info('Please log in to view your dashboard.');
      navigate('/login');
      return;
    }

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Fetch User Profile
        const profileRes = await API.get('/user/profile');
        if (profileRes.data.success) {
          setProfile(profileRes.data.data);
        }

        // Fetch User Enquiries
        const enquiriesRes = await API.get('/user/enquiries');
        if (enquiriesRes.data.success) {
          setEnquiries(enquiriesRes.data.data);
        }

        // Fetch User Wishlist
        const wishlistRes = await API.get('/user/wishlist');
        if (wishlistRes.data.success) {
          setWishlist(wishlistRes.data.data);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        toast.error('Could not load dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [isUserAuthenticated, navigate]);

  const handleLogout = () => {
    logoutCustomer();
    toast.success('Logged out successfully.');
    navigate('/home');
  };

  const handleRemoveFromWishlist = async (productId, e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await API.post('/user/wishlist/toggle', { productId });
      if (res.data.success) {
        toast.success(res.data.message || 'Wishlist updated');
        // Refresh wishlist local state
        setWishlist(prev => prev.filter(item => item._id !== productId));
      }
    } catch (error) {
      console.error('Error toggling wishlist item:', error);
      toast.error('Failed to update wishlist');
    }
  };

  // Helper to color code statuses based on luxury theme constraints (no bright greens/reds, use gold/beige/brown tones)
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending':
        return { bg: 'bg-[#cbd5e1]/10 border border-[#cbd5e1]/30 text-navy/60', label: 'Pending' };
      case 'Under Review':
        return { bg: 'bg-royal-light/20 border border-royal-light/40 text-navy-light', label: 'Under Review' };
      case 'Accepted':
        return { bg: 'bg-royal/10 border border-royal/30 text-royal-dark', label: 'Accepted / Approved' };
      case 'Rejected':
        return { bg: 'bg-[#ef4444]/5 border border-[#ef4444]/20 text-[#ef4444]/80', label: 'Rejected' };
      case 'Completed':
        return { bg: 'bg-navy/5 border border-navy/15 text-navy', label: 'Completed' };
      default:
        return { bg: 'bg-offwhite-dark border border-[#E8E1D6] text-navy-light', label: status };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-offwhite">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-royal border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-bold text-navy-light uppercase tracking-widest">Loading Premium Experience...</p>
        </div>
      </div>
    );
  }

  const profileData = profile || user;

  return (
    <div className="min-h-screen pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-offwhite">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1 text-xs text-royal font-bold uppercase tracking-widest mb-8">
        <Link to="/home" className="text-navy-light hover:text-navy transition">Home</Link>
        <span className="text-navy-light/60 font-normal">/</span>
        <span>Customer Dashboard</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass p-8 rounded-3xl border border-[#E8E1D6] shadow-xl relative overflow-hidden">
            {/* Soft decorative background circles */}
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-royal/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-royal-dark/5 rounded-full blur-2xl pointer-events-none" />

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-royal/10 border-2 border-royal/20 flex items-center justify-center text-royal font-black text-2xl uppercase shadow-inner">
                {profileData?.name ? profileData.name.charAt(0) : 'U'}
              </div>
              <div>
                <h2 className="text-xl font-black text-navy">{profileData?.name || 'Customer'}</h2>
                <p className="text-xs text-royal font-bold uppercase tracking-widest mt-1">SmartNest Client</p>
              </div>
            </div>

            <div className="mt-8 space-y-4 border-t border-[#E8E1D6]/60 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-offwhite border border-[#E8E1D6] flex items-center justify-center text-navy-light">
                  <Mail size={14} />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-navy-light/50 font-bold uppercase tracking-wider block">Email Address</span>
                  <span className="text-xs font-semibold text-navy break-all">{profileData?.email || 'N/A'}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-offwhite border border-[#E8E1D6] flex items-center justify-center text-navy-light">
                  <Phone size={14} />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-navy-light/50 font-bold uppercase tracking-wider block">Phone Number</span>
                  <span className="text-xs font-semibold text-navy">{profileData?.phone || 'N/A'}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-offwhite border border-[#E8E1D6] flex items-center justify-center text-navy-light">
                  <Calendar size={14} />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-navy-light/50 font-bold uppercase tracking-wider block">Member Since</span>
                  <span className="text-xs font-semibold text-navy">
                    {profileData?.createdAt ? new Date(profileData.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long' }) : 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#E8E1D6] bg-white text-xs font-bold text-navy hover:bg-offwhite-dark transition duration-300 shadow-sm"
              >
                <LogOut size={14} />
                <span>LOG OUT PROFILE</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Dashboard Navigation and Content */}
        <div className="lg:col-span-8 space-y-6">
          {/* Navigation Tabs */}
          <div className="flex border-b border-[#E8E1D6]/60 gap-4">
            <button
              onClick={() => setActiveTab('requests')}
              className={`pb-4 text-xs font-black uppercase tracking-widest border-b-2 transition duration-300 ${
                activeTab === 'requests' 
                  ? 'border-royal text-navy' 
                  : 'border-transparent text-navy-light/60 hover:text-navy'
              }`}
            >
              My Requests ({enquiries.length})
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`pb-4 text-xs font-black uppercase tracking-widest border-b-2 transition duration-300 ${
                activeTab === 'wishlist' 
                  ? 'border-royal text-navy' 
                  : 'border-transparent text-navy-light/60 hover:text-navy'
              }`}
            >
              My Wishlist ({wishlist.length})
            </button>
          </div>

          {/* Active Tab Content */}
          <div className="space-y-6">
            {activeTab === 'requests' && (
              <div className="space-y-4">
                {enquiries.length === 0 ? (
                  <div className="glass p-12 rounded-3xl border border-[#E8E1D6] text-center space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-royal/10 flex items-center justify-center mx-auto text-royal">
                      <ShoppingBag size={20} />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-navy">No Custom Smart Home Estimates</h3>
                      <p className="text-xs text-navy-light max-w-sm mx-auto">
                        Submit an inquiry on any product page or via our chatbot to request a premium home automation integration plan.
                      </p>
                    </div>
                    <Link to="/products" className="inline-flex btn-primary scale-95 mx-auto">
                      Explore Products
                    </Link>
                  </div>
                ) : (
                  enquiries.map((enq) => {
                    const statusConfig = getStatusStyle(enq.status);
                    return (
                      <div key={enq._id} className="bg-white border border-[#E8E1D6] p-6 rounded-3xl shadow-sm hover:shadow-md transition duration-300 space-y-4 relative overflow-hidden">
                        {/* Top layout */}
                        <div className="flex flex-wrap justify-between items-start gap-4">
                          <div className="space-y-1 text-left">
                            <span className="text-[10px] text-royal font-bold uppercase tracking-widest">
                              {enq.product ? 'PRODUCT ENQUIRY' : 'GENERAL CONSULTATION'}
                            </span>
                            <h3 className="text-base font-black text-navy">
                              {enq.product ? enq.product.name : 'Custom Home Automation Plan'}
                            </h3>
                            {enq.product && (
                              <p className="text-[11px] text-navy-light/75 font-semibold">
                                Brand: {enq.product.brand?.name || 'SmartNest Premium'} | SKU: {enq.product.sku}
                              </p>
                            )}
                          </div>
                          <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${statusConfig.bg}`}>
                            {statusConfig.label}
                          </span>
                        </div>

                        {/* Middle layout: Message */}
                        <div className="bg-offwhite-dark/50 border border-[#E8E1D6]/40 p-4 rounded-2xl text-left">
                          <span className="text-[9px] text-navy-light/60 font-bold uppercase tracking-wider block mb-1">
                            Your Initial Message:
                          </span>
                          <p className="text-xs text-navy-light leading-relaxed italic">
                            "{enq.message}"
                          </p>
                        </div>

                        {/* Admin comments/Remarks block */}
                        {enq.status !== 'Pending' && (
                          <div className="border-t border-[#E8E1D6]/40 pt-4 text-left">
                            <div className="flex gap-2 items-start bg-royal/5 border border-royal/10 p-4 rounded-2xl">
                              <MessageSquare size={16} className="text-royal shrink-0 mt-0.5" />
                              <div className="space-y-1">
                                <span className="text-[10px] text-royal font-black uppercase tracking-wider block">
                                  INTEGRATION SPECIALIST RESPONSE:
                                </span>
                                <p className="text-xs text-navy font-semibold leading-relaxed">
                                  {enq.adminMessage || (enq.status === 'Accepted' 
                                    ? 'Your request is approved. Our installation engineers will contact you shortly to schedule an onsite technology review.' 
                                    : 'Under active configuration review. We will post scheduled estimates shortly.')}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Bottom stats/links */}
                        <div className="flex flex-wrap items-center justify-between border-t border-[#E8E1D6]/40 pt-4 gap-4 text-xs font-semibold text-navy-light">
                          <div className="flex items-center gap-1.5">
                            <Clock size={13} />
                            <span>Submitted: {new Date(enq.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
                          </div>
                          
                          {enq.product && (
                            <Link 
                              to={`/products/${enq.product.slug}`} 
                              className="text-royal hover:text-royal-dark flex items-center gap-1 transition"
                            >
                              <span>View Product Details</span>
                              <ExternalLink size={12} />
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                {wishlist.length === 0 ? (
                  <div className="glass p-12 rounded-3xl border border-[#E8E1D6] text-center space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-royal/10 flex items-center justify-center mx-auto text-royal">
                      <Heart size={20} />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-navy">Wishlist is Empty</h3>
                      <p className="text-xs text-navy-light max-w-sm mx-auto">
                        Keep track of premium products you love. Click the heart icon on any device card to compile your curated luxury set.
                      </p>
                    </div>
                    <Link to="/products" className="inline-flex btn-primary scale-95 mx-auto">
                      Explore Products
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {wishlist.map((prod) => (
                      <div key={prod._id} className="bg-white border border-[#E8E1D6] rounded-[24px] overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col group relative">
                        {/* Heart icon toggle */}
                        <button
                          onClick={(e) => handleRemoveFromWishlist(prod._id, e)}
                          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 border border-[#E8E1D6] shadow-sm hover:bg-white text-red-500 hover:scale-105 flex items-center justify-center transition duration-200 cursor-pointer"
                        >
                          <Heart size={16} fill="currentColor" />
                        </button>

                        <Link to={`/products/${prod.slug}`} className="flex-1 flex flex-col">
                          {/* Image area */}
                          <div className="bg-offwhite-dark relative aspect-video overflow-hidden">
                            <img 
                              src={prod.image}
                              alt={prod.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          </div>

                          {/* Content */}
                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4 text-left">
                            <div className="space-y-1">
                              <span className="text-[10px] text-royal font-bold uppercase tracking-widest block">
                                {prod.brand?.name || 'SmartNest'}
                              </span>
                              <h4 className="text-sm font-black text-navy line-clamp-1 group-hover:text-royal transition">
                                {prod.name}
                              </h4>
                              <p className="text-[11px] text-navy-light font-medium line-clamp-2 leading-relaxed">
                                {prod.description}
                              </p>
                            </div>

                            <div className="flex items-center justify-between border-t border-[#E8E1D6]/40 pt-4 mt-auto">
                              <span className="text-xs font-black text-navy">
                                {prod.price ? `₹${prod.price.toLocaleString('en-IN')}` : 'Premium Pricing'}
                              </span>
                              <span className="text-[9px] text-royal font-bold uppercase tracking-widest flex items-center gap-1">
                                <span>VIEW DETAILS</span>
                                <ChevronRight size={10} />
                              </span>
                            </div>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
