import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { fetchGemById } from '../api/api';
import PrimaryButton from './PrimaryButton';
import Loader from './Loader';

const ItemPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [gem, setGem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadGem = async () => {
            setLoading(true);
            try {
                const data = await fetchGemById(id);
                setGem(data);
            } catch (error) {
                console.error("Failed to load gem", error);
            } finally {
                setLoading(false);
            }
        };
        loadGem();
    }, [id]);

    const [selectedCut, setSelectedCut] = useState('');

    useEffect(() => {
        if (gem) {
            setSelectedCut(gem.cut || 'Round');
        }
    }, [gem]);

    const cutOptions = [
        { value: "Round", label: "Round (Кругле)" },
        { value: "Oval", label: "Oval (Овальне)" },
        { value: "Emerald", label: "Emerald (Смарагдове)" },
        { value: "Pear", label: "Pear (Груша)" },
        { value: "Marquise", label: "Marquise (Маркіз)" }
    ];

    const handleAddToCart = () => {
        if (gem) {
            dispatch(addToCart({ ...gem, selectedCut }));
            alert(`${gem.name} (Гравіювання: ${selectedCut}) додано до кошика!`);
        }
    };

    if (loading) return <Loader />;

    if (!gem) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <h2>Камінь не знайдено</h2>
                <PrimaryButton onClick={() => navigate('/catalog')}>Повернутися до каталогу</PrimaryButton>
            </div>
        );
    }

    return (
        <div className="item-page" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <PrimaryButton onClick={() => navigate('/catalog')} style={{ marginBottom: '20px' }}>
                &larr; Повернутися до каталогу
            </PrimaryButton>

            <div className="item-details" style={{
                background: 'white',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}>
             
                {gem.image ? (
                    <img
                        src={gem.image}
                        alt={gem.name}
                        style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }}
                    />
                ) : (
                    <div style={{ width: '100%', height: '200px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <p>Зображення відсутнє</p>
                    </div>
                )}

                <div style={{ padding: '30px', width: '100%', boxSizing: 'border-box' }}>
                    <h1 style={{ marginTop: 0 }}>{gem.name}</h1>
                    <p style={{ fontSize: '1.2rem', color: '#555' }}>{gem.description || gem.desc}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '20px', flexWrap: 'wrap', gap: '20px' }}>
                        <div style={{ fontSize: '1.1rem' }}>
                            <p style={{ margin: '5px 0' }}><strong>Вага:</strong> {gem.carats} карат</p>
                            
                            <div style={{ marginTop: '10px' }}>
                                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Оберіть гравіювання:</label>
                                <select
                                    value={selectedCut}
                                    onChange={(e) => setSelectedCut(e.target.value)}
                                    style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem', width: '200px' }}
                                >
                                    {cutOptions.map(opt => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2c5282' }}>
                                ${gem.price}
                            </div>
                            <PrimaryButton onClick={handleAddToCart}>
                                Додати до кошика
                            </PrimaryButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemPage;
