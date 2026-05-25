// ===== ADMIN DATA =====
const adminProducts = [
    { id: 1, name: 'Kiro AI Pro', cat: 'ai', icon: 'fas fa-robot', color: '#4f46e5', desc: 'AI coding assistant premium', perks: ['Unlimited Usage','All AI Models','Priority Support','Code Generation'], oldPrice: 500000, price: 99000, status: 'active', sold: 124 },
    { id: 2, name: 'Spotify Premium', cat: 'music', icon: 'fab fa-spotify', color: '#1DB954', desc: 'Streaming musik tanpa iklan', perks: ['No Ads','Offline Download','HiFi Audio','Unlimited Skip'], oldPrice: 149000, price: 25000, status: 'active', sold: 312 },
    { id: 3, name: 'Netflix Premium', cat: 'streaming', icon: 'fas fa-film', color: '#E50914', desc: 'Film & series 4K Ultra HD', perks: ['4K Ultra HD','4 Devices','Download','All Content'], oldPrice: 186000, price: 45000, status: 'active', sold: 287 },
    { id: 4, name: 'ChatGPT Plus', cat: 'ai', icon: 'fas fa-brain', color: '#10a37f', desc: 'GPT-4o dan semua fitur premium', perks: ['GPT-4o Access','DALL-E 3','Advanced Analysis','Priority'], oldPrice: 320000, price: 75000, status: 'active', sold: 156 },
    { id: 5, name: 'Canva Pro', cat: 'design', icon: 'fas fa-palette', color: '#7B2FF7', desc: 'Desain profesional unlimited', perks: ['100M+ Templates','Brand Kit','Magic Resize','BG Remover'], oldPrice: 200000, price: 35000, status: 'active', sold: 198 },
    { id: 6, name: 'YouTube Premium', cat: 'streaming', icon: 'fab fa-youtube', color: '#FF0000', desc: 'Tanpa iklan + YouTube Music', perks: ['No Ads','Background Play','YouTube Music','Download'], oldPrice: 109000, price: 20000, status: 'active', sold: 245 },
    { id: 7, name: 'Figma Pro', cat: 'design', icon: 'fab fa-figma', color: '#F24E1E', desc: 'Collaboration design tool', perks: ['Unlimited Projects','Team Libraries','Dev Mode','Prototyping'], oldPrice: 180000, price: 40000, status: 'active', sold: 89 },
    { id: 8, name: 'Disney+ Hotstar', cat: 'streaming', icon: 'fas fa-play', color: '#0063e5', desc: 'Marvel, Star Wars, Pixar', perks: ['4K Streaming','4 Devices','Download','Exclusive Content'], oldPrice: 159000, price: 30000, status: 'active', sold: 134 },
    { id: 9, name: 'Claude Pro', cat: 'ai', icon: 'fas fa-message', color: '#d4a574', desc: 'AI assistant Anthropic', perks: ['Extended Context','Priority Access','File Analysis','Artifacts'], oldPrice: 320000, price: 80000, status: 'active', sold: 67 },
];

const adminOrders = [
    { id: 'ORD-001', customer: 'Raka Pratama', email: 'raka@gmail.com', product: 'Spotify Premium', amount: 25000, status: 'completed', date: '2026-05-24' },
    { id: 'ORD-002', customer: 'Dini Safitri', email: 'dini@gmail.com', product: 'Netflix Premium', amount: 45000, status: 'completed', date: '2026-05-24' },
    { id: 'ORD-003', customer: 'Bimo Ardiansyah', email: 'bimo@gmail.com', product: 'ChatGPT Plus', amount: 75000, status: 'processing', date: '2026-05-25' },
    { id: 'ORD-004', customer: 'Anisa Rahma', email: 'anisa@gmail.com', product: 'Canva Pro', amount: 35000, status: 'pending', date: '2026-05-25' },
    { id: 'ORD-005', customer: 'Fajar Hidayat', email: 'fajar@gmail.com', product: 'Kiro AI Pro', amount: 99000, status: 'completed', date: '2026-05-23' },
    { id: 'ORD-006', customer: 'Sinta Dewi', email: 'sinta@gmail.com', product: 'YouTube Premium', amount: 20000, status: 'completed', date: '2026-05-23' },
    { id: 'ORD-007', customer: 'Ahmad Rizki', email: 'ahmad@gmail.com', product: 'Spotify Premium', amount: 25000, status: 'cancelled', date: '2026-05-22' },
    { id: 'ORD-008', customer: 'Maya Putri', email: 'maya@gmail.com', product: 'Figma Pro', amount: 40000, status: 'processing', date: '2026-05-25' },
    { id: 'ORD-009', customer: 'Dedi Kurniawan', email: 'dedi@gmail.com', product: 'Netflix Premium', amount: 45000, status: 'pending', date: '2026-05-25' },
    { id: 'ORD-010', customer: 'Lisa Permata', email: 'lisa@gmail.com', product: 'Claude Pro', amount: 80000, status: 'completed', date: '2026-05-22' },
];

const adminCustomers = [
    { name: 'Raka Pratama', email: 'raka@gmail.com', wa: '0812-3456-7001', orders: 5, spend: 245000, joined: '2026-01-15' },
    { name: 'Dini Safitri', email: 'dini@gmail.com', wa: '0812-3456-7002', orders: 3, spend: 135000, joined: '2026-02-03' },
    { name: 'Bimo Ardiansyah', email: 'bimo@gmail.com', wa: '0812-3456-7003', orders: 8, spend: 520000, joined: '2025-11-20' },
    { name: 'Anisa Rahma', email: 'anisa@gmail.com', wa: '0812-3456-7004', orders: 4, spend: 190000, joined: '2026-03-08' },
    { name: 'Fajar Hidayat', email: 'fajar@gmail.com', wa: '0812-3456-7005', orders: 12, spend: 980000, joined: '2025-08-14' },
    { name: 'Sinta Dewi', email: 'sinta@gmail.com', wa: '0812-3456-7006', orders: 2, spend: 65000, joined: '2026-04-22' },
    { name: 'Ahmad Rizki', email: 'ahmad@gmail.com', wa: '0812-3456-7007', orders: 6, spend: 310000, joined: '2025-12-01' },
    { name: 'Maya Putri', email: 'maya@gmail.com', wa: '0812-3456-7008', orders: 3, spend: 155000, joined: '2026-04-10' },
];


// ===== LOGIN SYSTEM =====
const loginScreen = document.getElementById('loginScreen');
const adminLayout = document.getElementById('adminLayout');
const loginForm = document.getElementById('loginForm');

// Check session
if (sessionStorage.getItem('admin_logged_in')) {
    loginScreen.style.display = 'none';
    adminLayout.style.display = 'flex';
    initAdmin();
}

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('loginUser').value;
    const pass = document.getElementById('loginPass').value;
    if (user === 'admin' && pass === 'admin123') {
        sessionStorage.setItem('admin_logged_in', 'true');
        loginScreen.style.display = 'none';
        adminLayout.style.display = 'flex';
        initAdmin();
    } else {
        alert('Username atau password salah!');
    }
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem('admin_logged_in');
    loginScreen.style.display = 'flex';
    adminLayout.style.display = 'none';
});

// ===== INIT ADMIN =====
function initAdmin() {
    renderDashboard();
    renderProductsTable();
    renderOrdersTable();
    renderCustomersTable();
    initChart();
    initNavigation();
    initSidebar();
    initTheme();
    initModal();
    initOrderFilters();
    initSearch();
}

// ===== HELPERS =====
function formatRp(num) { return 'Rp ' + num.toLocaleString('id-ID'); }


// ===== NAVIGATION =====
function initNavigation() {
    document.querySelectorAll('.nav-item[data-page]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            switchPage(page);
        });
    });
    document.querySelectorAll('.link[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchPage(link.dataset.page);
        });
    });
}

function switchPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const target = document.getElementById(`page-${page}`);
    if (target) target.classList.add('active');
    const navItem = document.querySelector(`.nav-item[data-page="${page}"]`);
    if (navItem) navItem.classList.add('active');
    const titles = { dashboard: 'Dashboard', products: 'Produk', orders: 'Pesanan', customers: 'Pelanggan', settings: 'Pengaturan' };
    document.getElementById('pageTitle').textContent = titles[page] || 'Dashboard';
    // Close sidebar on mobile
    document.getElementById('sidebar').classList.remove('active');
}

// ===== SIDEBAR MOBILE =====
function initSidebar() {
    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('active');
    });
    document.getElementById('sidebarClose').addEventListener('click', () => {
        document.getElementById('sidebar').classList.remove('active');
    });
}

// ===== DARK MODE =====
function initTheme() {
    const btn = document.getElementById('adminThemeToggle');
    const saved = localStorage.getItem('admin_theme');
    if (saved === 'dark') { document.documentElement.setAttribute('data-theme', 'dark'); btn.innerHTML = '<i class="fas fa-sun"></i>'; }
    btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        if (current === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            btn.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('admin_theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            btn.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('admin_theme', 'dark');
        }
    });
}


// ===== DASHBOARD =====
function renderDashboard() {
    // Recent Orders
    const recentEl = document.getElementById('recentOrders');
    recentEl.innerHTML = adminOrders.slice(0, 5).map(o => `
        <div class="order-row">
            <span class="order-id">${o.id}</span>
            <span class="order-name">${o.customer}</span>
            <span class="status-dot ${o.status}">${o.status}</span>
            <span class="order-amount">${formatRp(o.amount)}</span>
        </div>
    `).join('');

    // Top Products
    const topEl = document.getElementById('topProducts');
    const sorted = [...adminProducts].sort((a, b) => b.sold - a.sold).slice(0, 5);
    topEl.innerHTML = sorted.map(p => `
        <div class="top-product-row">
            <div class="tp-icon" style="background:${p.color}"><i class="${p.icon}"></i></div>
            <div class="tp-info"><h4>${p.name}</h4><span>${p.cat}</span></div>
            <span class="tp-sales">${p.sold} terjual</span>
        </div>
    `).join('');
}

// ===== CHART =====
function initChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
            datasets: [{
                label: 'Pendapatan',
                data: [1800000, 2200000, 1600000, 2800000, 3200000, 2100000, 1900000],
                backgroundColor: 'rgba(79, 70, 229, 0.8)',
                borderRadius: 6,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.04)' },
                    ticks: { callback: v => 'Rp ' + (v/1000000).toFixed(1) + 'jt', font: { size: 11 } }
                },
                x: { grid: { display: false }, ticks: { font: { size: 12 } } }
            }
        }
    });
}

// ===== PRODUCTS TABLE =====
function renderProductsTable(data = adminProducts) {
    const tbody = document.getElementById('productsTableBody');
    tbody.innerHTML = data.map(p => `
        <tr>
            <td>
                <div class="product-cell">
                    <div class="p-icon" style="background:${p.color}"><i class="${p.icon}"></i></div>
                    <span>${p.name}</span>
                </div>
            </td>
            <td>${p.cat}</td>
            <td>${formatRp(p.price)}</td>
            <td><span class="status-dot completed">${p.status}</span></td>
            <td>${p.sold}</td>
            <td>
                <div class="table-actions">
                    <button title="Edit" onclick="editProduct(${p.id})"><i class="fas fa-pen"></i></button>
                    <button class="delete" title="Hapus" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
}


// ===== ORDERS TABLE =====
function renderOrdersTable(data = adminOrders) {
    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = data.map(o => `
        <tr>
            <td><strong>${o.id}</strong></td>
            <td>${o.customer}</td>
            <td>${o.product}</td>
            <td>${formatRp(o.amount)}</td>
            <td><span class="status-dot ${o.status}">${o.status}</span></td>
            <td>${o.date}</td>
            <td>
                <div class="table-actions">
                    <button title="Update Status" onclick="updateOrderStatus('${o.id}')"><i class="fas fa-sync"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
}

function initOrderFilters() {
    document.querySelectorAll('.filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const status = btn.dataset.status;
            if (status === 'all') renderOrdersTable();
            else renderOrdersTable(adminOrders.filter(o => o.status === status));
        });
    });
}

function updateOrderStatus(orderId) {
    const order = adminOrders.find(o => o.id === orderId);
    if (!order) return;
    const statuses = ['pending', 'processing', 'completed', 'cancelled'];
    const currentIdx = statuses.indexOf(order.status);
    const nextIdx = (currentIdx + 1) % statuses.length;
    order.status = statuses[nextIdx];
    renderOrdersTable();
    renderDashboard();
}

// ===== CUSTOMERS TABLE =====
function renderCustomersTable(data = adminCustomers) {
    const tbody = document.getElementById('customersTableBody');
    tbody.innerHTML = data.map(c => `
        <tr>
            <td><strong>${c.name}</strong></td>
            <td>${c.email}</td>
            <td>${c.wa}</td>
            <td>${c.orders}</td>
            <td>${formatRp(c.spend)}</td>
            <td>${c.joined}</td>
        </tr>
    `).join('');
}

// ===== SEARCH =====
function initSearch() {
    const productSearch = document.getElementById('productSearch');
    if (productSearch) {
        productSearch.addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase();
            const filtered = adminProducts.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
            renderProductsTable(filtered);
        });
    }
    const orderSearch = document.getElementById('orderSearch');
    if (orderSearch) {
        orderSearch.addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase();
            const filtered = adminOrders.filter(o => o.customer.toLowerCase().includes(q) || o.product.toLowerCase().includes(q) || o.id.toLowerCase().includes(q));
            renderOrdersTable(filtered);
        });
    }
    const customerSearch = document.getElementById('customerSearch');
    if (customerSearch) {
        customerSearch.addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase();
            const filtered = adminCustomers.filter(c => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
            renderCustomersTable(filtered);
        });
    }
}


// ===== PRODUCT MODAL (ADD/EDIT) =====
let editingProductId = null;

function initModal() {
    const modal = document.getElementById('productModal');
    const addBtn = document.getElementById('addProductBtn');
    const closeBtn = document.getElementById('modalClose');
    const cancelBtn = document.getElementById('modalCancel');
    const saveBtn = document.getElementById('modalSave');

    addBtn.addEventListener('click', () => {
        editingProductId = null;
        document.getElementById('modalTitle').textContent = 'Tambah Produk';
        clearModalForm();
        modal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    cancelBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });

    saveBtn.addEventListener('click', saveProduct);
}

function clearModalForm() {
    document.getElementById('pName').value = '';
    document.getElementById('pCategory').value = 'streaming';
    document.getElementById('pDesc').value = '';
    document.getElementById('pOldPrice').value = '';
    document.getElementById('pPrice').value = '';
    document.getElementById('pIcon').value = '';
    document.getElementById('pColor').value = '#4f46e5';
    document.getElementById('pPerks').value = '';
}

function editProduct(id) {
    const product = adminProducts.find(p => p.id === id);
    if (!product) return;
    editingProductId = id;
    document.getElementById('modalTitle').textContent = 'Edit Produk';
    document.getElementById('pName').value = product.name;
    document.getElementById('pCategory').value = product.cat;
    document.getElementById('pDesc').value = product.desc;
    document.getElementById('pOldPrice').value = product.oldPrice;
    document.getElementById('pPrice').value = product.price;
    document.getElementById('pIcon').value = product.icon;
    document.getElementById('pColor').value = product.color;
    document.getElementById('pPerks').value = product.perks.join(', ');
    document.getElementById('productModal').classList.add('active');
}

function saveProduct() {
    const name = document.getElementById('pName').value.trim();
    const cat = document.getElementById('pCategory').value;
    const desc = document.getElementById('pDesc').value.trim();
    const oldPrice = parseInt(document.getElementById('pOldPrice').value) || 0;
    const price = parseInt(document.getElementById('pPrice').value) || 0;
    const icon = document.getElementById('pIcon').value.trim() || 'fas fa-box';
    const color = document.getElementById('pColor').value;
    const perks = document.getElementById('pPerks').value.split(',').map(s => s.trim()).filter(Boolean);

    if (!name || !price) { alert('Nama dan harga wajib diisi!'); return; }

    if (editingProductId) {
        const idx = adminProducts.findIndex(p => p.id === editingProductId);
        if (idx !== -1) {
            adminProducts[idx] = { ...adminProducts[idx], name, cat, desc, oldPrice, price, icon, color, perks };
        }
    } else {
        const newId = Math.max(...adminProducts.map(p => p.id)) + 1;
        adminProducts.push({ id: newId, name, cat, icon, color, desc, perks, oldPrice, price, status: 'active', sold: 0 });
    }

    renderProductsTable();
    renderDashboard();
    document.getElementById('productModal').classList.remove('active');
}

function deleteProduct(id) {
    if (!confirm('Hapus produk ini?')) return;
    const idx = adminProducts.findIndex(p => p.id === id);
    if (idx !== -1) adminProducts.splice(idx, 1);
    renderProductsTable();
    renderDashboard();
}

console.log('DigiMart Admin Panel loaded');
