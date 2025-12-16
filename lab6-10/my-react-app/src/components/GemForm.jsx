import React, { useState, useEffect } from 'react';

function GemForm({ title, buttonText, onSubmit, initialData = null }) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [carats, setCarats] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [imgFile, setImgFile] = useState(null); 

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setDesc(initialData.desc);
      setCarats(initialData.carats);
      setPrice(initialData.price);
      setImage(initialData.image);
    }
  }, [initialData]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImgFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name,
      desc,
      carats: parseFloat(carats),
      price: parseFloat(price),
      image, 
      imgFile 
    });
  };

  return (
    <section>
      <h2>{title}</h2>
      <form onSubmit={handleSubmit} className="form-layout">
        <label htmlFor="gem-name">Назва каменю:</label>
        <input type="text" id="gem-name" value={name} onChange={(e) => setName(e.target.value)} required />

        <label htmlFor="gem-desc">Опис:</label>
        <textarea id="gem-desc" value={desc} onChange={(e) => setDesc(e.target.value)} required minLength="10" rows="4"></textarea>

        <label htmlFor="gem-carats">Кількість каратів:</label>
        <input type="number" id="gem-carats" value={carats} onChange={(e) => setCarats(e.target.value)} required min="0.1" step="0.1" />

        <label htmlFor="gem-price">Ціна ($):</label>
        <input type="number" id="gem-price" value={price} onChange={(e) => setPrice(e.target.value)} required min="1" step="0.01" />



        <label htmlFor="gem-img">{initialData ? 'Нове зображення:' : 'Зображення:'}</label>
        <input type="file" id="gem-img" accept="image/*" onChange={handleImageChange} required={!initialData} />

        {image && <img src={image} alt="Попередній перегляд" style={{ maxWidth: '200px', marginTop: '10px' }} />}

        <button type="submit" className="primary">{buttonText}</button>
      </form>
    </section>
  );
}

export default GemForm;
