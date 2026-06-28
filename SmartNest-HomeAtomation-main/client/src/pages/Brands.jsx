import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight } from 'lucide-react';
import API from '../services/api';

const Brands = () => {
  const { t } = useTranslation();
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await API.get('/brands');
        if (response.data.success) {
          setBrands(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching brands:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBrands();
  }, []);

  return (
    <div className="min-h-screen pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 bg-offwhite">
      <div className="space-y-4">
        <div className="flex items-center gap-1 text-xs text-royal font-bold uppercase tracking-widest">
          <Link to="/" className="text-navy-light hover:text-navy transition">Home</Link>
          <span className="text-navy-light/60 font-normal">/</span>
          <span>Brands</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-navy">
          Certified Brand Partners
        </h1>
        <p className="text-navy-light text-sm md:text-base max-w-xl leading-relaxed">
          We integrate only the most reliable, top-tier global smart home products, ensuring long-term hardware support and stability.
        </p>
      </div>

      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-royal border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {brands.map((brand) => (
            <Link
              key={brand._id}
              to={`/products?brand=${brand.slug}`}
              className="group glass p-6 rounded-2xl border border-[#E8E1D6] hover:border-royal/30 text-center flex flex-col items-center justify-center gap-4 transition duration-300 hover:shadow-lg cursor-pointer"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden bg-offwhite-dark border border-[#E8E1D6] flex items-center justify-center p-2">
                <img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-navy group-hover:text-royal transition">{brand.name}</h3>
                <span className="text-[10px] text-navy-light/80 font-bold uppercase tracking-wider">Certified Partner</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Brands;
