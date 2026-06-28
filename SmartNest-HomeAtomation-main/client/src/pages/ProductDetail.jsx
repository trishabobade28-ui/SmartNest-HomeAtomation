import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ShieldCheck, Mail, ArrowLeft, Layers, MessageSquare, Clipboard } from 'lucide-react';
import API from '../services/api';
import EnquiryModal from '../components/EnquiryModal';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { t } = useTranslation();
  const { slug } = useParams();
  const navigate = useNavigate();

  const { isUserAuthenticated } = useAuth();
  const location = useLocation();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('description'); // 'description' | 'specifications'

  useEffect(() => {
    const fetchProductDetails = async () => {
      setLoading(true);
      try {
        const response = await API.get(`/products/${slug}`);
        if (response.data.success) {
          setProduct(response.data.data);
          setActiveImage(response.data.data.image);
        }
      } catch (error) {
        console.error('Error loading product details:', error);
        toast.error('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-offwhite flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-royal border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-32 text-center space-y-6 bg-offwhite">
        <h2 className="text-2xl font-bold text-navy">Product Not Found</h2>
        <p className="text-navy-light">The product you are looking for does not exist or has been removed.</p>
        <button onClick={() => navigate('/products')} className="btn-primary mx-auto">
          <ArrowLeft size={16} />
          <span>Back to Catalog</span>
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-36 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 bg-offwhite">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-xs text-royal font-bold uppercase tracking-widest">
        <Link to="/home" className="text-navy-light hover:text-navy transition">Home</Link>
        <span className="text-navy-light/60 font-normal">/</span>
        <Link to="/products" className="text-navy-light hover:text-navy transition">Products</Link>
        <span className="text-navy-light/60 font-normal">/</span>
        <span className="text-navy-light/75 truncate max-w-[200px]">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Images Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-offwhite-dark border border-[#E8E1D6] shadow-lg relative">
            <img 
              src={activeImage} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>


        </div>

        {/* Right Side: Product Details */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div className="space-y-3">
              {product.brand && (
                <span className="inline-block bg-offwhite-dark border border-[#E8E1D6] px-3.5 py-1 rounded-lg text-navy-light text-xs font-bold uppercase tracking-widest">
                  {product.brand.name}
                </span>
              )}
              <h1 className="text-3xl md:text-4xl font-black text-navy leading-tight tracking-tight">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 bg-offwhite-dark/50 px-4 py-3 rounded-2xl border border-[#E8E1D6] w-fit shadow-sm">
                <span className="text-royal font-black text-2xl">
                  {product.price ? `₹${product.price.toLocaleString('en-IN')}` : 'Contact for Price'}
                </span>
                <span className="h-6 w-[1px] bg-[#E8E1D6]" />
                <span className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-lg border ${
                  product.availabilityStatus === 'In Stock' 
                    ? 'text-green-700 bg-green-50 border-green-200' 
                    : 'text-rose-700 bg-rose-50 border-rose-200'
                }`}>
                  {product.availabilityStatus || 'In Stock'}
                </span>
              </div>

              <p className="text-navy-light/60 text-xs font-semibold uppercase tracking-wider font-mono">SKU: {product.sku}</p>
            </div>

            {/* Quick specifications preview */}
            {product.specifications.length > 0 && (
              <div className="glass p-4 rounded-2xl border border-[#E8E1D6] space-y-2.5 shadow-sm">
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-royal">Core Specs</span>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  {product.specifications.slice(0, 4).map((spec, i) => (
                    <div key={i} className="space-y-0.5">
                      <span className="text-navy-light block truncate">{spec.key}</span>
                      <span className="text-navy block truncate font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab select bar */}
            <div className="flex border-b border-[#E8E1D6] text-xs font-bold uppercase tracking-wider">
              <button
                onClick={() => setActiveTab('description')}
                className={`py-3 px-4 sm:px-6 border-b-2 transition ${
                  activeTab === 'description' ? 'border-royal text-royal font-black' : 'border-transparent text-navy-light hover:text-navy'
                }`}
              >
                {t('productPage.description')}
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`py-3 px-4 sm:px-6 border-b-2 transition ${
                  activeTab === 'features' ? 'border-royal text-royal font-black' : 'border-transparent text-navy-light hover:text-navy'
                }`}
              >
                Features
              </button>
              <button
                onClick={() => setActiveTab('specifications')}
                className={`py-3 px-4 sm:px-6 border-b-2 transition ${
                  activeTab === 'specifications' ? 'border-royal text-royal font-black' : 'border-transparent text-navy-light hover:text-navy'
                }`}
              >
                {t('productPage.specs')}
              </button>
            </div>

            {/* Tab contents */}
            <div className="min-h-[150px] text-sm text-navy-light leading-relaxed">
              {activeTab === 'description' && (
                <p className="whitespace-pre-line">{product.description}</p>
              )}
              
              {activeTab === 'features' && (
                <div className="space-y-3">
                  {product.features && product.features.length > 0 ? (
                    <ul className="space-y-2.5">
                      {product.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-royal mt-2 shrink-0" />
                          <span className="text-navy-light font-medium">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-navy-light/60 text-xs">No special features recorded.</p>
                  )}
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="border border-[#E8E1D6] rounded-2xl overflow-hidden bg-offwhite-dark/50 shadow-sm">
                  {product.specifications.length === 0 ? (
                    <p className="p-4 text-navy-light/60 text-xs">No specifications recorded.</p>
                  ) : (
                    <table className="w-full text-left text-xs border-collapse">
                      <tbody>
                        {product.specifications.map((spec, i) => (
                          <tr key={i} className={i % 2 === 0 ? 'bg-offwhite-dark/30' : 'bg-transparent'}>
                            <td className="p-4 text-navy-light/80 font-medium w-1/3 border-b border-[#E8E1D6]">{spec.key}</td>
                            <td className="p-4 text-navy border-b border-[#E8E1D6] font-semibold">{spec.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-[#E8E1D6]">
            <button
              onClick={() => {
                if (!isUserAuthenticated) {
                  toast.info('Please log in to make a product request.');
                  navigate('/login', { state: { from: location } });
                } else {
                  setModalOpen(true);
                }
              }}
              className="flex-1 btn-primary cursor-pointer"
            >
              <Mail size={18} />
              <span>Request Product</span>
            </button>
          </div>
        </div>
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProductId={product._id}
      />
    </div>
  );
};

export default ProductDetail;
