import React, { useState, useEffect } from 'react';
import PrimaryButton from './PrimaryButton';
import Select from './Select';

function Controls({ onFilterChange, gems, initialFilters }) {
  const [searchTerm, setSearchTerm] = useState(initialFilters?.search || '');
  const [sortBy, setSortBy] = useState(initialFilters?.sortBy || '');
  const [type, setType] = useState(initialFilters?.type || '');
  const [total, setTotal] = useState(0);

  const handleSearch = () => {
    onFilterChange({ search: searchTerm, sortBy, type });
  };

  const handleClear = () => {
    setSearchTerm('');
    setSortBy('');
    setType('');
    onFilterChange({ search: '', sortBy: '', type: '' });
  };

  const handleSortChange = (e) => {
    const newSortBy = e.target.value;
    setSortBy(newSortBy);
    onFilterChange({ search: searchTerm, sortBy: newSortBy, type });
  };

  const handleTypeChange = (e) => {
    const newType = e.target.value;
    setType(newType);
    onFilterChange({ search: searchTerm, sortBy, type: newType });
  };

  const calculateTotal = () => {
    const sum = gems.reduce((acc, gem) => acc + gem.price, 0);
    setTotal(sum);
  };

  useEffect(() => {
    setTotal(0);
  }, [gems]);

  const sortOptions = [
    { value: "", label: "Без сортування" },
    { value: "carats", label: "Кількістю каратів" },
    { value: "price", label: "Ціною" }
  ];

  const typeOptions = [
    { value: "", label: "Всі типи" },
    { value: "Round", label: "Кругле (Round)" },
    { value: "Oval", label: "Овальне (Oval)" },
    { value: "Emerald", label: "Смарагдове (Emerald)" },
    { value: "Pear", label: "Груша (Pear)" },
    { value: "Marquise", label: "Маркіз (Marquise)" }
  ];

  return (
    <section className="controls">
      <h2>Керування колекцією</h2>
      <div className="options">
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <div>
            <label htmlFor="sort-select">Сортувати за:</label>
            <Select
              id="sort-select"
              value={sortBy}
              onChange={handleSortChange}
              options={sortOptions}
            />
          </div>
          <div>
            <label htmlFor="type-select">Гранування:</label>
            <Select
              id="type-select"
              value={type}
              onChange={handleTypeChange}
              options={typeOptions}
            />
          </div>
        </div>
        <div className="search-block">
          <label htmlFor="search-input">Пошук за назвою:</label>
          <input
            type="text"
            id="search-input"
            placeholder="Введіть назву..."
            value={searchTerm}
            onChange={(e) => {
              const val = e.target.value;
              setSearchTerm(val);
              onFilterChange({ search: val, sortBy, type });
            }}
          />
          <PrimaryButton onClick={handleSearch}>Пошук</PrimaryButton>
          <PrimaryButton onClick={handleClear} className="danger">Очистити</PrimaryButton>
        </div>
        <div className="total-block">
          <PrimaryButton onClick={calculateTotal}>Порахувати суму</PrimaryButton>
          <span id="total">Загальна вартість: ${total.toFixed(2)}</span>
        </div>
      </div>
    </section>
  );
}

export default Controls;
