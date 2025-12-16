class Gemstone {
  constructor(name, desc, carats, price, image) {
    this.name = name;
    this.desc = desc;
    this.carats = parseFloat(carats);
    this.price = parseFloat(price);
    this.image = image;
  }
}

let gems = JSON.parse(localStorage.getItem('gems')) || [];
let editIndex = null;

const tabs = {
  my: document.getElementById('my-section'),
  create: document.getElementById('create-section'),
  edit: document.getElementById('edit-section')
};

const tabButtons = {
  my: document.getElementById('tab-my'),
  create: document.getElementById('tab-create'),
  edit: document.getElementById('tab-edit')
};

// Перемикання вкладок
Object.keys(tabButtons).forEach(key => {
  tabButtons[key].onclick = () => showTab(key);
});

function showTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('header button').forEach(b => b.classList.remove('active'));
  tabs[name].classList.add('active');
  tabButtons[name].classList.add('active');
}

const container = document.getElementById('gems-container');

// Картки
function renderGems(list = gems) {
  container.innerHTML = '';
  list.map((g, i) => {
    container.insertAdjacentHTML('beforeend', `
      <div class="card">
        <img src="${g.image}" alt="${g.name}">
        <h3>${g.name}</h3>
        <p>${g.desc}</p>
        <p><b>Карати:</b> ${g.carats}</p>
        <p><b>Ціна:</b> $${g.price}</p>
        <div class="actions">
          <button class="edit" onclick="editGem(${i})">Редагувати</button>
          <button class="remove" onclick="removeGem(${i})">Видалити</button>
        </div>
      </div>
    `);
  });
}
renderGems();

// Додавання
document.getElementById('create-form').addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('gem-name').value.trim();
  const desc = document.getElementById('gem-desc').value.trim();
  const carats = document.getElementById('gem-carats').value;
  const price = document.getElementById('gem-price').value;
  const imgFile = document.getElementById('gem-img').files[0];

  if (!name || !desc || !carats || !price || !imgFile) {
    alert('Будь ласка, заповніть усі поля.');
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    gems.push(new Gemstone(name, desc, carats, price, reader.result));
    localStorage.setItem('gems', JSON.stringify(gems));
    alert('Камінь додано!');
    e.target.reset();
    renderGems();
    showTab('my');
  };
  reader.readAsDataURL(imgFile);
});

// Редагування
function editGem(index) {
  editIndex = index;
  const g = gems[index];
  document.getElementById('edit-name').value = g.name;
  document.getElementById('edit-desc').value = g.desc;
  document.getElementById('edit-carats').value = g.carats;
  document.getElementById('edit-price').value = g.price;
  showTab('edit');
}

document.getElementById('edit-form').addEventListener('submit', e => {
  e.preventDefault();
  if (editIndex === null) return;

  const name = document.getElementById('edit-name').value.trim();
  const desc = document.getElementById('edit-desc').value.trim();
  const carats = document.getElementById('edit-carats').value;
  const price = document.getElementById('edit-price').value;
  const imgFile = document.getElementById('edit-img').files[0];

  if (!name || !desc || !carats || !price) {
    alert('Усі поля повинні бути заповнені!');
    return;
  }

  if (imgFile) {
    const reader = new FileReader();
    reader.onload = () => {
      updateGem(name, desc, carats, price, reader.result);
    };
    reader.readAsDataURL(imgFile);
  } else {
    updateGem(name, desc, carats, price, gems[editIndex].image);
  }
});

function updateGem(name, desc, carats, price, img) {
  gems[editIndex] = new Gemstone(name, desc, carats, price, img);
  localStorage.setItem('gems', JSON.stringify(gems));
  renderGems();
  showTab('my');
  alert('Зміни збережено!');
}

// Видалення
function removeGem(index) {
  if (confirm('Видалити камінь?')) {
    gems.splice(index, 1);
    localStorage.setItem('gems', JSON.stringify(gems));
    renderGems();
  }
}

// Пошук
document.getElementById('search-btn').onclick = () => {
  const text = document.getElementById('search-input').value.toLowerCase();

  const parts = text.split(/\s+/).filter(p => p.length > 0);

  const filtered = gems.filter(g =>
    parts.every(part => g.name.toLowerCase().includes(part))
  );

  renderGems(filtered);
};

document.getElementById('clear-btn').onclick = () => {
  document.getElementById('search-input').value = '';
  renderGems();
};

// Сортування
document.getElementById('sort-select').onchange = e => {
  const val = e.target.value;
  if (val === 'carats') gems.sort((a, b) => a.carats - b.carats);
  else if (val === 'price') gems.sort((a, b) => a.price - b.price);
  localStorage.setItem('gems', JSON.stringify(gems));
  renderGems();
};

// Підрахунок
document.getElementById('count-btn').onclick = () => {
  const total = gems.reduce((sum, g) => sum + g.price, 0);
  document.getElementById('total').textContent = `Загальна вартість: $${total.toFixed(2)}`;
};