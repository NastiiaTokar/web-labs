import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import Controls from './Controls';
import GemList from './GemList';
import Loader from './Loader';
import { fetchGems } from '../api/api';
import { useGems } from '../context/GemContext';

const CatalogPage = () => {
    const { deleteGem } = useGems();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [gems, setGems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();

    const initialFilters = {
        search: searchParams.get('search') || '',
        type: searchParams.get('type') || '',
        sortBy: searchParams.get('sortBy') || ''
    };

    const [filters, setFilters] = useState(initialFilters);

    useEffect(() => {
        const loadGems = async () => {
            setLoading(true);
            try {
                const data = await fetchGems(filters);
                setGems(data);
            } catch (error) {
                console.error("Failed to load gems", error);
            } finally {
                setLoading(false);
            }
        };

        loadGems();

        const params = {};
        if (filters.search) params.search = filters.search;
        if (filters.type) params.type = filters.type;
        if (filters.sortBy) params.sortBy = filters.sortBy;
        setSearchParams(params);

    }, [filters, setSearchParams]);

    const handleFilterChange = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    };

    const handleDelete = async (id, name) => {
        if (window.confirm(`Видалити ${name}?`)) {
            try {
                await deleteGem(id); 
                setGems(prev => prev.filter(gem => gem.id !== id)); 
            } catch (error) {
                alert('Помилка видалення');
            }
        }
    };

    return (
        <div className="catalog-page">
            <h1 style={{ textAlign: 'center' }}>Каталог</h1>

            <Controls
                onFilterChange={handleFilterChange}
                gems={gems}
                showTypeFilter={true}
                initialFilters={filters}
            />

            {loading ? (
                <Loader />
            ) : (
                <GemList
                    gems={gems}
                    actions={{ view: false, edit: true, delete: true, addToCart: true }}
                    onDelete={handleDelete}
                    onAddToCart={(gem) => {
                        dispatch(addToCart(gem));
                       
                        navigate('/cart');
                    }}
                />
            )}
        </div>
    );
};

export default CatalogPage;
