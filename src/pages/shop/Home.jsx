import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { categories } from '../../data/mockData';
import { useAdmin } from '../../context/AdminContext';
import { ProductCard } from '../../components/shop/ProductCard';
import { CategoryCard } from '../../components/shop/CategoryCard';
import { ProductCardSkeleton } from '../../components/common/SkeletonLoader';
import '../../styles/Home.css';

export const Home = () => {
  const { products } = useAdmin();
  const [loading, setLoading] = useState(true);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    // Simulate API fetch delay
    setLoading(true);
    const timer = setTimeout(() => {
      // Pick top rated products as featured
      const sorted = [...products].sort((a, b) => b.rating - a.rating);
      setFeaturedProducts(sorted.slice(0, 4));
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, [products]);

  const features = [
    { icon: <Truck className="feature-icon" />, title: "Free Shipping", description: "On orders over $50" },
    { icon: <ShieldCheck className="feature-icon" />, title: "Secure Payment", description: "100% secure checkout" },
    { icon: <RefreshCw className="feature-icon" />, title: "Easy Returns", description: "30-day return policy" },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
          />
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            Redefine Your <br className="hide-mobile-lg"/> 
            <span>Everyday Style.</span>
          </h1>
          <p className="hero-subtitle">
            Discover our curated collection of premium products. Quality, aesthetics, and functionality merged into one.
          </p>
          <div>
            <Link 
              to="/products"
              className="btn btn-primary btn-lg"
            >
              Shop Collection <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="features-section">
        <div className="container" style={{ padding: '2.5rem 0' }}>
          <div className="features-grid">
            {features.map((feature, idx) => (
              <div key={idx} className="feature-item">
                <div className="feature-icon-box">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding container">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <div className="underline-decoration"></div>
        </div>
        <div className="grid-4">
          {categories.map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding featured-section">
        <div className="container">
          <div className="featured-header">
            <div>
              <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TrendingUp className="w-8 h-8 text-red-600" />
                Featured Picks
              </h2>
              <div className="underline-decoration" style={{ margin: '0.5rem 0 0 0' }}></div>
            </div>
            <Link to="/products" className="all-products-link">
              View All <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid-featured">
            {loading ? (
              [...Array(4)].map((_, i) => <ProductCardSkeleton key={i} />)
            ) : (
              featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
          <div className="mobile-view-all">
            <Link to="/products" className="btn btn-outline-primary btn-md">
              View All Products
            </Link>
          </div>
        </div>
      </section>
      
    </div>
  );
};
