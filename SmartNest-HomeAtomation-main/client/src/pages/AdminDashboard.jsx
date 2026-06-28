import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FolderPlus, Plus, Edit, Trash2, CheckCircle2, XCircle, Clock,
  FileCheck, Shield, HelpCircle, Upload, ListPlus, Sliders, Briefcase, PlusCircle, Check,
  Search
} from 'lucide-react';
import API from '../services/api';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'categories' | 'brands' | 'enquiries'
  const [productSearchQuery, setProductSearchQuery] = useState('');
  const [modalSearchQuery, setModalSearchQuery] = useState('');

  // Data states
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states (Creating & Editing Modals)
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // Product object if editing
  const [productForm, setProductForm] = useState({
    name: '', sku: '', description: '', category: '', brand: '', tags: '', isActive: true, price: '', availabilityStatus: 'In Stock', features: '', image: ''
  });
  const [productSpecs, setProductSpecs] = useState([{ key: '', value: '' }]);

  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [categoryForm, setCategoryForm] = useState({ name: '', order: '0' });
  const [categoryFile, setCategoryFile] = useState(null);

  const [brandModalOpen, setBrandModalOpen] = useState(false);
  const [brandForm, setBrandForm] = useState({ name: '' });
  const [brandFile, setBrandFile] = useState(null);

  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [enquiryStatus, setEnquiryStatus] = useState('Pending');
  const [adminMessage, setAdminMessage] = useState('');

  // Load all dashboard records
  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [prodRes, catRes, brandRes, enqRes] = await Promise.all([
        API.get('/products'),
        API.get('/categories'),
        API.get('/brands'),
        API.get('/enquiries')
      ]);

      if (prodRes.data.success) setProducts(prodRes.data.data);
      if (catRes.data.success) setCategories(catRes.data.data);
      if (brandRes.data.success) setBrands(brandRes.data.data);
      if (enqRes.data.success) setEnquiries(enqRes.data.data);
    } catch (error) {
      console.error('Error fetching dashboard records:', error);
      toast.error('Failed to synchronize dashboard databases.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // --- PRODUCT ACTIONS ---
  const handleOpenProductCreate = () => {
    setEditingProduct(null);
    setProductForm({
      name: '', sku: '', description: '', category: categories[0]?._id || '', brand: brands[0]?._id || '', tags: '', isActive: true, price: '', availabilityStatus: 'In Stock', features: '', image: ''
    });
    setProductSpecs([{ key: '', value: '' }]);
    setModalSearchQuery('');
    setProductModalOpen(true);
  };

  const handleOpenProductEdit = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      sku: prod.sku,
      description: prod.description,
      category: prod.category?._id || '',
      brand: prod.brand?._id || '',
      tags: prod.tags?.join(', ') || '',
      isActive: prod.isActive,
      price: prod.price !== undefined ? prod.price : '',
      availabilityStatus: prod.availabilityStatus || 'In Stock',
      features: prod.features?.join(', ') || '',
      image: prod.image || ''
    });
    setProductSpecs(prod.specifications.length > 0 ? prod.specifications : [{ key: '', value: '' }]);
    setProductModalOpen(true);
  };

  const handleAddSpecRow = () => {
    setProductSpecs([...productSpecs, { key: '', value: '' }]);
  };

  const handleSpecChange = (index, field, value) => {
    const updated = [...productSpecs];
    updated[index][field] = value;
    setProductSpecs(updated);
  };

  const handleRemoveSpecRow = (index) => {
    const updated = productSpecs.filter((_, i) => i !== index);
    setProductSpecs(updated.length > 0 ? updated : [{ key: '', value: '' }]);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.sku || !productForm.description || !productForm.category || !productForm.brand || !productForm.price || !productForm.image) {
      toast.error('Please complete all required fields (Name, SKU, Description, Category, Brand, Price, Product Image URL).');
      return;
    }

    // Filter valid specs
    const validSpecs = productSpecs.filter(s => s.key.trim() && s.value.trim());

    // Handle tags split
    const tagsArr = productForm.tags.split(',').map(t => t.trim()).filter(Boolean);

    // Handle features split
    const featuresArr = productForm.features.split(',').map(f => f.trim()).filter(Boolean);

    const payload = {
      name: productForm.name,
      sku: productForm.sku,
      description: productForm.description,
      category: productForm.category,
      brand: productForm.brand,
      isActive: productForm.isActive,
      price: Number(productForm.price) || 0,
      availabilityStatus: productForm.availabilityStatus,
      specifications: validSpecs,
      tags: tagsArr,
      features: featuresArr,
      image: productForm.image
    };
    
    try {
      if (editingProduct) {
        // Update product
        const res = await API.put(`/products/${editingProduct._id}`, payload);
        if (res.data.success) {
          toast.success('Product updated successfully.');
          setProductModalOpen(false);
          loadDashboardData();
        }
      } else {
        // Create product
        const res = await API.post('/products', payload);
        if (res.data.success) {
          toast.success('New product created successfully.');
          setProductModalOpen(false);
          loadDashboardData();
        }
      }
    } catch (error) {
      console.error('Error submitting product:', error);
      toast.error(error.response?.data?.message || 'Database error processing product.');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await API.delete(`/products/${id}`);
      if (res.data.success) {
        toast.success('Product removed.');
        loadDashboardData();
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete product.');
    }
  };


  // --- CATEGORY ACTIONS ---
  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    if (!categoryForm.name || !categoryFile) {
      toast.error('Category name and image file are required.');
      return;
    }

    const payload = new FormData();
    payload.append('name', categoryForm.name);
    payload.append('order', categoryForm.order);
    payload.append('image', categoryFile);

    const config = { headers: { 'Content-Type': 'multipart/form-data' } };
    try {
      const res = await API.post('/categories', payload, config);
      if (res.data.success) {
        toast.success('New category seeded.');
        setCategoryModalOpen(false);
        setCategoryForm({ name: '', order: '0' });
        setCategoryFile(null);
        loadDashboardData();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error creating category.');
    }
  };


  // --- BRAND ACTIONS ---
  const handleBrandSubmit = async (e) => {
    e.preventDefault();
    if (!brandForm.name || !brandFile) {
      toast.error('Brand name and logo image file are required.');
      return;
    }

    const payload = new FormData();
    payload.append('name', brandForm.name);
    payload.append('logo', brandFile);

    const config = { headers: { 'Content-Type': 'multipart/form-data' } };
    try {
      const res = await API.post('/brands', payload, config);
      if (res.data.success) {
        toast.success('New brand seeded.');
        setBrandModalOpen(false);
        setBrandForm({ name: '' });
        setBrandFile(null);
        loadDashboardData();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error creating brand.');
    }
  };


  // --- ENQUIRY ACTIONS ---
  const handleOpenEnquiryStatusModal = (enq) => {
    setSelectedEnquiry(enq);
    setEnquiryStatus(enq.status || 'Pending');
    setAdminMessage(enq.adminMessage || '');
    setEnquiryModalOpen(true);
  };

  const handleEnquiryStatusSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put(`/enquiries/${selectedEnquiry._id}`, {
        status: enquiryStatus,
        adminMessage: adminMessage
      });
      if (res.data.success) {
        toast.success('Enquiry request status updated.');
        setEnquiryModalOpen(false);
        loadDashboardData();
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to update enquiry status.');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return <span className="inline-flex items-center gap-1 bg-gray-50 text-gray-500 border border-gray-200 text-xs px-2.5 py-1 rounded-full font-semibold"><Clock size={12} /> Pending</span>;
      case 'Under Review':
        return <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-250 text-xs px-2.5 py-1 rounded-full font-semibold animate-pulse"><Clock size={12} /> Under Review</span>;
      case 'Accepted':
        return <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-250 text-xs px-2.5 py-1 rounded-full font-semibold"><CheckCircle2 size={12} /> Accepted</span>;
      case 'Rejected':
        return <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 border border-rose-250 text-xs px-2.5 py-1 rounded-full font-semibold"><XCircle size={12} /> Rejected</span>;
      case 'Completed':
        return <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 text-xs px-2.5 py-1 rounded-full font-semibold"><FileCheck size={12} /> Completed</span>;
      default:
        return <span className="inline-flex items-center gap-1 bg-royal/10 text-royal-dark border border-royal/20 text-xs px-2.5 py-1 rounded-full font-semibold"><HelpCircle size={12} /> {status}</span>;
    }
  };

  return (
    <div className="min-h-screen pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 bg-offwhite">
      {/* Dashboard Top Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-offwhite-dark border border-[#E8E1D6] p-6 rounded-3xl shadow-sm">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-royal/10 border border-royal/30 flex items-center justify-center text-royal">
            <Shield size={24} />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-navy tracking-tight">Admin Control Panel</h1>
            <p className="text-navy-light text-xs font-semibold uppercase tracking-wider">Configure Catalog and Enquiries database</p>
          </div>
        </div>
        
        <button
          onClick={logout}
          className="btn-secondary px-5 py-2.5 text-xs text-rose-500 hover:bg-rose-50/50 border-[#E8E1D6] cursor-pointer"
        >
          Logout Admin Panel
        </button>
      </div>

      {/* Database Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="glass p-5 rounded-2xl border border-[#E8E1D6] space-y-1 shadow-sm">
          <span className="text-[10px] text-navy-light font-bold uppercase tracking-wider block">Products</span>
          <span className="text-3xl font-extrabold text-navy block">{products.length}</span>
        </div>
        <div className="glass p-5 rounded-2xl border border-[#E8E1D6] space-y-1 shadow-sm">
          <span className="text-[10px] text-navy-light font-bold uppercase tracking-wider block">Categories</span>
          <span className="text-3xl font-extrabold text-navy block">{categories.length}</span>
        </div>
        <div className="glass p-5 rounded-2xl border border-[#E8E1D6] space-y-1 shadow-sm">
          <span className="text-[10px] text-navy-light font-bold uppercase tracking-wider block">Brands</span>
          <span className="text-3xl font-extrabold text-navy block">{brands.length}</span>
        </div>
        <div className="glass p-5 rounded-2xl border border-[#E8E1D6] space-y-1 shadow-sm">
          <span className="text-[10px] text-navy-light font-bold uppercase tracking-wider block">Customer Enquiries</span>
          <span className="text-3xl font-extrabold text-royal block">{enquiries.length}</span>
        </div>
      </div>

      {/* Tabs Switcher Panel */}
      <div className="flex border-b border-[#E8E1D6] text-sm overflow-x-auto whitespace-nowrap">
        <button
          onClick={() => setActiveTab('products')}
          className={`pb-4 px-6 font-semibold uppercase tracking-wider border-b-2 transition ${
            activeTab === 'products' ? 'border-royal text-royal font-bold' : 'border-transparent text-navy-light hover:text-navy'
          }`}
        >
          Manage Products
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`pb-4 px-6 font-semibold uppercase tracking-wider border-b-2 transition ${
            activeTab === 'categories' ? 'border-royal text-royal font-bold' : 'border-transparent text-navy-light hover:text-navy'
          }`}
        >
          Manage Categories
        </button>
        <button
          onClick={() => setActiveTab('brands')}
          className={`pb-4 px-6 font-semibold uppercase tracking-wider border-b-2 transition ${
            activeTab === 'brands' ? 'border-royal text-royal font-bold' : 'border-transparent text-navy-light hover:text-navy'
          }`}
        >
          Manage Brands
        </button>
        <button
          onClick={() => setActiveTab('enquiries')}
          className={`pb-4 px-6 font-semibold uppercase tracking-wider border-b-2 transition ${
            activeTab === 'enquiries' ? 'border-royal text-royal font-bold' : 'border-transparent text-navy-light hover:text-navy'
          }`}
        >
          Customer Enquiries ({enquiries.filter(e => e.status === 'New').length} New)
        </button>
      </div>

      {/* Loader */}
      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-royal border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div>
          {/* TAB 1: PRODUCTS LIST */}
          {activeTab === 'products' && (() => {
            const filteredProducts = products.filter((prod) => {
              if (!productSearchQuery.trim()) return true;
              const query = productSearchQuery.toLowerCase();
              const name = prod.name ? prod.name.toLowerCase() : '';
              const category = prod.category?.name ? prod.category.name.toLowerCase() : '';
              const brand = prod.brand?.name ? prod.brand.name.toLowerCase() : '';
              return name.includes(query) || category.includes(query) || brand.includes(query);
            });

            return (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h3 className="text-lg font-bold text-navy uppercase tracking-wider">Products Database</h3>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-80">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={14} className="text-navy-light" />
                      </span>
                      <input
                        type="text"
                        value={productSearchQuery}
                        onChange={(e) => setProductSearchQuery(e.target.value)}
                        placeholder="Search products by name, category, or brand..."
                        className="input-field pl-9 pr-4 py-2 border-[#E8E1D6] focus:border-royal focus:ring-royal rounded-xl text-xs"
                      />
                    </div>
                    <button
                      onClick={handleOpenProductCreate}
                      className="btn-primary py-2.5 px-4 text-xs cursor-pointer shrink-0"
                    >
                      <PlusCircle size={15} />
                      <span>Add Product</span>
                    </button>
                  </div>
                </div>

                <div className="glass rounded-3xl border border-[#E8E1D6] overflow-hidden shadow-sm">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-offwhite-dark border-b border-[#E8E1D6] text-navy font-bold uppercase tracking-wider">
                        <th className="p-4">Product Name</th>
                        <th className="p-4">SKU</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Brand</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Availability</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="p-8 text-center text-navy-light font-bold bg-offwhite">No products found.</td>
                        </tr>
                      ) : (
                        filteredProducts.map((prod) => (
                          <tr key={prod._id} className="border-b border-[#E8E1D6] hover:bg-offwhite-dark/50 bg-white transition">
                          <td className="p-4 font-bold text-navy flex items-center gap-3">
                            <img src={prod.image} alt="" className="w-10 h-10 object-cover rounded-lg bg-offwhite border border-[#E8E1D6]" />
                            <span>{prod.name}</span>
                          </td>
                          <td className="p-4 text-navy-light font-mono">{prod.sku}</td>
                          <td className="p-4 text-navy-light font-medium">{prod.category?.name || 'Unmapped'}</td>
                          <td className="p-4 text-navy-light font-medium">{prod.brand?.name || 'Unmapped'}</td>
                          <td className="p-4 text-navy font-bold">₹{prod.price?.toLocaleString('en-IN') || 0}</td>
                          <td className="p-4">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              prod.availabilityStatus === 'In Stock' 
                                ? 'text-green-700 bg-green-50 border border-green-200' 
                                : 'text-rose-700 bg-rose-50 border border-rose-200'
                            }`}>
                              {prod.availabilityStatus || 'In Stock'}
                            </span>
                          </td>
                          <td className="p-4 font-semibold">
                            {prod.isActive ? (
                              <span className="text-green-700 bg-green-50 px-2 py-0.5 rounded-md border border-green-200">Active</span>
                            ) : (
                              <span className="text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">Inactive</span>
                            )}
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex justify-center items-center gap-2">
                              <button
                                onClick={() => handleOpenProductEdit(prod)}
                                className="p-2 text-royal hover:bg-offwhite-dark rounded-lg transition cursor-pointer"
                                title="Edit Product"
                              >
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(prod._id)}
                                className="p-2 text-rose-600 hover:bg-offwhite-dark rounded-lg transition cursor-pointer"
                                title="Delete Product"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            );
          })()}

          {/* TAB 2: CATEGORIES LIST */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-navy uppercase tracking-wider">Categories List</h3>
                <button
                  onClick={() => setCategoryModalOpen(true)}
                  className="btn-primary py-2.5 px-4 text-xs cursor-pointer"
                >
                  <PlusCircle size={15} />
                  <span>Create Category</span>
                </button>
              </div>
 
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((cat) => (
                  <div key={cat._id} className="glass p-4 rounded-2xl border border-[#E8E1D6] flex items-center gap-4 shadow-sm bg-white">
                    <img src={cat.image} alt="" className="w-12 h-12 object-cover rounded-xl bg-offwhite border border-[#E8E1D6]" />
                    <div>
                      <h4 className="text-navy text-sm font-bold truncate max-w-[150px]">{cat.name}</h4>
                      <span className="text-[10px] text-navy-light uppercase tracking-widest font-semibold block">Order: {cat.order}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: BRANDS LIST */}
          {activeTab === 'brands' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-navy uppercase tracking-wider">Brands List</h3>
                <button
                  onClick={() => setBrandModalOpen(true)}
                  className="btn-primary py-2.5 px-4 text-xs cursor-pointer"
                >
                  <PlusCircle size={15} />
                  <span>Create Brand</span>
                </button>
              </div>
 
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {brands.map((b) => (
                  <div key={b._id} className="glass p-4 rounded-2xl border border-[#E8E1D6] flex items-center gap-4 shadow-sm bg-white">
                    <img src={b.logo} alt="" className="w-10 h-10 object-cover rounded-full bg-offwhite border border-[#E8E1D6]" />
                    <div>
                      <h4 className="text-navy text-sm font-bold truncate">{b.name}</h4>
                      <span className="text-[9px] text-royal uppercase tracking-widest font-semibold block">Partner</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: ENQUIRIES LIST */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-navy uppercase tracking-wider">Customer Enquiries Database</h3>
 
              <div className="glass rounded-3xl border border-[#E8E1D6] overflow-hidden shadow-sm">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-offwhite-dark border-b border-[#E8E1D6] text-navy font-bold uppercase tracking-wider">
                      <th className="p-4">Date</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Message</th>
                      <th className="p-4">Interest Object</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-center">Change Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="p-8 text-center text-navy-light font-medium bg-offwhite">No customer inquiries submitted yet.</td>
                      </tr>
                    ) : (
                      enquiries.map((enq) => (
                        <tr key={enq._id} className="border-b border-[#E8E1D6] hover:bg-offwhite-dark/50 bg-white transition">
                          <td className="p-4 text-navy-light font-medium whitespace-nowrap">{new Date(enq.createdAt).toLocaleDateString()}</td>
                          <td className="p-4 space-y-1">
                            <span className="block font-bold text-navy">{enq.name}</span>
                            <span className="block text-navy font-mono text-[10px]">{enq.phone}</span>
                            <span className="block text-navy-light text-[10px]">{enq.email}</span>
                          </td>
                          <td className="p-4 text-navy max-w-xs truncate" title={enq.message}>{enq.message}</td>
                          <td className="p-4 font-semibold text-royal">
                            {enq.product ? (
                              <Link to={`/products/${enq.product.slug}`} className="hover:underline">
                                {enq.product.name}
                              </Link>
                            ) : (
                              <span className="text-navy-light">General Quote</span>
                            )}
                          </td>
                          <td className="p-4">{getStatusBadge(enq.status)}</td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => handleOpenEnquiryStatusModal(enq)}
                              className="text-[10px] font-bold tracking-wider uppercase bg-royal/10 hover:bg-royal/20 text-royal-dark border border-royal/20 px-3 py-1.5 rounded-lg transition cursor-pointer"
                            >
                              Update Status
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* 1. PRODUCT CRUD MODAL */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-navy-dark/30 backdrop-blur-sm" onClick={() => setProductModalOpen(false)} />
          
          <div className="relative w-full max-w-2xl bg-offwhite rounded-3xl border border-[#E8E1D6] p-6 md:p-8 max-h-[85vh] overflow-y-auto shadow-2xl z-10 space-y-6">
            <h3 className="text-xl font-bold text-navy">
              {editingProduct ? 'Edit Catalog Product' : 'Add New Product'}
            </h3>

            {/* Search Box to check existing products before adding */}
            {!editingProduct && (
              <div className="p-4 bg-offwhite-dark border border-[#E8E1D6] rounded-2xl space-y-3">
                <label className="block text-navy-light font-bold uppercase tracking-wider text-[10px]">
                  Check Existing Products
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={14} className="text-navy-light" />
                  </span>
                  <input
                    type="text"
                    value={modalSearchQuery}
                    onChange={(e) => setModalSearchQuery(e.target.value)}
                    placeholder="Search existing products before adding..."
                    className="input-field pl-9 pr-4 py-2 border-[#E8E1D6] focus:border-royal focus:ring-royal rounded-xl text-xs bg-white"
                  />
                </div>
                {modalSearchQuery.trim() && (
                  <div className="max-h-32 overflow-y-auto bg-white rounded-xl border border-[#E8E1D6] p-2 space-y-1 divide-y divide-[#E8E1D6]/40">
                    {products.filter(p => p.name.toLowerCase().includes(modalSearchQuery.toLowerCase())).length === 0 ? (
                      <p className="text-navy-light p-1 text-[11px]">No matching products found.</p>
                    ) : (
                      products
                        .filter(p => p.name.toLowerCase().includes(modalSearchQuery.toLowerCase()))
                        .map(p => (
                          <div key={p._id} className="p-1 flex justify-between items-center text-[11px] hover:bg-offwhite-dark/50 transition">
                            <span className="font-bold text-navy">{p.name}</span>
                            <span className="text-royal font-medium">{p.category?.name} - {p.brand?.name}</span>
                          </div>
                        ))
                    )}
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleProductSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Product Name *</label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                    placeholder="e.g. SmartLock Pro M1"
                    className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                    required
                  />
                  {products.some(
                    p => p.name.trim().toLowerCase() === productForm.name.trim().toLowerCase() && 
                         (!editingProduct || p._id !== editingProduct._id)
                  ) && (
                    <p className="text-rose-600 font-bold mt-1.5 text-[10px] leading-tight">
                      Product already exists. Consider editing the existing product instead.
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">SKU Reference *</label>
                  <input
                    type="text"
                    value={productForm.sku}
                    onChange={(e) => setProductForm({...productForm, sku: e.target.value})}
                    placeholder="e.g. SL-PRO-M1"
                    className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Price (INR) *</label>
                  <input
                    type="number"
                    value={productForm.price}
                    onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                    placeholder="e.g. 18999"
                    className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                    required
                  />
                </div>
                <div>
                  <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Availability Status *</label>
                  <select
                    value={productForm.availabilityStatus}
                    onChange={(e) => setProductForm({...productForm, availabilityStatus: e.target.value})}
                    className="input-field bg-white border-[#E8E1D6] focus:border-royal focus:ring-royal"
                    required
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Description *</label>
                <textarea
                  value={productForm.description}
                  onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                  placeholder="Detail the device integrations, hardware qualities, and compatibility protocols..."
                  rows="3"
                  className="input-field resize-none border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Category *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({...productForm, category: e.target.value})}
                    className="input-field bg-white border-[#E8E1D6] focus:border-royal focus:ring-royal"
                    required
                  >
                    {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Brand *</label>
                  <select
                    value={productForm.brand}
                    onChange={(e) => setProductForm({...productForm, brand: e.target.value})}
                    className="input-field bg-white border-[#E8E1D6] focus:border-royal focus:ring-royal"
                    required
                  >
                    {brands.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Tags (Comma-separated)</label>
                  <input
                    type="text"
                    value={productForm.tags}
                    onChange={(e) => setProductForm({...productForm, tags: e.target.value})}
                    placeholder="e.g. door lock, biometric, security"
                    className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  />
                </div>
                <div>
                  <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Features (Comma-separated)</label>
                  <input
                    type="text"
                    value={productForm.features}
                    onChange={(e) => setProductForm({...productForm, features: e.target.value})}
                    placeholder="e.g. Fingerprint Unlock, Auto Lock, Alexa support"
                    className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  />
                </div>
              </div>

              {/* Specifications rows */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-navy-light font-semibold uppercase tracking-wider">Specifications Checklist</label>
                  <button type="button" onClick={handleAddSpecRow} className="text-royal font-bold hover:underline flex items-center gap-1 cursor-pointer">
                    <Plus size={12} /> Add Spec
                  </button>
                </div>

                {productSpecs.map((spec, i) => (
                  <div key={i} className="flex gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Specification Key (e.g. Battery)"
                      value={spec.key}
                      onChange={(e) => handleSpecChange(i, 'key', e.target.value)}
                      className="input-field py-2 border-[#E8E1D6] focus:border-royal focus:ring-royal"
                    />
                    <input
                      type="text"
                      placeholder="Value (e.g. AA, 12 months)"
                      value={spec.value}
                      onChange={(e) => handleSpecChange(i, 'value', e.target.value)}
                      className="input-field py-2 border-[#E8E1D6] focus:border-royal focus:ring-royal"
                    />
                    <button type="button" onClick={() => handleRemoveSpecRow(i)} className="text-rose-600 hover:text-rose-800 p-1 cursor-pointer">
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              {/* Product Image URL input */}
              <div>
                <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Product Image URL *</label>
                <input
                  type="text"
                  value={productForm.image}
                  onChange={(e) => setProductForm({...productForm, image: e.target.value})}
                  placeholder="Paste Cloudinary image URL"
                  className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 btn-primary py-2.5 cursor-pointer bg-gradient-to-r from-navy to-royal text-white">
                  <Check size={16} />
                  <span>Save Product</span>
                </button>
                <button type="button" onClick={() => setProductModalOpen(false)} className="btn-secondary py-2.5 cursor-pointer border-[#E8E1D6] text-navy-light">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. CATEGORY CREATION MODAL */}
      {categoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-navy-dark/30 backdrop-blur-sm" onClick={() => setCategoryModalOpen(false)} />
          
          <div className="relative w-full max-w-md bg-offwhite rounded-3xl border border-[#E8E1D6] p-6 md:p-8 shadow-2xl z-10 space-y-6 text-xs">
            <h3 className="text-xl font-bold text-navy">Create Category</h3>

            <form onSubmit={handleCategorySubmit} className="space-y-4">
              <div>
                <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Category Name *</label>
                <input
                  type="text"
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})}
                  placeholder="e.g. Security Kits"
                  className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  required
                />
              </div>
              <div>
                <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Ordering Priority</label>
                <input
                  type="number"
                  value={categoryForm.order}
                  onChange={(e) => setCategoryForm({...categoryForm, order: e.target.value})}
                  placeholder="0"
                  className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                />
              </div>
              <div>
                <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Category Image *</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setCategoryFile(e.target.files[0])}
                  className="input-field bg-offwhite-dark border-[#E8E1D6] border-dashed"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 btn-primary py-2.5 cursor-pointer bg-gradient-to-r from-navy to-royal text-white">Create</button>
                <button type="button" onClick={() => setCategoryModalOpen(false)} className="btn-secondary py-2.5 cursor-pointer border-[#E8E1D6] text-navy-light">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. BRAND CREATION MODAL */}
      {brandModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-navy-dark/30 backdrop-blur-sm" onClick={() => setBrandModalOpen(false)} />
          
          <div className="relative w-full max-w-md bg-offwhite rounded-3xl border border-[#E8E1D6] p-6 md:p-8 shadow-2xl z-10 space-y-6 text-xs">
            <h3 className="text-xl font-bold text-navy">Create Brand</h3>

            <form onSubmit={handleBrandSubmit} className="space-y-4">
              <div>
                <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Brand Name *</label>
                <input
                  type="text"
                  value={brandForm.name}
                  onChange={(e) => setBrandForm({...brandForm, name: e.target.value})}
                  placeholder="e.g. Philips Hue"
                  className="input-field border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  required
                />
              </div>
              <div>
                <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Brand Logo Image *</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setBrandFile(e.target.files[0])}
                  className="input-field bg-offwhite-dark border-[#E8E1D6] border-dashed"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 btn-primary py-2.5 cursor-pointer bg-gradient-to-r from-navy to-royal text-white">Create</button>
                <button type="button" onClick={() => setBrandModalOpen(false)} className="btn-secondary py-2.5 cursor-pointer border-[#E8E1D6] text-navy-light">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. ENQUIRY STATUS EDIT MODAL */}
      {enquiryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-navy-dark/30 backdrop-blur-sm" onClick={() => setEnquiryModalOpen(false)} />
          
          <div className="relative w-full max-w-md bg-offwhite rounded-3xl border border-[#E8E1D6] p-6 md:p-8 shadow-2xl z-10 space-y-6 text-xs text-left">
            <h3 className="text-xl font-bold text-navy">Update Enquiry Status</h3>

            <form onSubmit={handleEnquiryStatusSubmit} className="space-y-4">
              <div className="bg-white/40 border border-[#E8E1D6] p-4 rounded-xl space-y-1.5 text-left">
                <p className="text-navy font-bold text-xs">Customer: {selectedEnquiry?.name}</p>
                <p className="text-navy-light text-[11px]">Email: {selectedEnquiry?.email}</p>
                {selectedEnquiry?.product && (
                  <p className="text-royal font-bold text-[10px]">
                    Product: {selectedEnquiry?.product.name}
                  </p>
                )}
                <p className="text-navy-light/80 italic text-[11px]">
                  "{selectedEnquiry?.message}"
                </p>
              </div>

              <div>
                <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Request Status *</label>
                <select
                  value={enquiryStatus}
                  onChange={(e) => setEnquiryStatus(e.target.value)}
                  className="input-field bg-white border-[#E8E1D6] focus:border-royal focus:ring-royal"
                  required
                >
                  <option value="Pending">Pending</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Accepted">Accepted / Approved</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div>
                <label className="block text-navy-light font-semibold uppercase tracking-wider mb-2">Remarks / Message to Customer</label>
                <textarea
                  value={adminMessage}
                  onChange={(e) => setAdminMessage(e.target.value)}
                  placeholder="e.g. Your request has been approved. Our installation engineers will contact you shortly to schedule an onsite technology review."
                  rows="4"
                  className="input-field resize-none border-[#E8E1D6] focus:border-royal focus:ring-royal"
                />
                <p className="text-navy-light/60 mt-1 text-[10px]">
                  Note: Updating status to Accepted or Rejected will send an email notification to the customer.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 btn-primary py-2.5 cursor-pointer bg-gradient-to-r from-navy to-royal text-white">
                  Update Request
                </button>
                <button type="button" onClick={() => setEnquiryModalOpen(false)} className="btn-secondary py-2.5 cursor-pointer border-[#E8E1D6] text-navy-light">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
