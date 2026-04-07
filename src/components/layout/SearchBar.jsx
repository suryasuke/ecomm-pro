import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Loader2 } from 'lucide-react';

export const SearchBar = ({ mobile }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  // Search-as-you-type with backend API
  useEffect(() => {
    const fetchResults = async () => {
      if (query.trim().length > 0) {
        setLoading(true);
        try {
          const response = await fetch(`http://localhost:5000/api/products?q=${encodeURIComponent(query)}`);
          if (response.ok) {
            const data = await response.json();
            setResults(data); // Show ALL matches as requested
            setIsOpen(true);
          }
        } catch (error) {
          console.error("Search fetch failed:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setResults([]);
        setIsOpen(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      fetchResults();
    }, 300); // 300ms debounce

    return () => clearTimeout(debounceTimer);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (productId) => {
    setQuery('');
    setIsOpen(false);
    navigate(`/product/${productId}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() && results.length > 0) {
      handleSelect(results[0].id);
    }
  };

  return (
    <div ref={wrapperRef} className={`search-wrapper ${mobile ? 'search-wrapper-mobile' : 'search-wrapper-desktop'}`}>
      <form onSubmit={handleSubmit} className="search-input-form relative">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..." 
          className="search-input"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
          {loading && <Loader2 className="w-4 h-4 animate-spin text-gray-400" />}
          <button type="submit" className="search-icon-btn">
            <Search className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* Dropdown Results */}
      {isOpen && (results.length > 0 || loading) && (
        <div className="search-results-dropdown shadow-2xl border border-gray-100 rounded-xl overflow-hidden mt-2">
          {loading ? (
            <div className="p-4 text-center text-gray-400">
              <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
              <p className="text-sm">Searching for matches...</p>
            </div>
          ) : (
            <ul className="search-results-list max-h-[400px] overflow-y-auto">
              <div className="dropdown-header-sm px-4 py-2 bg-gray-50 border-b border-gray-100">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Found {results.length} Matches
                </span>
              </div>
              {results.map((product) => (
                <li key={product.id} className="border-b border-gray-50 last:border-0">
                  <button
                    onClick={() => handleSelect(product.id)}
                    className="search-result-item hover:bg-red-50/30 transition-colors w-full text-left p-3 flex items-center gap-4"
                  >
                    <div className="search-result-thumb w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="search-result-info flex-1 min-w-0">
                      <p className="search-result-name font-semibold text-gray-900 truncate">{product.name}</p>
                      <p className="search-result-cat text-xs text-gray-500">{product.category}</p>
                    </div>
                    <span className="search-result-price font-bold text-primary">₹{product.price.toFixed(2)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      
      {isOpen && !loading && query.trim() && results.length === 0 && (
        <div className="search-results-dropdown shadow-xl border border-gray-100 rounded-xl mt-2">
          <div className="search-no-results p-8 text-center">
            <Search className="w-8 h-8 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-900 font-semibold">No products found</p>
            <p className="text-sm text-gray-500 mt-1">We couldn't find any matches for "{query}"</p>
          </div>
        </div>
      )}
    </div>
  );
};
