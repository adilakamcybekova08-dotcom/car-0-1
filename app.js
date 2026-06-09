'use strict';

// ══════════════════════════════════════
//  DATA
// ══════════════════════════════════════
const CARS = [
  { id: 1, make: 'BMW', model: 'M5 Competition', year: 2023, price: 145000, mileage: 3200, transmission: 'automatic', fuelType: 'gasoline', color: 'Carbon Black', engine: '4.4L Twin-Turbo V8', power: '627 л.с.', featured: true, views: 842,
    description: 'BMW M5 Competition — воплощение немецкой инженерной мысли. Мощный двигатель V8, мгновенный отклик и непревзойдённый комфорт салона.',
    seller: 'Артём К.', phone: '+7 (700) 123-45-67',
    images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80','https://images.unsplash.com/photo-1617814076229-b5f2177be971?w=800&q=80','https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80'] },
  { id: 2, make: 'Mercedes-Benz', model: 'S-Class S580', year: 2023, price: 185000, mileage: 1800, transmission: 'automatic', fuelType: 'hybrid', color: 'Obsidian Black', engine: '4.0L Biturbo V8', power: '496 л.с.', featured: true, views: 1024,
    description: 'Флагманский седан Mercedes-Benz с передовыми технологиями и ультралюксозным интерьером. Гибридная силовая установка сочетает экономию с превосходной динамикой.',
    seller: 'Дмитрий Р.', phone: '+7 (700) 234-56-78',
    images: ['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80','https://images.unsplash.com/photo-1629397685944-85e20d2a50f7?w=800&q=80','https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=800&q=80'] },
  { id: 3, make: 'Tesla', model: 'Model S Plaid', year: 2023, price: 135000, mileage: 5000, transmission: 'automatic', fuelType: 'electric', color: 'Midnight Silver', engine: 'Tri-Motor Electric', power: '1020 л.с.', featured: true, views: 1567,
    description: 'Быстрейший серийный автомобиль. Разгон 0-100 за 2.1 секунды. Запас хода 640 км. Автопилот нового поколения и просторный футуристичный салон.',
    seller: 'Алексей М.', phone: '+7 (700) 345-67-89',
    images: ['https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80','https://images.unsplash.com/photo-1561580125-028ee3bd62eb?w=800&q=80','https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80'] },
  { id: 4, make: 'Porsche', model: '911 Turbo S', year: 2022, price: 220000, mileage: 8000, transmission: 'automatic', fuelType: 'gasoline', color: 'GT Silver', engine: '3.8L Twin-Turbo H6', power: '650 л.с.', featured: true, views: 2103,
    description: 'Легендарная 911 Turbo S — высшая точка эволюции Porsche. Уникальный баланс гоночных характеристик и ежедневного комфорта.',
    seller: 'Николай В.', phone: '+7 (700) 456-78-90',
    images: ['https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=800&q=80','https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80','https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80'] },
  { id: 5, make: 'Toyota', model: 'Land Cruiser 300', year: 2023, price: 95000, mileage: 12000, transmission: 'automatic', fuelType: 'diesel', color: 'Precious Silver', engine: '3.3L Twin-Turbo V6', power: '309 л.с.', featured: false, views: 780,
    description: 'Обновлённый флагманский внедорожник Toyota. Мощный дизельный V6, многорежимная полноприводная система и роскошный 7-местный салон.',
    seller: 'Сания Б.', phone: '+7 (700) 567-89-01',
    images: ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80','https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80'] },
  { id: 6, make: 'Audi', model: 'RS6 Avant', year: 2023, price: 165000, mileage: 4500, transmission: 'automatic', fuelType: 'hybrid', color: 'Nardo Grey', engine: '4.0L TFSI V8', power: '600 л.с.', featured: true, views: 934,
    description: 'Самый мощный серийный универсал Audi. 600 л.с. в элегантном кузове Avant. Полный привод Quattro и адаптивная пневматическая подвеска.',
    seller: 'Владимир С.', phone: '+7 (700) 678-90-12',
    images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80','https://images.unsplash.com/photo-1619773100601-8e7fde09ea7c?w=800&q=80'] },
  { id: 7, make: 'Range Rover', model: 'SVAutobiography', year: 2022, price: 210000, mileage: 15000, transmission: 'automatic', fuelType: 'hybrid', color: 'Santorini Black', engine: '4.4L V8 Petrol', power: '530 л.с.', featured: true, views: 1284,
    description: 'Вершина британской роскоши. Двухтональный кожаный салон, массажные кресла с вентиляцией и пневматическая подвеска для максимального комфорта.',
    seller: 'Ирина К.', phone: '+7 (700) 789-01-23',
    images: ['https://images.unsplash.com/photo-1621993202320-db81caf8b4dc?w=800&q=80','https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800&q=80'] },
  { id: 8, make: 'Lexus', model: 'LC 500', year: 2023, price: 125000, mileage: 6200, transmission: 'automatic', fuelType: 'gasoline', color: 'Structural Blue', engine: '5.0L V8', power: '471 л.с.', featured: false, views: 621,
    description: 'Гран-туризмо нового поколения от Lexus. Атмосферный V8 с захватывающим звуком, точное шасси и кабриолетный кузов для открытых горизонтов.',
    seller: 'Тимур А.', phone: '+7 (700) 890-12-34',
    images: ['https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80','https://images.unsplash.com/photo-1596711859046-58f4c5cee748?w=800&q=80'] },
  { id: 9, make: 'BMW', model: 'X5 M Competition', year: 2022, price: 138000, mileage: 11000, transmission: 'automatic', fuelType: 'gasoline', color: 'Marina Bay Blue', engine: '4.4L V8 TwinPower', power: '625 л.с.', featured: false, views: 512,
    description: 'Высокопроизводительный внедорожник BMW M. Спортивный характер и практичность в одном корпусе. Отличное сочетание мощи и комфорта.',
    seller: 'Роман Д.', phone: '+7 (700) 901-23-45',
    images: ['https://images.unsplash.com/photo-1617814076229-b5f2177be971?w=800&q=80'] },
  { id: 10, make: 'Mercedes-Benz', model: 'AMG GT 63 S', year: 2022, price: 195000, mileage: 9000, transmission: 'automatic', fuelType: 'gasoline', color: 'Selenite Grey', engine: '4.0L Biturbo V8', power: '639 л.с.', featured: false, views: 743,
    description: 'AMG GT 63 S — четырёхдверное купе для тех, кто не идёт на компромисс. Мощный V8 и спортивный характер при ежедневном комфорте.',
    seller: 'Марина Н.', phone: '+7 (700) 012-34-56',
    images: ['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80'] },
  { id: 11, make: 'Porsche', model: 'Cayenne Turbo GT', year: 2023, price: 248000, mileage: 2100, transmission: 'automatic', fuelType: 'gasoline', color: 'Papaya Metallic', engine: '4.0L V8', power: '659 л.с.', featured: false, views: 1876,
    description: 'Самый быстрый Cayenne в истории. Спортивная настройка подвески, аэродинамический обвес и невероятные 659 л.с. от атмосферного V8.',
    seller: 'Денис Ф.', phone: '+7 (700) 123-00-11',
    images: ['https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=800&q=80'] },
  { id: 12, make: 'Audi', model: 'e-tron GT', year: 2023, price: 108000, mileage: 7400, transmission: 'automatic', fuelType: 'electric', color: 'Kemora Grey', engine: 'Dual Motor Electric', power: '530 л.с.', featured: false, views: 889,
    description: 'Первый электрический Gran Turismo от Audi. Спортивный силуэт, мгновенный крутящий момент и до 488 км на одном заряде.',
    seller: 'Светлана В.', phone: '+7 (700) 234-00-22',
    images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80'] },
];

const TRANSMISSION_RU = { automatic: 'Автомат', manual: 'Механика', cvt: 'Вариатор' };
const FUEL_RU = { gasoline: 'Бензин', diesel: 'Дизель', electric: 'Электро', hybrid: 'Гибрид' };

// ══════════════════════════════════════
//  STATE
// ══════════════════════════════════════
let state = {
  page: 'home',
  carId: null,
  search: '',
  make: 'Все',
  transmission: 'all',
  fuelType: 'all',
  priceMin: 0,
  priceMax: 300000,
  mileageMax: 200000,
  viewMode: 'grid',
  filterOpen: false,
  favorites: JSON.parse(localStorage.getItem('autolux_favorites') || '[]'),
  listStep: 1,
  formData: {},
  galleryIdx: 0,
};

function saveFavs() { localStorage.setItem('autolux_favorites', JSON.stringify(state.favorites)); }
function isFav(id) { return state.favorites.includes(id); }
function toggleFav(id) {
  if (isFav(id)) { state.favorites = state.favorites.filter(f => f !== id); showToast('Удалено из избранного'); }
  else { state.favorites.push(id); showToast('Добавлено в избранное ★'); }
  saveFavs();
  renderAll();
}

// ══════════════════════════════════════
//  STATS
// ══════════════════════════════════════
function computeStats() {
  const totalViews = CARS.reduce((a, c) => a + c.views, 0);
  const avgPrice = Math.round(CARS.reduce((a, c) => a + c.price, 0) / CARS.length);
  return { total: CARS.length, featured: CARS.filter(c => c.featured).length, avgPrice, totalViews };
}

// ══════════════════════════════════════
//  FILTER
// ══════════════════════════════════════
function filteredCars() {
  return CARS.filter(c => {
    if (state.make !== 'Все' && c.make !== state.make) return false;
    if (state.transmission !== 'all' && c.transmission !== state.transmission) return false;
    if (state.fuelType !== 'all' && c.fuelType !== state.fuelType) return false;
    if (c.price < state.priceMin || c.price > state.priceMax) return false;
    if (c.mileage > state.mileageMax) return false;
    if (state.search) {
      const q = state.search.toLowerCase();
      if (!`${c.make} ${c.model} ${c.description}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

// ══════════════════════════════════════
//  NAVIGATION
// ══════════════════════════════════════
function navigate(page, extra = {}) {
  state = { ...state, page, ...extra };
  if (page === 'car') state.galleryIdx = 0;
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateNav();
}

function updateNav() {
  document.querySelectorAll('.nav-link, .mobile-link').forEach(el => {
    el.classList.toggle('active', el.dataset.page === state.page);
  });
  closeMobileMenu();
}

function closeMobileMenu() {
  document.querySelector('.mobile-menu')?.classList.remove('open');
}

// ══════════════════════════════════════
//  TOAST
// ══════════════════════════════════════
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show', 'success');
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove('show', 'success'), 2500);
}

// ══════════════════════════════════════
//  SVG ICONS
// ══════════════════════════════════════
const IC = {
  search: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  filter: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>`,
  grid: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  list: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
  arrow: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrowL: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  heart: (filled) => `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  gauge: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 12 17 7"/></svg>`,
  zap: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  fuel: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 22V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14"/><path d="M3 22h14"/><path d="M18 6v4l2 2V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/></svg>`,
  phone: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  msg: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  upload: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>`,
  eye: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  star: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
};

// ══════════════════════════════════════
//  RENDER HELPERS
// ══════════════════════════════════════
function carCardHTML(car, showFav = true) {
  const fav = isFav(car.id);
  return `
  <div class="car-card glass" onclick="navigate('car',{carId:${car.id}})" style="cursor:pointer;">
    <div class="img-wrap">
      <img src="${car.images[0]}" alt="${car.make} ${car.model}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800&q=80'">
      ${car.featured ? `<div class="card-top-badge">Топ</div>` : ''}
      ${showFav ? `<button class="fav-btn ${fav ? 'active' : ''}" onclick="event.stopPropagation();toggleFav(${car.id})" title="${fav ? 'Убрать из избранного' : 'В избранное'}">${IC.heart(fav)}</button>` : ''}
      <div class="card-price">$${car.price.toLocaleString()}</div>
    </div>
    <div class="card-body">
      <div class="car-title">${car.year} ${car.make} ${car.model}</div>
      <div class="car-desc">${car.description}</div>
      <div class="card-specs">
        <div class="spec-item"><span class="spec-icon" style="color:var(--primary)">${IC.gauge}</span>${car.mileage.toLocaleString()} км</div>
        <div class="spec-item"><span class="spec-icon" style="color:var(--primary)">${IC.zap}</span>${TRANSMISSION_RU[car.transmission] || car.transmission}</div>
        <div class="spec-item"><span class="spec-icon" style="color:var(--primary)">${IC.fuel}</span>${FUEL_RU[car.fuelType] || car.fuelType}</div>
      </div>
    </div>
  </div>`;
}

function carListCardHTML(car) {
  const fav = isFav(car.id);
  return `
  <div class="car-list-card glass" onclick="navigate('car',{carId:${car.id}})" style="cursor:pointer;">
    <div class="img-wrap">
      <img src="${car.images[0]}" alt="${car.make} ${car.model}" loading="lazy" style="width:100%;height:100%;object-fit:cover;" onerror="this.src='https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800&q=80'">
    </div>
    <div class="card-body">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;margin-bottom:0.4rem;">
          <div class="car-title" style="font-size:1.1rem;">${car.year} ${car.make} ${car.model}</div>
          <div style="font-size:1.3rem;font-weight:900;color:var(--primary);flex-shrink:0;">$${car.price.toLocaleString()}</div>
        </div>
        <div class="car-desc">${car.description}</div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;">
        <div class="list-meta">
          <span>${IC.gauge}${car.mileage.toLocaleString()} км</span>
          <span>${IC.zap}${TRANSMISSION_RU[car.transmission]}</span>
          <span>${IC.fuel}${FUEL_RU[car.fuelType]}</span>
        </div>
        <button class="fav-btn ${fav ? 'active' : ''}" style="position:static;" onclick="event.stopPropagation();toggleFav(${car.id})">${IC.heart(fav)}</button>
      </div>
    </div>
  </div>`;
}

// ══════════════════════════════════════
//  HOME
// ══════════════════════════════════════
function renderHome() {
  const stats = computeStats();
  const featured = CARS.filter(c => c.featured).slice(0, 3);
  return `
  <div class="page-wrap">
    <section class="hero">
      <div class="hero-bg">
        <img src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=2000" alt="Премиальные автомобили">
      </div>
      <div class="container">
        <div class="hero-content fade-up">
          <h1 class="hero-title">Обсидиан<br><span class="gold">&amp; Хром.</span></h1>
          <p class="hero-sub">Премиальный маркетплейс престижных автомобилей. Каждый автомобиль здесь отобран вручную для тех, кто требует совершенства.</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" onclick="navigate('catalog')">Смотреть каталог ${IC.arrow}</button>
            <button class="btn btn-outline btn-lg" onclick="navigate('list')">Продать автомобиль</button>
          </div>
        </div>
      </div>
    </section>

    <div class="container">
      <div class="stats-bar glass">
        <div class="stats-grid">
          <div class="stat-item"><div class="stat-value">${stats.total}</div><div class="stat-label">Премиум авто</div></div>
          <div class="stat-item"><div class="stat-value" style="color:var(--primary)">${stats.featured}</div><div class="stat-label">Избранных объявлений</div></div>
          <div class="stat-item"><div class="stat-value">$${Math.round(stats.avgPrice/1000)}k</div><div class="stat-label">Средняя стоимость</div></div>
          <div class="stat-item"><div class="stat-value">${stats.totalViews > 1000 ? Math.round(stats.totalViews/1000)+'k' : stats.totalViews}</div><div class="stat-label">Просмотров</div></div>
        </div>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Избранные автомобили</h2>
            <div class="section-line"></div>
            <p class="section-sub">Отборные экземпляры. Самые достойные автомобили, доступные прямо сейчас.</p>
          </div>
          <button class="see-all" onclick="navigate('catalog')">Все авто ${IC.arrow}</button>
        </div>
        <div class="cars-grid">
          ${featured.map(c => carCardHTML(c)).join('')}
        </div>

        <div class="cta-block glass" style="margin-top:4rem;">
          <h2 class="cta-title">Хотите продать свой автомобиль?</h2>
          <p class="cta-sub">Разместите объявление за несколько минут. Ваш автомобиль увидят тысячи покупателей по всему региону.</p>
          <button class="btn btn-primary btn-lg" onclick="navigate('list')">Разместить объявление ${IC.arrow}</button>
        </div>
      </div>
    </section>
  </div>`;
}

// ══════════════════════════════════════
//  CATALOG
// ══════════════════════════════════════
function renderCatalog() {
  const cars = filteredCars();
  const makes = ['Все', ...new Set(CARS.map(c => c.make))];
  const hasFilter = state.make !== 'Все' || state.transmission !== 'all' || state.fuelType !== 'all' || state.priceMin > 0 || state.priceMax < 300000 || state.mileageMax < 200000 || state.search;

  const activeBadges = [
    state.make !== 'Все' && `<span class="badge badge-primary">${state.make} <span style="cursor:pointer;margin-left:4px;" onclick="state.make='Все';renderAll()">${IC.x}</span></span>`,
    state.transmission !== 'all' && `<span class="badge badge-primary">${TRANSMISSION_RU[state.transmission]} <span style="cursor:pointer;margin-left:4px;" onclick="state.transmission='all';renderAll()">${IC.x}</span></span>`,
    state.fuelType !== 'all' && `<span class="badge badge-primary">${FUEL_RU[state.fuelType]} <span style="cursor:pointer;margin-left:4px;" onclick="state.fuelType='all';renderAll()">${IC.x}</span></span>`,
  ].filter(Boolean).join('');

  const carCards = state.viewMode === 'grid'
    ? `<div class="cars-grid">${cars.map(c => carCardHTML(c)).join('')}</div>`
    : `<div class="cars-list">${cars.map(c => carListCardHTML(c)).join('')}</div>`;

  const emptyState = `
    <div class="empty-state">
      <div class="empty-icon">🔍</div>
      <div class="empty-title">Автомобили не найдены</div>
      <div class="empty-sub">Попробуйте изменить параметры поиска или сбросить фильтры</div>
      <button class="btn btn-primary" onclick="clearFilters()">Сбросить фильтры</button>
    </div>`;

  return `
  <div class="page-wrap">
    <div class="container">
      <div class="catalog-header">
        <h1 class="section-title" style="font-size:2rem;">Каталог автомобилей</h1>
        <div class="section-line"></div>
      </div>

      <div class="toolbar">
        <div class="input-icon" style="flex:1">
          <span class="icon">${IC.search}</span>
          <input class="input" type="search" placeholder="Поиск по марке, модели..." value="${state.search}" oninput="state.search=this.value;renderCatalogResults()" id="cat-search">
        </div>
        <button class="btn btn-outline mobile-filter-btn" onclick="state.filterOpen=!state.filterOpen;document.getElementById('filter-panel').classList.toggle('open')">${IC.filter} Фильтры</button>
        <div class="view-toggle">
          <button class="view-btn ${state.viewMode==='grid'?'active':''}" onclick="state.viewMode='grid';renderCatalogResults()" title="Сетка">${IC.grid}</button>
          <button class="view-btn ${state.viewMode==='list'?'active':''}" onclick="state.viewMode='list';renderCatalogResults()" title="Список">${IC.list}</button>
        </div>
      </div>

      <div class="catalog-layout">
        <aside>
          <div class="filter-panel glass ${state.filterOpen ? 'open' : ''}" id="filter-panel">
            <div class="filter-title">
              Фильтры
              ${hasFilter ? `<span class="filter-clear" onclick="clearFilters()">${IC.x} Сбросить</span>` : ''}
            </div>

            <div class="filter-divider"></div>

            <div class="form-group">
              <label class="label">Марка</label>
              <select class="input" onchange="state.make=this.value;renderCatalogResults()">
                ${makes.map(m => `<option value="${m}" ${state.make===m?'selected':''}>${m}</option>`).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="label">Цена: <span style="color:var(--primary)">$${state.priceMin.toLocaleString()} – $${state.priceMax.toLocaleString()}</span></label>
              <div class="range-group">
                <input type="range" min="0" max="300000" step="5000" value="${state.priceMin}" oninput="state.priceMin=+this.value;renderCatalogResults();document.getElementById('price-label').textContent='$'+state.priceMin.toLocaleString()+' – $'+state.priceMax.toLocaleString()">
                <input type="range" min="0" max="300000" step="5000" value="${state.priceMax}" oninput="state.priceMax=+this.value;renderCatalogResults();document.getElementById('price-label').textContent='$'+state.priceMin.toLocaleString()+' – $'+state.priceMax.toLocaleString()">
              </div>
            </div>

            <div class="form-group">
              <label class="label">Макс. пробег: <span style="color:var(--primary)" id="mile-label">${state.mileageMax.toLocaleString()} км</span></label>
              <input type="range" min="0" max="200000" step="5000" value="${state.mileageMax}" oninput="state.mileageMax=+this.value;document.getElementById('mile-label').textContent=state.mileageMax.toLocaleString()+' км';renderCatalogResults()">
            </div>

            <div class="form-group">
              <label class="label">Коробка передач</label>
              <select class="input" onchange="state.transmission=this.value;renderCatalogResults()">
                <option value="all" ${state.transmission==='all'?'selected':''}>Все</option>
                <option value="automatic" ${state.transmission==='automatic'?'selected':''}>Автомат</option>
                <option value="manual" ${state.transmission==='manual'?'selected':''}>Механика</option>
                <option value="cvt" ${state.transmission==='cvt'?'selected':''}>Вариатор</option>
              </select>
            </div>

            <div class="form-group">
              <label class="label">Тип топлива</label>
              <select class="input" onchange="state.fuelType=this.value;renderCatalogResults()">
                <option value="all" ${state.fuelType==='all'?'selected':''}>Все</option>
                <option value="gasoline" ${state.fuelType==='gasoline'?'selected':''}>Бензин</option>
                <option value="diesel" ${state.fuelType==='diesel'?'selected':''}>Дизель</option>
                <option value="electric" ${state.fuelType==='electric'?'selected':''}>Электро</option>
                <option value="hybrid" ${state.fuelType==='hybrid'?'selected':''}>Гибрид</option>
              </select>
            </div>

            ${activeBadges ? `<div class="active-filters">${activeBadges}</div>` : ''}
          </div>
        </aside>

        <div>
          <div class="results-meta" id="results-meta">Найдено ${cars.length} автомобилей</div>
          <div id="catalog-results">
            ${cars.length === 0 ? emptyState : carCards}
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderCatalogResults() {
  const cars = filteredCars();
  const meta = document.getElementById('results-meta');
  const results = document.getElementById('catalog-results');
  if (!results) return;
  if (meta) meta.textContent = `Найдено ${cars.length} автомобилей`;
  const emptyState = `
    <div class="empty-state">
      <div class="empty-icon">🔍</div>
      <div class="empty-title">Автомобили не найдены</div>
      <div class="empty-sub">Попробуйте изменить параметры поиска</div>
      <button class="btn btn-primary" onclick="clearFilters()">Сбросить фильтры</button>
    </div>`;
  if (cars.length === 0) { results.innerHTML = emptyState; return; }
  if (state.viewMode === 'grid') results.innerHTML = `<div class="cars-grid">${cars.map(c => carCardHTML(c)).join('')}</div>`;
  else results.innerHTML = `<div class="cars-list">${cars.map(c => carListCardHTML(c)).join('')}</div>`;
}

function clearFilters() {
  state.search = ''; state.make = 'Все'; state.transmission = 'all'; state.fuelType = 'all';
  state.priceMin = 0; state.priceMax = 300000; state.mileageMax = 200000;
  renderAll();
}

// ══════════════════════════════════════
//  CAR DETAILS
// ══════════════════════════════════════
function renderCarDetail() {
  const car = CARS.find(c => c.id === state.carId);
  if (!car) return `<div class="page-wrap container" style="padding-top:6rem;text-align:center;"><h2>Автомобиль не найден</h2><button class="btn btn-primary" style="margin-top:1rem;" onclick="navigate('catalog')">В каталог</button></div>`;
  const fav = isFav(car.id);
  const imgs = car.images;

  return `
  <div class="page-wrap">
    <div class="container detail-page">
      <button class="back-btn" onclick="navigate('catalog')">${IC.arrowL} Назад к каталогу</button>

      <div class="detail-grid">
        <div>
          <div class="gallery glass" style="border-radius:var(--radius);overflow:hidden;">
            <div class="gallery-main" id="gallery-main">
              <img id="gallery-img" src="${imgs[state.galleryIdx]}" alt="${car.make} ${car.model}" onerror="this.src='https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800&q=80'">
              ${imgs.length > 1 ? `
              <div class="gallery-nav">
                <button onclick="changeGallery(-1)">${IC.arrowL}</button>
                <button onclick="changeGallery(1)">${IC.arrow}</button>
              </div>` : ''}
            </div>
            ${imgs.length > 1 ? `
            <div class="gallery-thumbs" style="padding:0.75rem;">
              ${imgs.map((src,i) => `<div class="gallery-thumb ${i===state.galleryIdx?'active':''}" id="thumb-${i}" onclick="setGallery(${i})"><img src="${src}" alt="фото ${i+1}"></div>`).join('')}
            </div>` : ''}
          </div>

          <div class="glass" style="border-radius:var(--radius);padding:1.5rem;margin-top:1rem;">
            <h3 style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--muted);margin-bottom:1rem;">Характеристики</h3>
            <table class="specs-table">
              <tr><td>Марка</td><td>${car.make}</td></tr>
              <tr><td>Модель</td><td>${car.model}</td></tr>
              <tr><td>Год выпуска</td><td>${car.year}</td></tr>
              <tr><td>Пробег</td><td>${car.mileage.toLocaleString()} км</td></tr>
              <tr><td>Двигатель</td><td>${car.engine}</td></tr>
              <tr><td>Мощность</td><td>${car.power}</td></tr>
              <tr><td>Коробка</td><td>${TRANSMISSION_RU[car.transmission] || car.transmission}</td></tr>
              <tr><td>Топливо</td><td>${FUEL_RU[car.fuelType] || car.fuelType}</td></tr>
              <tr><td>Цвет</td><td>${car.color}</td></tr>
            </table>
          </div>

          <div class="glass" style="border-radius:var(--radius);padding:1.5rem;margin-top:1rem;">
            <h3 style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--muted);margin-bottom:0.75rem;">Описание</h3>
            <p style="color:#D1D5DB;font-size:0.9rem;line-height:1.75;">${car.description}</p>
          </div>
        </div>

        <div class="detail-sidebar">
          <div class="detail-card glass">
            <div class="detail-make">${car.make}</div>
            <div class="detail-name">${car.year} ${car.make} ${car.model}</div>
            <div class="detail-price">$${car.price.toLocaleString()}</div>
            <div class="view-count">${IC.eye} ${car.views.toLocaleString()} просмотров</div>
            <div style="height:1px;background:var(--border);margin:1.25rem 0;"></div>
            <div class="detail-actions">
              <a href="https://wa.me/${car.phone.replace(/\D/g,'')}" target="_blank" class="btn btn-primary" style="justify-content:center;">${IC.msg} Написать в WhatsApp</a>
              <a href="tel:${car.phone}" class="btn btn-outline" style="justify-content:center;">${IC.phone} ${car.phone}</a>
              <button class="btn ${fav ? 'btn-outline' : 'btn-ghost'}" style="justify-content:center;border-color:${fav?'var(--primary)':'rgba(255,255,255,0.1)'}; color:${fav?'var(--primary)':'var(--muted)'}" onclick="toggleFav(${car.id})">${IC.heart(fav)} ${fav ? 'В избранном' : 'В избранное'}</button>
            </div>
          </div>

          <div class="detail-card glass">
            <h3 style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--muted);margin-bottom:1rem;">Продавец</h3>
            <div class="seller-info">
              <div class="seller-row">
                <div class="seller-avatar">${car.seller[0]}</div>
                <div>
                  <div class="seller-name">${car.seller}</div>
                  <div class="seller-tag">Частное лицо</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function changeGallery(dir) {
  const car = CARS.find(c => c.id === state.carId);
  if (!car) return;
  state.galleryIdx = (state.galleryIdx + dir + car.images.length) % car.images.length;
  document.getElementById('gallery-img').src = car.images[state.galleryIdx];
  document.querySelectorAll('.gallery-thumb').forEach((el,i) => el.classList.toggle('active', i === state.galleryIdx));
}
function setGallery(i) {
  const car = CARS.find(c => c.id === state.carId);
  if (!car) return;
  state.galleryIdx = i;
  document.getElementById('gallery-img').src = car.images[i];
  document.querySelectorAll('.gallery-thumb').forEach((el,idx) => el.classList.toggle('active', idx === i));
}

// ══════════════════════════════════════
//  LIST CAR
// ══════════════════════════════════════
function renderListCar() {
  const steps = [
    { n: 1, name: 'Основное' },
    { n: 2, name: 'Детали' },
    { n: 3, name: 'Фото и контакт' },
  ];
  const makes = ['BMW','Mercedes-Benz','Tesla','Porsche','Toyota','Audi','Range Rover','Lexus','Другая'];

  return `
  <div class="page-wrap">
    <div class="container">
      <div class="list-car-page">
        <h1 class="section-title" style="font-size:2rem;margin-bottom:0.5rem;">Разместить объявление</h1>
        <div class="section-line"></div>
        <p style="color:var(--muted);margin-bottom:2rem;font-size:0.9rem;">Заполните информацию о вашем автомобиле</p>

        <div class="step-bar glass" id="step-bar">
          ${steps.map(s => `
          <div class="step ${s.n === state.listStep ? 'active' : ''} ${s.n < state.listStep ? 'done' : ''}" id="step-tab-${s.n}">
            <div class="step-num">Шаг ${s.n}</div>
            <div class="step-name">${s.n < state.listStep ? '✓ ' : ''}${s.name}</div>
          </div>`).join('')}
        </div>

        <div id="list-form-container">
          <div class="form-step ${state.listStep===1?'active':''}" id="step-1">
            <div class="glass" style="padding:1.5rem;border-radius:var(--radius);">
              <div class="form-row">
                <div class="form-group">
                  <label class="label">Марка *</label>
                  <select class="input" id="f-make">
                    <option value="">Выберите марку</option>
                    ${makes.map(m => `<option value="${m}">${m}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="label">Модель *</label>
                  <input class="input" type="text" id="f-model" placeholder="например, M5 Competition">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="label">Год выпуска *</label>
                  <input class="input" type="number" id="f-year" placeholder="2023" min="1990" max="2026">
                </div>
                <div class="form-group">
                  <label class="label">Цена ($) *</label>
                  <input class="input" type="number" id="f-price" placeholder="85000">
                </div>
              </div>
              <div class="form-group" style="margin-top:0.25rem;">
                <label class="label">Описание</label>
                <textarea class="input" id="f-desc" placeholder="Расскажите об автомобиле, его особенностях и состоянии..."></textarea>
              </div>
            </div>
            <div class="form-actions">
              <div></div>
              <button class="btn btn-primary" onclick="nextStep(1)">Далее ${IC.arrow}</button>
            </div>
          </div>

          <div class="form-step ${state.listStep===2?'active':''}" id="step-2">
            <div class="glass" style="padding:1.5rem;border-radius:var(--radius);">
              <div class="form-row">
                <div class="form-group">
                  <label class="label">Пробег (км) *</label>
                  <input class="input" type="number" id="f-mileage" placeholder="15000">
                </div>
                <div class="form-group">
                  <label class="label">Цвет</label>
                  <input class="input" type="text" id="f-color" placeholder="Obsidian Black">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="label">Коробка передач</label>
                  <select class="input" id="f-transmission">
                    <option value="automatic">Автомат</option>
                    <option value="manual">Механика</option>
                    <option value="cvt">Вариатор</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="label">Тип топлива</label>
                  <select class="input" id="f-fuel">
                    <option value="gasoline">Бензин</option>
                    <option value="diesel">Дизель</option>
                    <option value="electric">Электро</option>
                    <option value="hybrid">Гибрид</option>
                  </select>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="label">Двигатель</label>
                  <input class="input" type="text" id="f-engine" placeholder="4.4L Twin-Turbo V8">
                </div>
                <div class="form-group">
                  <label class="label">Мощность</label>
                  <input class="input" type="text" id="f-power" placeholder="627 л.с.">
                </div>
              </div>
            </div>
            <div class="form-actions">
              <button class="btn btn-outline" onclick="prevStep(2)">${IC.arrowL} Назад</button>
              <button class="btn btn-primary" onclick="nextStep(2)">Далее ${IC.arrow}</button>
            </div>
          </div>

          <div class="form-step ${state.listStep===3?'active':''}" id="step-3">
            <div class="glass" style="padding:1.5rem;border-radius:var(--radius);">
              <div class="image-upload" onclick="document.getElementById('fileInput').click()">
                <div class="upload-icon" style="color:var(--primary)">${IC.upload}</div>
                <div class="upload-text">Нажмите для загрузки фотографий</div>
                <div class="upload-sub">PNG, JPG до 10 МБ (до 10 фото)</div>
              </div>
              <input type="file" id="fileInput" multiple accept="image/*" onchange="handleFiles(this.files)">
              <div id="photo-preview" style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.75rem;"></div>

              <div style="height:1px;background:var(--border);margin:1.25rem 0;"></div>

              <div class="form-row">
                <div class="form-group">
                  <label class="label">Ваше имя *</label>
                  <input class="input" type="text" id="f-name" placeholder="Артём К.">
                </div>
                <div class="form-group">
                  <label class="label">Телефон *</label>
                  <input class="input" type="tel" id="f-phone" placeholder="+7 (700) 000-00-00">
                </div>
              </div>
            </div>
            <div class="form-actions">
              <button class="btn btn-outline" onclick="prevStep(3)">${IC.arrowL} Назад</button>
              <button class="btn btn-primary btn-lg" onclick="submitForm()">Опубликовать объявление ${IC.star}</button>
            </div>
          </div>
        </div>

        <div class="success-screen" id="success-screen">
          <div class="success-icon" style="color:var(--primary)">${IC.check}</div>
          <div class="success-title">Объявление опубликовано!</div>
          <div class="success-sub">Ваш автомобиль успешно добавлен на AutoLux. Покупатели уже видят его в каталоге.</div>
          <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center;margin-top:0.5rem;">
            <button class="btn btn-primary" onclick="navigate('catalog')">Перейти в каталог</button>
            <button class="btn btn-outline" onclick="resetForm()">Добавить ещё</button>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function nextStep(current) {
  if (current === 1) {
    const make = document.getElementById('f-make')?.value;
    const model = document.getElementById('f-model')?.value;
    const year = document.getElementById('f-year')?.value;
    const price = document.getElementById('f-price')?.value;
    if (!make || !model || !year || !price) { showToast('Заполните все обязательные поля'); return; }
    state.formData = { ...state.formData, make, model, year, price, description: document.getElementById('f-desc')?.value };
  }
  if (current === 2) {
    const mileage = document.getElementById('f-mileage')?.value;
    if (!mileage) { showToast('Укажите пробег'); return; }
    state.formData = { ...state.formData, mileage, color: document.getElementById('f-color')?.value, transmission: document.getElementById('f-transmission')?.value, fuelType: document.getElementById('f-fuel')?.value, engine: document.getElementById('f-engine')?.value, power: document.getElementById('f-power')?.value };
  }
  state.listStep = current + 1;
  renderAll();
}

function prevStep(current) { state.listStep = current - 1; renderAll(); }

function handleFiles(files) {
  const preview = document.getElementById('photo-preview');
  if (!preview) return;
  preview.innerHTML = '';
  Array.from(files).slice(0, 10).forEach(f => {
    const url = URL.createObjectURL(f);
    const div = document.createElement('div');
    div.style.cssText = 'width:80px;height:60px;border-radius:6px;overflow:hidden;border:1px solid var(--border);';
    div.innerHTML = `<img src="${url}" style="width:100%;height:100%;object-fit:cover;">`;
    preview.appendChild(div);
  });
}

function submitForm() {
  const name = document.getElementById('f-name')?.value;
  const phone = document.getElementById('f-phone')?.value;
  if (!name || !phone) { showToast('Заполните имя и телефон'); return; }
  document.getElementById('list-form-container').style.display = 'none';
  document.getElementById('step-bar').style.display = 'none';
  const sc = document.getElementById('success-screen');
  sc.style.display = 'flex';
  sc.classList.add('show');
}

function resetForm() {
  state.listStep = 1;
  state.formData = {};
  renderAll();
}

// ══════════════════════════════════════
//  FAVORITES
// ══════════════════════════════════════
function renderFavorites() {
  const favCars = CARS.filter(c => state.favorites.includes(c.id));
  const totalVal = favCars.reduce((a, c) => a + c.price, 0);

  return `
  <div class="page-wrap">
    <div class="container">
      <div class="profile-header">
        <h1 class="section-title" style="font-size:2rem;">Избранное</h1>
        <div class="section-line"></div>
      </div>

      ${favCars.length > 0 ? `
      <div class="profile-stats">
        <div class="profile-stat glass">
          <div class="ps-label">Сохранено авто</div>
          <div class="ps-value">${favCars.length}</div>
        </div>
        <div class="profile-stat glass">
          <div class="ps-label">Общая стоимость</div>
          <div class="ps-value gold">$${totalVal.toLocaleString()}</div>
        </div>
        <div class="profile-stat glass">
          <div class="ps-label">Средняя цена</div>
          <div class="ps-value">$${favCars.length ? Math.round(totalVal/favCars.length).toLocaleString() : 0}</div>
        </div>
      </div>
      <div class="cars-grid">
        ${favCars.map(c => carCardHTML(c)).join('')}
      </div>` : `
      <div class="fav-empty">
        <div class="empty-icon">♡</div>
        <div class="empty-title">Избранных автомобилей нет</div>
        <div class="empty-sub">Нажмите на иконку сердечка на карточке автомобиля, чтобы сохранить его в избранное</div>
        <button class="btn btn-primary" style="margin-top:1.5rem;" onclick="navigate('catalog')">Смотреть каталог ${IC.arrow}</button>
      </div>`}
    </div>
  </div>`;
}

// ══════════════════════════════════════
//  MAIN RENDER
// ══════════════════════════════════════
function renderAll() {
  const main = document.getElementById('main-content');
  if (!main) return;

  let html = '';
  if (state.page === 'home') html = renderHome();
  else if (state.page === 'catalog') html = renderCatalog();
  else if (state.page === 'car') html = renderCarDetail();
  else if (state.page === 'list') html = renderListCar();
  else if (state.page === 'favorites') html = renderFavorites();

  main.innerHTML = html;
  updateNav();
  updateFavCount();
}

function updateFavCount() {
  const badge = document.getElementById('fav-count');
  if (!badge) return;
  badge.textContent = state.favorites.length;
  badge.style.display = state.favorites.length ? 'flex' : 'none';
}

// ══════════════════════════════════════
//  INIT
// ══════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  renderAll();

  // hamburger
  document.getElementById('hamburger')?.addEventListener('click', () => {
    document.getElementById('mobile-menu')?.classList.toggle('open');
  });
});
