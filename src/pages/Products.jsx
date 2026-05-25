import { useState, useEffect } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { FaPlus, FaEye, FaPencil, FaRegTrashCan, FaMagnifyingGlass, FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [productsPerPage, setProductsPerPage] = useState(10);
  
  // Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('view'); // 'view' | 'add' | 'edit'
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Delete Confirmation Modal State
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  
  // Form State untuk Add/Edit
  const [formData, setFormData] = useState({ title: '', price: '', category: '' });

  // Fetching Data (List & Search)
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const skip = (currentPage - 1) * productsPerPage;
        const baseUrl = search 
          ? `https://dummyjson.com/products/search?q=${search}&`
          : 'https://dummyjson.com/products?';
        const url = `${baseUrl}limit=${productsPerPage}&skip=${skip}`;
        const res = await fetch(url);
        const data = await res.json();
        setProducts(data.products || []);
        setTotalProducts(data.total || 0);
      } catch (err) {
        console.error("Gagal memuat produk", err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchProducts();
    }, 400); // Debounce search

    return () => clearTimeout(delayDebounce);
  }, [search, currentPage, productsPerPage]);

  // Handle CRUD Actions
  const openModal = (type, product = null) => {
    setModalType(type);
    setSelectedProduct(product);
    if (product && (type === 'edit')) {
      setFormData({ title: product.title, price: product.price, category: product.category });
    } else {
      setFormData({ title: '', price: '', category: '' });
    }
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (modalType === 'add') {
      // POST API simulation
      const res = await fetch('https://dummyjson.com/products/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setProducts([data, ...products]); // Unshift ke UI lokal
    } else if (modalType === 'edit') {
      // PUT API simulation
      const res = await fetch(`https://dummyjson.com/products/${selectedProduct.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setProducts(products.map(p => p.id === selectedProduct.id ? { ...p, ...data } : p));
    }
    setModalOpen(false);
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;

    // API call to delete
    await fetch(`https://dummyjson.com/products/${productToDelete.id}`, { method: 'DELETE' });
    // Update UI
    setProducts(products.filter(p => p.id !== productToDelete.id));

    setDeleteModalOpen(false);
    setProductToDelete(null);
  };

  const handlePerPageChange = (e) => {
    setProductsPerPage(Number(e.target.value));
    setCurrentPage(1); // Reset to first page
  };

  // Helper to generate page numbers for pagination with ellipsis
  const getPageNumbers = () => {
    const totalPages = Math.ceil(totalProducts / productsPerPage);
    if (totalPages <= 1) return [];

    const pages = new Set();
    pages.add(1); // Always show first page
    pages.add(totalPages); // Always show last page

    // Add current page and its direct neighbors
    if (currentPage > 1) pages.add(currentPage - 1);
    pages.add(currentPage);
    if (currentPage < totalPages) pages.add(currentPage + 1);

    const result = Array.from(pages).sort((a, b) => a - b);
    const finalPages = [];
    let lastPage = 0;
    for (const page of result) {
      if (lastPage !== 0 && page - lastPage > 1) {
        finalPages.push('...');
      }
      finalPages.push(page);
      lastPage = page;
    }
    return finalPages;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Product Management</h2>
        <Button variant="primary" onClick={() => openModal('add')}><FaPlus /> Add Product</Button>
      </div>

      {/* Search Bar */}
      <div className="max-w-md bg-white rounded-md">
        <Input 
          placeholder="Search product by title..." 
          icon={<FaMagnifyingGlass />}
          value={search} 
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); // Reset to first page on new search
          }} 
        />
      </div>

      {/* Product List Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-500">Loading products...</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="p-4 text-sm font-semibold text-gray-600">Title</th>
                <th className="p-4 text-sm font-semibold text-gray-600">Category</th>
                <th className="p-4 text-sm font-semibold text-gray-600">Price</th>
                <th className="p-4 text-sm font-semibold text-gray-600 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm font-medium text-gray-900">{product.title}</td>
                  <td className="p-4 text-sm text-gray-500 capitalize">{product.category}</td>
                  <td className="p-4 text-sm font-semibold text-gray-700">${product.price}</td>
                  <td className="p-4 flex justify-center gap-2">
                    <Button variant="secondary" onClick={() => openModal('view', product)}><FaEye /> View</Button>
                    <Button variant="primary" onClick={() => openModal('edit', product)}><FaPencil /> Edit</Button>
                    <Button variant="danger" onClick={() => handleDeleteClick(product)}><FaRegTrashCan /> Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {/* Pagination Controls */}
        {!loading && totalProducts > productsPerPage && (
          <div className="flex flex-col sm:flex-row justify-between items-center p-4 border-t border-gray-200 gap-4">
            {/* Left side: Per page selector and info */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Rows per page:</span>
              <select
                value={productsPerPage}
                onChange={handlePerPageChange}
                className="bg-white border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={100}>100</option>
              </select>
              <span className="text-sm text-gray-600 hidden md:inline-block">
                Showing {((currentPage - 1) * productsPerPage) + 1} to {Math.min(currentPage * productsPerPage, totalProducts)} of {totalProducts} results
              </span>
            </div>

            {/* Right side: Pagination buttons */}
            <div className="flex items-center gap-1">
              <Button
                onClick={() => setCurrentPage(p => p - 1)}
                disabled={currentPage === 1}
                variant="secondary"
                className="p-2 w-10 h-10 flex items-center justify-center"
              >
                <FaChevronLeft />
              </Button>
              {getPageNumbers().map((page, index) =>
                typeof page === 'number' ? (
                  <Button
                    key={index}
                    onClick={() => setCurrentPage(page)}
                    variant={currentPage === page ? 'primaryOutline' : 'secondaryOutline'}
                    className="px-3 py-1 w-10 h-10 flex items-center justify-center text-sm"
                  >
                    {page}
                  </Button>
                ) : (
                  <span key={index} className="px-2 py-1 text-sm text-gray-500 w-10 h-10 flex items-center justify-center">
                    {page}
                  </span>
                )
              )}
              <Button
                onClick={() => setCurrentPage(p => p + 1)}
                disabled={currentPage * productsPerPage >= totalProducts}
                variant="secondary"
                className="p-2 w-10 h-10 flex items-center justify-center"
              >
                <FaChevronRight />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* CRUD Modal */}
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title={modalType === 'view' ? 'Product Detail' : modalType === 'edit' ? 'Edit Product' : 'Add New Product'}
      >
        {modalType === 'view' ? (
          <div className="space-y-3">
            <img src={selectedProduct?.thumbnail} alt={selectedProduct?.title} className="w-full h-48 object-cover rounded-md bg-gray-100" />
            <h4 className="text-xl font-bold">{selectedProduct?.title}</h4>
            <p className="text-sm text-gray-600">{selectedProduct?.description}</p>
            <div className="flex justify-between border-t pt-2">
              <span className="font-semibold">Price: ${selectedProduct?.price}</span>
              <span className="text-sm text-gray-500 uppercase">{selectedProduct?.brand}</span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <Input label="Product Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
            <Input label="Category" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required />
            <Input label="Price ($)" type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Save Changes</Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Deletion"
      >
        <div className="space-y-4">
          <p>Are you sure you want to delete the product "<strong>{productToDelete?.title}</strong>"? This action cannot be undone.</p>
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="secondary" onClick={() => setDeleteModalOpen(false)}>Cancel</Button>
            <Button type="button" variant="danger" onClick={confirmDelete}>Delete</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}