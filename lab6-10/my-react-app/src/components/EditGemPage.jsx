import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import GemForm from './GemForm';

import { useGems } from '../context/GemContext';
import Loader from './Loader';

const EditGemPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getGemById, updateGem } = useGems();

    const [gem, setGem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const load = async () => {
            setLoading(true);
            await new Promise(r => setTimeout(r, 500));
            const foundGem = getGemById(id);
            setGem(foundGem);
            setLoading(false);
        };
        load();
    }, [id, getGemById]);

    const handleUpdate = (updatedData) => {

        updateGem(parseInt(id), updatedData);
        alert("Зміни успішно збережено!");
        navigate('/catalog');
    };

    if (loading) return <Loader />;
    if (!gem) return <p>Камінь не знайдено in Context (ID: {id})</p>;

    return (
        <div style={{ padding: '20px' }}>
            <button onClick={() => navigate('/catalog')} style={{ marginBottom: '20px' }}>Назад</button>
            <GemForm
                title={`Редагувати ${gem.name}`}
                buttonText="Зберегти"
                onSubmit={handleUpdate}
                initialData={gem}
            />
        </div>
    );
};

export default EditGemPage;
