import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { selectCartItems, selectCartTotal, removeFromCart, updateQuantity } from '../redux/cartSlice';
import PrimaryButton from './PrimaryButton';

const CartPage = () => {
    const items = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const dispatch = useDispatch();

    const handleQuantityChange = (id, newQuantity) => {
        if (newQuantity < 1) return;
        dispatch(updateQuantity({ cartId: id, quantity: newQuantity }));
    };

    const handleRemove = (id) => {
        if (window.confirm('Видалити цей товар з кошика?')) {
            dispatch(removeFromCart(id));
        }
    };

    if (items.length === 0) {
        return (
            <div className="cart-page" style={{ textAlign: 'center', padding: '2rem' }}>
                <h2>Ваш кошик порожній</h2>
                <NavLink to="/catalog">
                    <PrimaryButton>Перейти до каталогу</PrimaryButton>
                </NavLink>
            </div>
        );
    }

    return (
        <div className="cart-page" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h2>Кошик</h2>
            <div className="cart-items">
                {items.map(item => (
                    <div key={item.cartId} className="cart-item" style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '15px',
                        marginBottom: '15px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '20px'
                    }}>
                        <div style={{ flex: '1' }}>
                            <h3 style={{ margin: '0 0 5px' }}>{item.name}</h3>
                            <p style={{ margin: 0, color: '#666' }}>
                                Гравіювання: {item.selectedCut || item.cut || 'Не вказано'}
                            </p>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <button
                                onClick={() => handleQuantityChange(item.cartId, item.quantity - 1)}
                                style={{ width: '30px', height: '30px' }}
                            >-</button>
                            <span style={{ fontSize: '1.2em', fontWeight: 'bold' }}>{item.quantity}</span>
                            <button
                                onClick={() => handleQuantityChange(item.cartId, item.quantity + 1)}
                                style={{ width: '30px', height: '30px' }}
                            >+</button>
                        </div>

                        <div style={{ textAlign: 'right', minWidth: '100px' }}>
                            <p style={{ margin: 0 }}>${item.price} / шт</p>
                            <p style={{ margin: 0, fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</p>
                        </div>

                        <button
                            className="remove-btn"
                            onClick={() => handleRemove(item.cartId)}
                            style={{ background: 'transparent', border: 'none', color: 'red', cursor: 'pointer', fontSize: '20px' }}
                        >
                            🗑️
                        </button>
                    </div>
                ))}
            </div>

            <div className="cart-summary" style={{ marginTop: '20px', textAlign: 'right', borderTop: '2px solid #eee', paddingTop: '20px' }}>
                <h3>Загальна сума: ${total.toFixed(2)}</h3>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
                    <NavLink to="/catalog">
                        <button className="secondary-btn" style={{ padding: '10px 20px', cursor: 'pointer' }}>Назад до каталогу</button>
                    </NavLink>
                    <PrimaryButton>Оформити замовлення</PrimaryButton>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
