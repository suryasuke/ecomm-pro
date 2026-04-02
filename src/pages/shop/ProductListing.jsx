import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { useToast } from '../../components/common/ToastNotification';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { categories } from '../../data/mockData';
import { ProductCard } from '../../components/shop/ProductCard';
import { PaginationUI } from '../../components/common/PaginationUI';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { useAdmin } from '../../context/AdminContext';
import '../../styles/ProductListing.css';

export const ProductListing = () => {
  const { products } = useAdmin();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const { addToast } = useToast();
  const categoryParams = searchParams.get('category');
  
  const [activeCategory, setActiveCategory] = useState(categoryParams || 'All');
  const [sortParam, setSortParam] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(1000); // Max allowed price filter
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const itemsPerPage = 6;

  // Handle redirect messages (e.g. from ProtectedRoute)
  useEffect(() => {
    if (location.state?.message) {
      addToast(location.state.message, 'warning');
      // Clear state to prevent toast repeating on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location, addToast]);

  // Sync category param with active state
  useEffect(() => {
    setActiveCategory(categoryParams || 'All');
    setCurrentPage(1); // Reset page on category change
  }, [categoryParams]);

  // Handle filtering and sorting
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Filter by Category
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }
    
    // Filter by Price
    result = result.filter(p => p.price <= maxPrice);

    // Sort
    switch (sortParam) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default: // 'featured' -> roughly mapped to reviews count here
        result.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return result;
  }, [activeCategory, sortParam, maxPrice, products]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const currentData = filteredAndSortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleCategoryClick = (cat) => {
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="listing-container">
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          ...(activeCategory !== 'All' ? [{ label: activeCategory, href: '#' }] : [])
        ]} 
        className="mb-8"
      />

      <div className="listing-layout">
        {/* Sidebar Filters */}
        <div className={`sidebar-filters ${isFilterOpen ? 'active' : ''}`}>
          <div className="filter-card">
            <div className="filter-header">
              <Filter className="w-5 h-5 text-red-600" />
              <span>Filters</span>
              <button 
                className="filter-close-btn hidden-desktop"
                onClick={() => setIsFilterOpen(false)}
              >
                &times;
              </button>
            </div>
            
            <h3 className="filter-title">Categories</h3>
            <ul className="filter-list">
              <li>
                <button 
                  onClick={() => handleCategoryClick('All')}
                  className={`filter-btn ${activeCategory === 'All' ? 'active' : ''}`}
                >
                  <span>All Products</span>
                </button>
              </li>
              {categories.map(cat => (
                <li key={cat.id}>
                  <button 
                    onClick={() => handleCategoryClick(cat.name)}
                    className={`filter-btn ${activeCategory === cat.name ? 'active' : ''}`}
                  >
                    <span>{cat.name}</span>
                  </button>
                </li>
              ))}
            </ul>

            <h3 className="filter-title">Price Range</h3>
            <div className="price-range-wrapper">
              <input 
                type="range" 
                className="price-slider" 
                min="0" 
                max="1000"
                step="50"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(Number(e.target.value));
                  setCurrentPage(1);
                }}
              />
              <div className="price-labels">
                <span>$0</span>
                <span>${maxPrice}{maxPrice >= 1000 ? '+' : ''}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="listing-main">
          {/* Toolbar */}
          <div className="toolbar">
            <div className="toolbar-left">
              <button 
                className="mobile-filter-toggle btn-ghost hidden-desktop"
                onClick={() => setIsFilterOpen(true)}
              >
                <Filter className="w-4 h-4" /> Filters
              </button>
              <p className="results-count">
                Showing <span>{filteredAndSortedProducts.length}</span> results
                {activeCategory !== 'All' && <span className="hidden-mobile"> for "<span>{activeCategory}</span>"</span>}
              </p>
            </div>

            <div className="sort-wrapper">
              <label className="sort-label"><SlidersHorizontal className="w-4 h-4" /> Sort by:</label>
              <select 
                value={sortParam}
                onChange={(e) => setSortParam(e.target.value)}
                className="sort-select"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          <div className="listing-grid">
            {currentData.length > 0 ? (
              currentData.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="no-results">
                <Filter className="no-results-icon" />
                <p className="no-results-title">No products found</p>
                <p className="no-results-desc">Try adjusting your category or filters to find what you're looking for.</p>
                <button 
                  onClick={() => handleCategoryClick('All')}
                  className="btn-clear-filters"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center">
               <PaginationUI 
                 currentPage={currentPage}
                 totalPages={totalPages}
                 onPageChange={setCurrentPage}
               />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
