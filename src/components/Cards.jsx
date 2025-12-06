import React from 'react';
import './Cards.css';

const Cards = ({ children, imageSrc, imageAlt, className }) => {
  return (
    <div className={`card ${className || ''}`} >
      {imageSrc && (
        <img src={imageSrc} className="card-img-top" alt={imageAlt || 'Card image'} />
      )}
      <div className="card-body">
        {children}
      </div>
    </div>
  );
};

export default Cards;