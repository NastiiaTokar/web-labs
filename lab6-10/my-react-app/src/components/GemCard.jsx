import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function GemCard({ gem, onDelete, onAddToCart, actions = { view: true, edit: false, delete: false, addToCart: false } }) {
  const [selectedCut, setSelectedCut] = useState(gem.cut || 'Round');

  const cutOptions = [
    { value: "Round", label: "Round (Кругле)" },
    { value: "Oval", label: "Oval (Овальне)" },
    { value: "Emerald", label: "Emerald (Смарагдове)" },
    { value: "Pear", label: "Pear (Груша)" },
    { value: "Marquise", label: "Marquise (Маркіз)" }
  ];

  const handleAddToCart = () => {
    onAddToCart({ ...gem, selectedCut });
  };

  return (
    <div className="card">
      <Link to={`/catalog/${gem.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        {gem.image && <img src={gem.image} alt={gem.name} />}
        <h3>{gem.name}</h3>
        <p>{gem.desc}</p>
        <p><b>Гранування:</b> {gem.cut || 'Не вказано'}</p>
        <p><b>Карати:</b> {gem.carats}</p>
        <p><b>Ціна:</b> ${gem.price.toFixed(2)}</p>
      </Link>

      <div className="actions" style={{ flexDirection: 'column', gap: '10px' }}>
        {actions.addToCart && (
          <div style={{ marginBottom: '5px' }}>
            <label style={{ display: 'block', fontSize: '0.9em', marginBottom: '3px' }}>Оберіть гравіювання:</label>
            <select
              value={selectedCut}
              onChange={(e) => setSelectedCut(e.target.value)}
              style={{ width: '100%', padding: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
            >
              {cutOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        )}

        <div className="row-actions" style={{ display: 'flex', gap: '10px', width: '100%' }}>
          {actions.view && (
            <Link to={`/catalog/${gem.id}`} className="view-more" style={{ textDecoration: 'none', flexGrow: 1 }}>
              <button style={{ width: '100%', background: '#48bb78', color: 'white' }}>Детальніше</button>
            </Link>
          )}

          {actions.edit && (
            <Link to={`/edit/${gem.id}`} className="edit-link" style={{ textDecoration: 'none', flexGrow: 1 }}>
              <button style={{ width: '100%', background: '#4299e1', color: 'white' }}>Редагувати</button>
            </Link>
          )}

          {actions.delete && (
            <button
              className="remove"
              onClick={onDelete}
              style={{ flexGrow: 1, background: '#fc8181', color: 'white' }}
            >
              Видалити
            </button>
          )}
        </div>

        {actions.addToCart && (
          <button
            className="add-to-cart"
            onClick={handleAddToCart}
            style={{ width: '100%', background: '#ed8936', color: 'white', marginTop: '5px' }}
          >
            В кошик
          </button>
        )}
      </div>
    </div>
  );
}

export default GemCard;
