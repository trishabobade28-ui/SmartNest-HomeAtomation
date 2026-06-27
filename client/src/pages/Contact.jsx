import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react';
import API from '../services/api';
import { toast } from 'react-toastify';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setSubmitting(true);
    try {
      const response = await API.post('/enquiries', {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
        product: null
      });

      if (response.data.success) {
        toast.success(t('sections.successEnquiry'));
        setFormData({
          name: '',
          phone: '',
          email: '',
          message: ''
        });
      }
    } catch (error) {
      console.error('Error submitting general inquiry:', error);
      toast.error(t('sections.failEnquiry'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello SmartNest! I am visiting your contact page and would like to learn more about your home automation integrations.`
    );
    window.open(`https://wa.me/918261936781?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 bg-offwhite">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-1 text-xs text-royal font-bold uppercase tracking-widest">
          <Link to="/home" className="text-navy-light hover:text-navy transition">Home</Link>
          <span className="text-navy-light/60 font-normal">/</span>
          <span>Contact Us</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-navy leading-tight tracking-tight">
          Let's Plan Your Smart Home
        </h1>
        <p className="text-navy-light text-sm md:text-base max-w-xl leading-relaxed font-medium">
          Reach out to schedule an onsite technology review or request catalogs for smart lock, CCTV, and audio system packages.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Contact Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="glass p-8 rounded-3xl border border-[#E8E1D6] space-y-6 shadow-sm">
            <h3 className="text-xl font-bold text-navy">Office Location</h3>
            <p className="text-navy-light text-sm leading-relaxed">
              Visit our luxury design experience studio in Mumbai to preview touch panel layouts and motor noise levels.
            </p>
            
            <div className="space-y-4 text-sm text-navy">
              <div className="flex gap-4">
                <MapPin className="text-royal shrink-0" size={20} />
                <span>102 Premium Arcade, Link Road, Mumbai, MH - 400053, India</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-royal shrink-0" size={20} />
                <span>+91 82619 36781</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-royal shrink-0" size={20} />
                <span>info@smartnest.com</span>
              </div>
            </div>
          </div>

          {/* Quick WhatsApp widget */}
          <div className="glass p-6 rounded-3xl border border-[#E8E1D6] text-center space-y-4 shadow-sm">
            <h4 className="text-navy text-base font-bold">Instant Consultation</h4>
            <p className="text-navy-light/80 text-xs">Chat directly with a smart home architect on WhatsApp for rapid answers.</p>
            <button
              onClick={handleWhatsApp}
              className="btn-secondary w-full bg-green-50 text-green-600 border-green-200 hover:bg-green-100 transition duration-300 cursor-pointer"
            >
              <MessageSquare size={16} />
              <span>Launch WhatsApp Chat</span>
            </button>
          </div>
        </div>

        {/* Right: Enquiry Form */}
        <div className="lg:col-span-7 glass p-8 rounded-3xl border border-[#E8E1D6] shadow-lg">
          <h3 className="text-xl font-bold text-navy mb-6">Send an Inquiry</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">Your Name</label>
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
              <div>
                <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">Phone Number</label>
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
            </div>

            <div>
              <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">Email Address</label>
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

            <div>
              <label className="block text-navy-light text-xs font-semibold uppercase tracking-wider mb-2">Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your property details and automation goals..."
                rows="5"
                className="input-field resize-none border-[#E8E1D6] focus:border-royal focus:ring-royal"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full bg-gradient-to-r from-navy to-royal text-white cursor-pointer"
            >
              {submitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Send size={18} />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Google Map Section */}
      <div className="glass p-6 rounded-3xl border border-[#E8E1D6] shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-xl font-bold text-navy">Visit Our Luxury Experience Center</h3>
            <p className="text-navy-light/80 text-xs mt-1">Experience touch panels and smart curtain integrations in person.</p>
          </div>
          <a
            href="https://maps.google.com/?q=102+Premium+Arcade,+Link+Road,+Mumbai"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary py-2.5 px-4 text-xs shrink-0 cursor-pointer border-[#E8E1D6] hover:bg-offwhite-dark text-navy-light"
          >
            Get Directions
          </a>
        </div>
        <div className="w-full h-80 rounded-2xl overflow-hidden border border-[#E8E1D6] shadow-inner">
          <iframe
            title="SmartNest Mumbai Showroom"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.7997931357597!2d72.83363381437877!3d19.116428755653457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9e0cf9c8b7f%3A0xe21262d1844b20a3!2sLink+Road%2C+Mumbai%2C+Maharashtra!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
