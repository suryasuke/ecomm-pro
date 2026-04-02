import React from 'react';
import '../../styles/Common.css';

export const SkeletonLoader = ({ className = '' }) => {
  return (
    <div className={`skeleton-pulse ${className}`} />
  );
};

export const ProductCardSkeleton = () => {
  return (
    <div className="product-card-skeleton">
      <SkeletonLoader className="skeleton-image" />
      <SkeletonLoader className="skeleton-title" />
      <SkeletonLoader className="skeleton-text" />
      <div className="skeleton-footer">
        <SkeletonLoader className="skeleton-price" />
        <SkeletonLoader className="skeleton-button" />
      </div>
    </div>
  );
};
