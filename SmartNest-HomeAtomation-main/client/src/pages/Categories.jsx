import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight } from 'lucide-react';
import API from '../services/api';

const Categories = () => {
  const { t } = useTranslation();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get('/categories');
        if (response.data.success) {
          setCategories(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 bg-offwhite">
      <div className="space-y-4">
        <div className="flex items-center gap-1 text-xs text-royal font-bold uppercase tracking-widest">
          <Link to="/" className="text-navy-light hover:text-navy transition">Home</Link>
          <span className="text-navy-light/60 font-normal">/</span>
          <span>Categories</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-navy">
          Our Integration Areas
        </h1>
        <p className="text-navy-light text-sm md:text-base max-w-xl leading-relaxed">
          Explore home automation solutions categorized by core technology systems and device segments.
        </p>
      </div>

      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-royal border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <Link
              key={cat._id}
              to={`/products?category=${cat.slug}`}
              className="group glass-card rounded-2xl overflow-hidden aspect-[4/3] relative block shadow-lg"
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.6] saturate-[0.9] group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/30 to-transparent group-hover:from-royal-dark/90 transition duration-300" />
              
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="text-navy-light/80 text-[10px] font-bold uppercase tracking-widest block mb-1">Area 0{i + 1}</span>
                  <h3 className="text-xl font-bold text-white group-hover:text-royal-light transition duration-200">{cat.name}</h3>
                </div>
                <span className="w-9 h-9 rounded-full bg-royal group-hover:bg-white text-white group-hover:text-royal flex items-center justify-center transition duration-300 transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">
                  <ChevronRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;
