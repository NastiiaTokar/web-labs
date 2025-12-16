import React, { createContext, useState, useEffect, useContext } from 'react';
import { fetchGems, createGem, updateGem as apiUpdateGem, deleteGem as apiDeleteGem } from '../api/api';

const GemContext = createContext();

export const useGems = () => useContext(GemContext);

export const GemProvider = ({ children }) => {
    const [gems, setGems] = useState([]);

    useEffect(() => {
        const loadGems = async () => {
            try {
                const data = await fetchGems();
                setGems(data);
            } catch (error) {
                console.error("Failed to load gems in Context:", error);
            }
        };
        loadGems();
    }, []);

    const addGem = async (newGemData) => {
        try {
            const formData = new FormData();
            formData.append('name', newGemData.name);
            formData.append('desc', newGemData.desc);
            formData.append('carats', newGemData.carats);
            formData.append('price', newGemData.price);
            formData.append('cut', newGemData.cut);
            if (newGemData.imgFile) {
                formData.append('image', newGemData.imgFile);
            }

            const createdGem = await createGem(formData);
            setGems(prev => [...prev, createdGem]);
        } catch (error) {
            console.error("Error adding gem:", error);
        }
    };

    const updateGem = async (gemId, updatedData) => {
        try {
            const formData = new FormData();
            formData.append('name', updatedData.name);
            formData.append('desc', updatedData.desc);
            formData.append('carats', updatedData.carats);
            formData.append('price', updatedData.price);
            formData.append('cut', updatedData.cut);
            if (updatedData.imgFile) {
                formData.append('image', updatedData.imgFile);
            }

            const updatedGem = await apiUpdateGem(gemId, formData);
            setGems(prev => prev.map(gem => (gem.id === gemId ? updatedGem : gem)));
        } catch (error) {
            console.error("Error updating gem:", error);
        }
    };

    const deleteGem = async (gemId) => {
        try {
            await apiDeleteGem(gemId);
            setGems(prev => prev.filter(gem => gem.id !== gemId));
        } catch (error) {
            console.error("Error deleting gem:", error);
        }
    };

    const getGemById = (id) => {
        return gems.find(gem => gem.id === parseInt(id) || gem.id === id);
    }

    return (
        <GemContext.Provider value={{ gems, addGem, updateGem, deleteGem, getGemById }}>
            {children}
        </GemContext.Provider>
    );
};
