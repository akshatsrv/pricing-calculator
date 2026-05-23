'use client';
import { useState } from 'react';
import { useApp } from '../AppContext';
import { fmt, generateWhatsAppQuote } from '../../lib/utils';
import { showToast } from '../Toast';
import { Modal } from '../Modal';

export default function ProductLibraryPage() {
  const { state, dispatch } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = state.products || [];
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const deleteProduct = (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      dispatch({ type: 'DELETE_PRODUCT', id });
      showToast('Product deleted');
    }
  };

  const duplicateProduct = (id) => {
    dispatch({ type: 'DUPLICATE_PRODUCT', id });
    showToast('Product duplicated');
  };

  const shareQuote = (p) => {
    const text = generateWhatsAppQuote(p);
    navigator.clipboard.writeText(text);
    showToast('Quote copied to clipboard');
  };

  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))];

  return (
    <div>
      <div className="page-title">Product Library</div>
      <div className="page-desc">Manage your saved products and variants. Quickly generate quotes for customers.</div>

      <div className="search-bar">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search products..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select 
          className="filter-select"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📚</div>
              <div className="empty-state-title">No products found</div>
              <div className="empty-state-desc">Saved products from your calculators will appear here.</div>
            </div>
          ) : (
            <div className="product-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th className="r">Cost</th>
                    <th className="r">Selling</th>
                    <th className="r">Margin</th>
                    <th className="r">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map(p => {
                    const profit = p.sellingPrice - p.totalCost;
                    const marginPct = p.sellingPrice > 0 ? (profit / p.sellingPrice) * 100 : 0;
                    return (
                      <tr key={p.id}>
                        <td>
                          <div style={{ fontWeight: 600 }}>{p.name}</div>
                          <div style={{ fontSize: 10, color: '#888' }}>{new Date(p.createdAt).toLocaleDateString()}</div>
                        </td>
                        <td><span className="badge b-l">{p.category || 'General'}</span></td>
                        <td className="r">{fmt(p.totalCost)}</td>
                        <td className="r" style={{ fontWeight: 600 }}>{fmt(p.sellingPrice)}</td>
                        <td className="r">
                          <span style={{ color: marginPct >= 40 ? '#27ae60' : marginPct >= 20 ? '#e67e22' : '#c0392b' }}>
                            {marginPct.toFixed(1)}%
                          </span>
                        </td>
                        <td className="r">
                          <div className="product-actions" style={{ justifyContent: 'flex-end', gap: 8 }}>
                            <button className="btn-icon" title="Copy Quote" onClick={() => shareQuote(p)}>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                            </button>
                            <button className="btn-icon" title="Duplicate" onClick={() => duplicateProduct(p.id)}>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                            </button>
                            <button className="btn-rm" title="Delete" onClick={() => deleteProduct(p.id)}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
