// Sample Data
const flowerData = [
    { id: 1, name: "Midnight Roses", price: 85, stock: 12, category: "Bouquets", img: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Peach Peonies", price: 45, stock: 24, category: "Seasonal", img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=400&q=80" },
    { id: 3, name: "White Orchid Pot", price: 120, stock: 5, category: "Plants", img: "https://images.unsplash.com/photo-1599232452222-38ec97724a7d?auto=format&fit=crop&w=400&q=80" },
    { id: 4, name: "Tuscany Tulips", price: 38, stock: 40, category: "Bouquets", img: "https://images.unsplash.com/photo-1520323232435-5882ad34f7ae?auto=format&fit=crop&w=400&q=80" }
];

const orderData = [
    { id: "#PG-8801", user: "Alice Dupont", item: "Midnight Roses", status: "Delivered", date: "Apr 15" },
    { id: "#PG-8802", user: "Marc Evans", item: "Peach Peonies", status: "Pending", date: "Apr 17" },
    { id: "#PG-8803", user: "Sarah Jenkins", item: "White Orchid", status: "Delivered", date: "Apr 18" }
];

const messages = [
    { from: "Lily W.", text: "Can I add a custom note to the order?" },
    { from: "Robert K.", text: "The tulips were absolutely stunning!" }
];

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initNavigation();
    renderDashboard();
    renderOrders();
    renderProducts();
    renderStorefront();
});

// Navigation Controller
function initNavigation() {
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.view-section');
    const title = document.getElementById('page-title');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.dataset.target;

            // Update Active Link
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Update Section
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(target).classList.add('active');

            // Update Header Title
            title.innerText = link.querySelector('span').innerText;
        });
    });
}

// Render Dashboard Analytics
function renderDashboard() {
    const chart = document.getElementById('revenueChart');
    const data = [40, 65, 50, 85, 70, 95, 80]; // Mock heights in %
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    chart.innerHTML = data.map((val, i) => `
        <div class="bar-wrapper">
            <div class="bar" style="height: ${val}%" title="$${val * 10}"></div>
            <span style="font-size: 10px; color: var(--text-muted)">${days[i]}</span>
        </div>
    `).join('');

    const msgList = document.getElementById('msgList');
    msgList.innerHTML = messages.map(m => `
        <div style="padding: 10px 0; border-bottom: 1px solid var(--border)">
            <p style="font-size: 0.85rem; font-weight: 600;">${m.from}</p>
            <p style="font-size: 0.8rem; color: var(--text-muted)">${m.text}</p>
        </div>
    `).join('');
}

// Render Orders Table
function renderOrders() {
    const body = document.getElementById('ordersBody');
    body.innerHTML = orderData.map(o => `
        <tr>
            <td><strong>${o.id}</strong></td>
            <td>${o.user}</td>
            <td>${o.item}</td>
            <td><span class="status ${o.status.toLowerCase()}">${o.status}</span></td>
            <td>${o.date}</td>
        </tr>
    `).join('');
}

// Render Product List (Admin)
function renderProducts() {
    const list = document.getElementById('adminProductList');
    list.innerHTML = flowerData.map(f => `
        <div class="product-row">
            <img src="${f.img}" class="prod-img">
            <div>
                <p style="font-weight: 600;">${f.name}</p>
                <p style="font-size: 0.8rem; color: var(--text-muted)">${f.category}</p>
            </div>
            <p>$${f.price}</p>
            <p>${f.stock} in stock</p>
            <div style="display: flex; gap: 10px;">
                <button class="icon-btn" style="color: var(--text-muted)"><i data-lucide="edit-2"></i></button>
                <button class="icon-btn" style="color: var(--primary-pink)"><i data-lucide="trash-2"></i></button>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

// Render Storefront (Customer Preview)
function renderStorefront() {
    const grid = document.getElementById('storeGrid');
    grid.innerHTML = flowerData.map(f => `
        <div class="store-card">
            <img src="${f.img}" alt="${f.name}">
            <div class="store-card-content">
                <p style="font-size: 0.7rem; color: var(--primary-pink); text-transform: uppercase;">${f.category}</p>
                <h4 style="margin: 5px 0;">${f.name}</h4>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px;">
                    <span style="font-weight: 700; color: var(--luxury-gold);">$${f.price}</span>
                    <button class="btn-primary" style="padding: 5px 12px; font-size: 0.8rem;">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Theme Toggle Logic
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

themeBtn.addEventListener('click', () => {
    const body = document.body;
    if (body.getAttribute('data-theme') === 'light') {
        body.setAttribute('data-theme', 'dark');
        themeIcon.setAttribute('data-lucide', 'sun');
    } else {
        body.setAttribute('data-theme', 'light');
        themeIcon.setAttribute('data-lucide', 'moon');
    }
    lucide.createIcons();
});