const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, 'public')));

const GEMS_FILE = path.join(__dirname, 'gems.json');

if (!fs.existsSync(GEMS_FILE)) {
    fs.writeFileSync(GEMS_FILE, '[]', 'utf8');
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = path.join(__dirname, 'uploads');
        if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

function readGems() {
    try {
        return JSON.parse(fs.readFileSync(GEMS_FILE, 'utf8'));
    } catch (err) {
        console.error("Помилка читання gems.json:", err);
        return [];
    }
}

function writeGems(gems) {
    fs.writeFileSync(GEMS_FILE, JSON.stringify(gems, null, 2), 'utf8');
}

app.get('/api/gems', (req, res) => {
    let gems = readGems();
    const { search, sortBy, type } = req.query;

    if (search) {
        gems = gems.filter(g => g.name.toLowerCase().includes(search.toLowerCase()));
    }

    if (type) {
        gems = gems.filter(g => g.cut && g.cut.toLowerCase().includes(type.toLowerCase()));
    }

    if (sortBy) {
        if (sortBy === 'carats') {
            gems.sort((a, b) => a.carats - b.carats);
        } else if (sortBy === 'price') {
            gems.sort((a, b) => a.price - b.price);
        }
    }

    res.json(gems);
});

app.get('/api/gems/:id', (req, res) => {
    const gems = readGems();
    const gem = gems.find(g => g.id === parseInt(req.params.id));
    if (!gem) return res.status(404).json({ message: 'Камінь не знайдено' });
    res.json(gem);
});

app.post('/api/gems', upload.single('image'), (req, res) => {
    const { name, desc, carats, price } = req.body; 
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    if (!name || !desc || !carats || !price || !imageUrl) {
        if (req.file) fs.unlinkSync(req.file.path);
        return res.status(400).json({ message: 'Заповніть усі поля та додайте зображення.' });
    }

    const gems = readGems();
    const newGem = {
        id: Date.now(),
        name,
        desc,
        carats: parseFloat(carats),
        price: parseFloat(price),
    
        image: imageUrl
    };

    gems.push(newGem);
    writeGems(gems);
    res.status(201).json(newGem);
});

app.put('/api/gems/:id', upload.single('image'), (req, res) => {
    let gems = readGems();
    const gemId = parseInt(req.params.id);
    const gemIndex = gems.findIndex(g => g.id === gemId);

    if (gemIndex === -1) {
        if (req.file) fs.unlinkSync(req.file.path);
        return res.status(404).json({ message: 'Камінь не знайдено.' });
    }

    const { name, desc, carats, price } = req.body; 
    if (!name || !desc || !carats || !price) {
        if (req.file) fs.unlinkSync(req.file.path);
        return res.status(400).json({ message: 'Заповніть усі поля.' });
    }

    const oldImage = gems[gemIndex].image;
    let newImageUrl = oldImage;

    if (req.file) {
        newImageUrl = `/uploads/${req.file.filename}`;
        if (oldImage) {
            const oldImagePath = path.join(__dirname, oldImage);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
        }
    }

    const updatedGem = {
        ...gems[gemIndex],
        name,
        desc,
        carats: parseFloat(carats),
        price: parseFloat(price),
        
        image: newImageUrl
    };

    gems[gemIndex] = updatedGem;
    writeGems(gems);
    res.json(updatedGem);
});

app.delete('/api/gems/:id', (req, res) => {
    let gems = readGems();
    const gemId = parseInt(req.params.id);
    const gemToDelete = gems.find(g => g.id === gemId);

    if (!gemToDelete) return res.status(404).json({ message: 'Камінь не знайдено.' });

    if (gemToDelete.image) {
        const imagePath = path.join(__dirname, gemToDelete.image);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }
    }

    gems = gems.filter(g => g.id !== gemId);
    writeGems(gems);
    res.status(204).send();
});

const CART_FILE = path.join(__dirname, 'cart.json');

if (!fs.existsSync(CART_FILE)) {
    fs.writeFileSync(CART_FILE, '[]', 'utf8');
}

function readCart() {
    try {
        return JSON.parse(fs.readFileSync(CART_FILE, 'utf8'));
    } catch (err) {
        return [];
    }
}

function writeCart(cart) {
    fs.writeFileSync(CART_FILE, JSON.stringify(cart, null, 2), 'utf8');
}

app.get('/api/cart', (req, res) => {
    res.json(readCart());
});

app.post('/api/cart', (req, res) => {
    let cart = readCart();
    const item = req.body;

    if (item.cartId) {
        const idx = cart.findIndex(i => i.cartId === item.cartId);
        if (idx !== -1) {
            if (item.quantity !== undefined) {
                cart[idx].quantity = item.quantity;
            }
            writeCart(cart);
            return res.json(cart);
        } else {
          
            return res.status(404).json({ message: 'Item not found in cart' });
        }
    }

    const existingIndex = cart.findIndex(i =>
        String(i.id) === String(item.id) &&
        String(i.selectedCut || 'Round').toLowerCase() === String(item.selectedCut || 'Round').toLowerCase()
    );

    if (existingIndex !== -1) {
        cart[existingIndex].quantity += (item.quantity || 1);
    } else {

        if (!item.name || !item.price) {
            return res.status(400).json({ message: 'Invalid item data' });
        }


        const newItem = {
            ...item,
            quantity: item.quantity || 1,
            selectedCut: item.selectedCut || 'Round',
            cartId: Date.now().toString(36) + Math.random().toString(36).substr(2)
        };
        cart.push(newItem);
    }

    writeCart(cart);
    res.json(cart);
});

app.delete('/api/cart/:id', (req, res) => {
    let cart = readCart();
    // Filter by cartId
    const id = req.params.id;
    cart = cart.filter(i => i.cartId !== id);
    writeCart(cart);
    res.json(cart);
});

app.delete('/api/cart', (req, res) => {
    writeCart([]);
    res.json([]);
});

app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
});