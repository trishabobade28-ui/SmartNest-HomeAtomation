import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, RefreshCw, ChevronRight, Mail, Heart } from 'lucide-react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import EnquiryModal from '../components/EnquiryModal';
import { toast } from 'react-toastify';

const Products = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isUserAuthenticated } = useAuth();
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState('');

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

  const handleRequestClick = (productId) => {
    if (!isUserAuthenticated) {
      toast.info('Please log in to make a product request.');
      navigate('/login', { state: { from: location } });
    } else {
      setSelectedProductId(productId);
      setModalOpen(true);
    }
  };

  // Filter States
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || '');
  const [selectedSort, setSelectedSort] = useState(searchParams.get('sort') || '');

  // Synchronize URL search params with local states
  useEffect(() => {
    const catParam = searchParams.get('category');
    const brandParam = searchParams.get('brand');
    const sortParam = searchParams.get('sort');
    if (catParam !== null) setSelectedCategory(catParam);
    if (brandParam !== null) setSelectedBrand(brandParam);
    if (sortParam !== null) setSelectedSort(sortParam);
  }, [searchParams]);

  // Load Categories & Brands once
  useEffect(() => {
    const loadMetadata = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          API.get('/categories'),
          API.get('/brands')
        ]);
        if (catRes.data.success) setCategories(catRes.data.data);
        if (brandRes.data.success) setBrands(brandRes.data.data);
      } catch (error) {
        console.error('Error loading filters metadata:', error);
      }
    };
    loadMetadata();
  }, []);

  // Fetch products whenever filters, search, or sorting changes
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (selectedCategory) params.category = selectedCategory;
        if (selectedBrand) params.brand = selectedBrand;
        if (search) params.search = search;
        if (selectedSort) params.sort = selectedSort;
        
        const response = await API.get('/products', { params });
        if (response.data.success) {
          setProducts(response.data.data);
        }
      } catch (error) {
        console.error('Error loading products list:', error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce search slightly
    const delayDebounceFn = setTimeout(() => {
      loadProducts();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [selectedCategory, selectedBrand, search, selectedSort]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedBrand('');
    setSelectedSort('');
    setSearchParams({});
  };

  const handleCategoryChange = (e) => {
    const val = e.target.value;
    setSelectedCategory(val);
    const newParams = {};
    if (val) newParams.category = val;
    if (selectedBrand) newParams.brand = selectedBrand;
    if (selectedSort) newParams.sort = selectedSort;
    setSearchParams(newParams);
  };

  const handleBrandChange = (e) => {
    const val = e.target.value;
    setSelectedBrand(val);
    const newParams = {};
    if (selectedCategory) newParams.category = selectedCategory;
    if (val) newParams.brand = val;
    if (selectedSort) newParams.sort = selectedSort;
    setSearchParams(newParams);
  };

  const handleSortChange = (e) => {
    const val = e.target.value;
    setSelectedSort(val);
    const newParams = {};
    if (selectedCategory) newParams.category = selectedCategory;
    if (selectedBrand) newParams.brand = selectedBrand;
    if (val) newParams.sort = val;
    setSearchParams(newParams);
  };
  return (
    <div className="min-h-screen pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 bg-offwhite">
      {/* Header section */}
      <div className="space-y-4">
        <div className="flex items-center gap-1 text-xs text-royal font-bold uppercase tracking-widest">
          <Link to="/home" className="text-navy-light hover:text-navy transition">Home</Link>
          <span className="text-navy-light/60 font-normal">/</span>
          <span>Products</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-navy leading-tight tracking-tight">
          {t('productPage.title')}
        </h1>
        <p className="text-navy-light text-sm md:text-base max-w-xl leading-relaxed font-medium">
          Search and filter through our certified luxury home automation controllers, biometric locks, sensors, and cameras.
        </p>
      </div>

      {/* Filter controls panel */}
      <div className="glass p-5 rounded-2xl border border-[#E8E1D6] flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-light/60" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('productPage.search')}
            className="input-field pl-11 border-[#E8E1D6] focus:border-royal focus:ring-royal"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          {/* Categories */}
          <div className="flex-1 sm:flex-initial">
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="input-field bg-white border-[#E8E1D6]"
            >
              <option value="">{t('productPage.allCategories')}</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Brands */}
          <div className="flex-1 sm:flex-initial">
            <select
              value={selectedBrand}
              onChange={handleBrandChange}
              className="input-field bg-white border-[#E8E1D6]"
            >
              <option value="">{t('productPage.allBrands')}</option>
              {brands.map((b) => (
                <option key={b._id} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sorting */}
          <div className="flex-1 sm:flex-initial">
            <select
              value={selectedSort}
              onChange={handleSortChange}
              className="input-field bg-white border-[#E8E1D6] text-navy-light"
            >
              <option value="">Default Sorting</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>

          {/* Reset button */}
          <button
            onClick={resetFilters}
            className="p-3.5 rounded-xl border border-[#E8E1D6] bg-white hover:bg-offwhite-dark text-navy-light hover:text-navy transition duration-205 cursor-pointer"
            title="Reset Filters"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* Catalog Render */}
      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-royal border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <AnimatePresence>
          {products.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 glass rounded-3xl border border-[#E8E1D6]"
            >
              <Filter size={40} className="mx-auto text-navy-light/60 mb-4" />
              <h3 className="text-xl font-bold text-navy mb-2">{t('productPage.noProducts')}</h3>
              <p className="text-navy-light text-sm">Try resetting your filter parameters or search queries.</p>
            </motion.div>
          ) : (
            <motion.div 
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08 }
                }
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {products.map((prod) => (
                <motion.div
                   key={prod._id}
                   variants={{
                     hidden: { opacity: 0, y: 15 },
                     show: { opacity: 1, y: 0 }
                   }}
                   className="bg-white border border-[#E8E1D6] rounded-3xl overflow-hidden flex flex-col h-full shadow-sm hover:shadow-glass hover:-translate-y-1 transition duration-300 transform"
                >
                  <div className="relative aspect-video overflow-hidden bg-offwhite-dark border-b border-[#E8E1D6]/70">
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
                    
                    {/* Category & Brand tags inside image overlay */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                      {prod.brand && (
                        <span className="bg-white/95 backdrop-blur-sm text-[9px] uppercase font-black tracking-widest px-2.5 py-1 rounded-lg border border-[#E8E1D6]/80 text-navy">
                          {prod.brand.name}
                        </span>
                      )}
                      {prod.category && (
                        <span className="bg-royal text-white text-[9px] uppercase font-black tracking-widest px-2.5 py-1 rounded-lg">
                          {prod.category.name}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                    <div className="space-y-3">
                      <h3 className="text-lg font-bold text-navy truncate" title={prod.name}>
                        {prod.name}
                      </h3>
                      
                      {/* Price & Availability status display */}
                      <div className="flex justify-between items-center bg-offwhite-dark/40 px-3 py-2 rounded-xl border border-[#E8E1D6]/40">
                        <span className="text-royal font-black text-base">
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

                      <p className="text-navy-light text-xs line-clamp-3 leading-relaxed font-medium">
                        {prod.description}
                      </p>
                    </div>
 
                    <div className="flex gap-2 pt-3 border-t border-[#E8E1D6] mt-auto">
                      {/* Request Product CTA */}
                      <button
                        onClick={() => handleRequestClick(prod._id)}
                        className="flex-1 btn-primary py-2.5 px-4 text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1 transition shadow-sm hover:shadow duration-200 cursor-pointer"
                      >
                        <Mail size={12} />
                        <span>Request Product</span>
                      </button>
                      
                      {/* View Details details button */}
                      <Link 
                        to={`/products/${prod.slug}`}
                        className="bg-white border border-[#E8E1D6] hover:bg-offwhite-dark text-navy font-bold px-3 py-2 rounded-xl text-xs flex items-center justify-center transition"
                        title="View Details"
                      >
                        <ChevronRight size={14} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Global Enquiry Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProductId={selectedProductId}
      />
    </div>
  );
};

export default Products;
