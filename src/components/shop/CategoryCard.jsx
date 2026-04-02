import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/CategoryCard.css';

export const CategoryCard = ({ category }) => {
  return (
    <Link 
      to={`/products?category=${category.name}`}
      className="category-card"
    >
      <img 
        src={category.image} 
        alt={category.name} 
        className="category-image" 
        loading="lazy"
      />
      <div className="category-overlay" />
      <div className="category-content">
        <h3 className="category-title">
          {category.name}
        </h3>
        <span className="category-btn">
          Shop Now
        </span>
      </div>
    </Link>
  );
};
