import React from 'react';
import { Star, StarHalf } from 'lucide-react';
import '../../styles/Common.css';

export const RatingStars = ({ rating, reviews, className = '' }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className={`rating-container ${className}`}>
      <div style={{ display: 'flex' }}>
        {[...Array(5)].map((_, i) => {
          if (i < fullStars) {
            return <Star key={i} className="star-icon filled" />;
          }
          if (i === fullStars && hasHalfStar) {
            return <StarHalf key={i} className="star-icon filled" />;
          }
          return <Star key={i} className="star-icon empty" />;
        })}
      </div>
      {reviews !== undefined && (
        <span className="rating-count">({reviews})</span>
      )}
    </div>
  );
};
