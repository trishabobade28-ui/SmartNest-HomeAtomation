import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageSquare } from 'lucide-react';
import API from '../services/api';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const EnquiryModal = ({ isOpen, onClose, initialProductId, initialObjectName }) => {
  const { t } = useTranslation();
  const { isUserAuthenticated, user } = useAuth();
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    product: ''
  });
  const [submitting, setSubmitting] = useState(false);

  // Fetch products for the dropdown
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get('/products');
        if (response.data.success) {
          setProducts(response.data.data);
        }
      } catch (error) {
        console.error('Error loading products for dropdown:', error);
      }
    };
    fetchProducts();
  }, []);

  // Update initial fields when modal opens/changes
  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: isUserAuthenticated && user?.name ? user.name : '',
        phone: isUserAuthenticated && user?.phone ? user.phone : '',
        email: isUserAuthenticated && user?.email ? user.email : '',
        message: initialObjectName ? `Hi, I am interested in details regarding: ${initialObjectName}.` : '',
        product: initialProductId || ''
      });
    }
  }, [isOpen, initialProductId, initialObjectName, isUserAuthenticated, user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      toast.error('Please fill in all required fields (Name, Phone, Email)');
      return;
    }

    setSubmitting(true);
    try {
      const response = await API.post('/enquiries', {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
        product: formData.product || null,
        user: isUserAuthenticated && user?._id ? user._id : null
      });

      if (response.data.success) {
        toast.success(t('sections.successEnquiry'));
        onClose();
      }
    } catch (error) {
      console.error('Error submitting enquiry form:', error);
      toast.error(t('sections.failEnquiry'));
    } finally {
      setSubmitting(false);
    }
  };

  // Handle direct WhatsApp routing
  const handleWhatsApp = () => {
    let selectedProdName = initialObjectName || 'General Inquiry';
    if (formData.product) {
      const matched = products.find(p => p._id === formData.product);
      if (matched) {
        selectedProdName = matched.name;
      }
    }

    const text = encodeURIComponent(
      `Hello SmartNest! I am interested in learning more about: ${selectedProdName}.\n\nMy Details:\nName: ${formData.name || 'Visitor'}\nPhone: ${formData.phone || 'N/A'}\nMessage: ${formData.message || 'Please send brochure details.'}`
    );
    // Open in new window (e.g. dummy support number 918261936781)
    window.open(`https://wa.me/918261936781?text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop fade */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-dark/30 backdrop-blur-sm"
          />

          {/* Modal content scale */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-xl bg-offwhite rounded-2xl border border-[#E8E1D6] p-6 md:p-8 shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-navy-light/60 hover:text-navy p-1 rounded-lg hover:bg-offwhite-dark transition cursor-pointer"
            >
              <X size={20} />
            </button>

            <h3 className="text-2xl font-bold text-navy mb-2 flex items-center gap-2">
              {t('sections.enquiryTitle')}
            </h3>
            <p className="text-navy-light text-sm mb-6">
              Fill out the details below and our smart automation experts will get back to you shortly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">
                  {t('enquiryForm.name')} <span className="text-royal">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t('enquiryForm.namePlaceholder')}
                  className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">
                    {t('enquiryForm.phone')} <span className="text-royal">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t('enquiryForm.phonePlaceholder')}
                    className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                    required
                  />
                </div>
                <div>
                  <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">
                    {t('enquiryForm.email')} <span className="text-royal">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('enquiryForm.emailPlaceholder')}
                    className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">
                  {t('enquiryForm.productLabel')}
                </label>
                <select
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  className="input-field bg-white border-[#E8E1D6] focus:border-royal focus:ring-royal text-navy"
                >
                  <option value="">{t('enquiryForm.generalEnquiry')}</option>
                  {products.map((prod) => (
                    <option key={prod._id} value={prod._id}>
                      {prod.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">
                  {t('enquiryForm.message')}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t('enquiryForm.messagePlaceholder')}
                  rows="3"
                  className="input-field resize-none border-[#E8E1D6] focus:border-royal focus:ring-royal"
                />
              </div>

              {/* Form Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 btn-primary cursor-pointer bg-gradient-to-r from-navy to-royal text-white"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Send size={18} />
                      {t('enquiryForm.submit')}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="btn-secondary sm:w-auto bg-green-50 text-green-700 border-green-200 hover:bg-green-105 cursor-pointer flex items-center justify-center gap-2"
                >
                  <MessageSquare size={18} />
                  {t('enquiryForm.whatsapp')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EnquiryModal;
