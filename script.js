// AutoMarket — Frontend funksiyalar
// Ma'lumotlar localStorage orqali saqlanadi va sahifalarda qayta ishlatiladi

const STORAGE_KEY = 'automarket_cars_v1';

// Dastlabki namunaviy e'lonlar (localStorage bo'sh bo'lsa ishlatiladi)
const DEFAULT_CARS = [
	{
		id: 1001,
		model: 'Chevrolet Malibu 2',
		price: 285000000,
		year: 2022,
		km: 23000,
		image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=1200',
		description: '1.5 Turbo, AT, to‘liq komplektatsiya, bitta qo‘l.'
	},
	{
		id: 1002,
		model: 'Kia K5',
		price: 320000000,
		year: 2023,
		km: 12000,
		image: 'https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg?auto=compress&cs=tinysrgb&w=1200',
		description: 'Yangi kabi holatda, servisdan o‘tgan.'
	},
	{
		id: 1003,
		model: 'Chevrolet Cobalt',
		price: 108000000,
		year: 2020,
		km: 54000,
		image: 'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1200',
		description: 'Iqtisodiy, muvozanatli, toza salon.'
	}
];

// Util funksiyalar
function getPlaceholderImage() {
	return 'https://images.unsplash.com/photo-1549924231-f129b911e442?q=80&w=1600&auto=format&fit=crop';
}
function formatPrice(num) {
	try {
		return new Intl.NumberFormat('uz-UZ').format(num) + ' so‘m';
	} catch {
		return String(num) + ' so‘m';
	}
}
function formatKm(num) {
	try {
		return new Intl.NumberFormat('uz-UZ').format(num) + ' km';
	} catch {
		return String(num) + ' km';
	}
}
function escapeHtml(str) {
	return String(str)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#039;');
}
function generateId() {
	return Date.now();
}

// localStorage bilan ishlash
function loadCars() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return null;
		return parsed;
	} catch {
		return null;
	}
}
function saveCars(cars) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
}
function getCars() {
	const stored = loadCars();
	if (stored && stored.length) {
		return stored;
	}
	// Agar bo'sh bo'lsa, default ma'lumotlarni o'rnatamiz
	saveCars(DEFAULT_CARS);
	return DEFAULT_CARS.slice();
}
function addCar(car) {
	const cars = getCars();
	cars.unshift(car); // yangi e'lonlarni oldinga qo'yamiz
	saveCars(cars);
}

// Qidiruv va saralash
function filterCars(cars, query) {
	if (!query) return cars;
	const q = String(query).toLowerCase();
	return cars.filter(c => {
		const byModel = c.model.toLowerCase().includes(q);
		const byYear = String(c.year).includes(q);
		const byPrice = String(c.price).includes(q);
		return byModel || byYear || byPrice;
	});
}
function sortCars(cars, mode) {
	const copy = cars.slice();
	switch (mode) {
		case 'priceAsc':
			return copy.sort((a, b) => a.price - b.price);
		case 'priceDesc':
			return copy.sort((a, b) => b.price - a.price);
		case 'yearDesc':
			return copy.sort((a, b) => b.year - a.year);
		case 'kmAsc':
			return copy.sort((a, b) => a.km - b.km);
		case 'recommended':
		default:
			return copy; // hech qanday o'zgarishsiz
	}
}

// Kartalarni chizish
function renderCars(container, cars) {
	if (!container) return;
	if (!cars.length) {
		container.innerHTML = '<div class="empty">E’lonlar hozircha yo‘q.</div>';
		return;
	}
	container.innerHTML = cars.map(car => `
		<article class="card">
			<img class="card-image" src="${escapeHtml(car.image || getPlaceholderImage())}" alt="${escapeHtml(car.model)}" />
			<div class="card-body">
				<h3 class="card-title">${escapeHtml(car.model)}</h3>
				<div class="price">${formatPrice(car.price)}</div>
				<div class="card-meta">
					<span>Yil: ${car.year}</span>
					<span>Yurishi: ${formatKm(car.km)}</span>
				</div>
				<p class="muted">${escapeHtml(car.description || 'Tavsif mavjud emas')}</p>
				<div class="card-actions">
					<a class="btn btn-outline" href="details.html?id=${encodeURIComponent(car.id)}">Batafsil</a>
					<button class="btn btn-primary" onclick="alert('Moshina sotib olindi!')">Sotib olish</button>
				</div>
			</div>
		</article>
	`).join('');
}

// Globalga kerakli funksiyalarni ulab qo'yamiz (HTML eventlar uchun)
window.getCars = getCars;
window.addCar = addCar;
window.filterCars = filterCars;
window.sortCars = sortCars;
window.renderCars = renderCars;
window.formatPrice = formatPrice;
window.formatKm = formatKm;
window.escapeHtml = escapeHtml;
window.getPlaceholderImage = getPlaceholderImage;
window.generateId = generateId;


