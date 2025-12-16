import React from 'react';
import GemCard from './GemCard';

function GemList({ gems, onDelete, onAddToCart, actions }) {
  if (gems.length === 0) {
    return <p>Нічого не знайдено або ваша колекція порожня.</p>;
  }

  return (
    <div id="gems-container" className="cards">
      {gems.map(gem => (
        <GemCard
          key={gem.id}
          gem={gem}
          onDelete={onDelete ? () => onDelete(gem.id, gem.name) : undefined}
          onAddToCart={onAddToCart}
          actions={actions}
        />
      ))}
    </div>
  );
}

export default GemList;
