import React from 'react';
import './Card.css';

const Card = ({
    children,
    variant = 'default',
    hover = false,
    className = '',
    ...props
}) => {
    const baseClass = 'card';
    const variantClass = variant === 'glass' ? 'card-glass' : 'card';
    const hoverClass = hover ? 'card-hover' : '';

    return (
        <div
            className={`${variantClass} ${hoverClass} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
