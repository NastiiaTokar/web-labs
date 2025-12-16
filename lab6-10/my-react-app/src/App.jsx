import React, { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider, useDispatch } from 'react-redux';
import { store } from './redux/store';
import { fetchCartItems } from './redux/cartSlice';
import Header from './components/Header';
import GemList from './components/GemList';
import GemForm from './components/GemForm';
import Controls from './components/Controls';
import Footer from './components/Footer';
import CatalogPage from './components/CatalogPage';
import PrimaryButton from './components/PrimaryButton';
import ItemPage from './components/ItemPage';
import CartPage from './components/CartPage';
import EditGemPage from './components/EditGemPage';
import { GemProvider, useGems } from './context/GemContext';
import './App.css'

function Home() {
  const { addGem, updateGem, deleteGem } = useGems(); // We still need actions from context or API

  const [activeTab, setActiveTab] = useState('my');
  const [editingGem, setEditingGem] = useState(null);
  const [filters, setFilters] = useState({ search: '', sortBy: '' });
  const [gems, setGems] = useState([]); // Local state for server-side filtered gems

  // Load gems from server when filters change
  React.useEffect(() => {
    const loadGems = async () => {
      try {
        // Simply use the raw API. 
        // Note: We need to import fetchGems from api. 
        // Since it's not imported in this file, I need to add import or use context? 
        // Context doesn't expose fetchGems with filters.
        // So I need to add import.
        const { fetchGems } = await import('./api/api');
        const data = await fetchGems(filters);
        setGems(data);
      } catch (e) {
        console.error(e);
      }
    };
    loadGems();
  }, [filters, activeTab]); // Reload when tab changes too, just in case

  const handleCreateGem = async (newGemData) => {
    await addGem(newGemData);
    setActiveTab('my');
    // Refresh list
    const { fetchGems } = await import('./api/api');
    const data = await fetchGems(filters);
    setGems(data);
  };

  const handleUpdateGem = async (gemId, updatedData) => {
    await updateGem(gemId, updatedData);
    setEditingGem(null);
    setActiveTab('my');
    // Refresh list
    const { fetchGems } = await import('./api/api');
    const data = await fetchGems(filters);
    setGems(data);
  };

  const handleDeleteGem = async (gemId, gemName) => {
    if (window.confirm(`Ви впевнені, що хочете видалити камінь "${gemName}"?`)) {
      await deleteGem(gemId);
      // Refresh list
      const { fetchGems } = await import('./api/api');
      const data = await fetchGems(filters);
      setGems(data);
    }
  };

  const startEditing = (gem) => {
    setEditingGem(gem);
    setActiveTab('edit');
  };

  return (
    <main>
      <div className="sub-nav">
        <button
          className={activeTab === 'my' ? 'active' : ''}
          onClick={() => setActiveTab('my')}
        >
          Моя колекція
        </button>
        <button
          className={activeTab === 'create' ? 'active' : ''}
          onClick={() => setActiveTab('create')}
        >
          Додати камінь
        </button>
      </div>

      {activeTab === 'my' && (
        <>
          <Controls onFilterChange={setFilters} gems={gems} />
          <GemList
            gems={gems}
            onDelete={handleDeleteGem}
            actions={{ view: true, edit: false, delete: false }}
          />
        </>
      )}
      {activeTab === 'create' && (
        <GemForm
          title="Додати новий камінь"
          buttonText="Додати до колекції"
          onSubmit={handleCreateGem}
        />
      )}
      {activeTab === 'edit' && editingGem && (
        <GemForm
          title="Редагувати камінь"
          buttonText="Зберегти зміни"
          onSubmit={(formData) => handleUpdateGem(editingGem.id, formData)}
          initialData={editingGem}
        />
      )}
    </main>
  );
}

function App() {
  return (
    <Provider store={store}>
      <GemProvider>
        <Router>
          <div className="wrapper">
            <AppContent />
          </div>
        </Router>
      </GemProvider>
    </Provider>
  );
}

function AppContent() {
  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(fetchCartItems());
  }, [dispatch]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/catalog/:id" element={<ItemPage />} />
        <Route path="/edit/:id" element={<EditGemPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App