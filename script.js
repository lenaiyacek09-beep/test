// ===== PRODUCT DATA =====
const products = [
    { id: 1, name: 'Kiro AI Pro', cat: 'ai', icon: 'fas fa-robot', color: '#4f46e5', desc: 'AI coding assistant premium untuk developer. Unlimited access semua model.', perks: ['Unlimited Usage','All AI Models','Priority Support','Code Generation'], oldPrice: 500000, price: 99000, period: '/bulan', badge: 'best' },
    { id: 2, name: 'Spotify Premium', cat: 'music', icon: 'fab fa-spotify', color: '#1DB954', desc: 'Streaming musik tanpa iklan, download offline, audio kualitas tinggi.', perks: ['No Ads','Offline Download','HiFi Audio','Unlimited Skip'], oldPrice: 149000, price: 25000, period: '/bulan', badge: 'hot' },
    { id: 3, name: 'Netflix Premium', cat: 'streaming', icon: 'fas fa-film', color: '#E50914', desc: 'Nonton film & series unlimited dengan kualitas 4K Ultra HD.', perks: ['4K Ultra HD','4 Devices','Download','All Content'], oldPrice: 186000, price: 45000, period: '/bulan', badge: 'hot' },
    { id: 4, name: 'ChatGPT Plus', cat: 'ai', icon: 'fas fa-brain', color: '#10a37f', desc: 'Akses GPT-4o, DALL-E, dan semua fitur premium OpenAI.', perks: ['GPT-4o Access','DALL-E 3','Advanced Analysis','Priority'], oldPrice: 320000, price: 75000, period: '/bulan', badge: '' },
    { id: 5, name: 'Canva Pro', cat: 'design', icon: 'fas fa-palette', color: '#7B2FF7', desc: 'Desain profesional dengan 100M+ template dan fitur AI.', perks: ['100M+ Templates','Brand Kit','Magic Resize','BG Remover'], oldPrice: 200000, price: 35000, period: '/bulan', badge: '' },
    { id: 6, name: 'YouTube Premium', cat: 'streaming', icon: 'fab fa-youtube', color: '#FF0000', desc: 'Tonton video tanpa iklan, background play, YouTube Music.', perks: ['No Ads','Background Play','YouTube Music','Download'], oldPrice: 109000, price: 20000, period: '/bulan', badge: '' },
    { id: 7, name: 'Figma Pro', cat: 'design', icon: 'fab fa-figma', color: '#F24E1E', desc: 'Collaboration design tool untuk tim dengan fitur unlimited.', perks: ['Unlimited Projects','Team Libraries','Dev Mode','Prototyping'], oldPrice: 180000, price: 40000, period: '/bulan', badge: '' },
    { id: 8, name: 'Disney+ Hotstar', cat: 'streaming', icon: 'fas fa-play', color: '#0063e5', desc: 'Streaming Marvel, Star Wars, Pixar, dan konten eksklusif Disney.', perks: ['4K Streaming','4 Devices','Download','Exclusive Content'], oldPrice: 159000, price: 30000, period: '/bulan', badge: '' },
    { id: 9, name: 'Claude Pro', cat: 'ai', icon: 'fas fa-message', color: '#d4a574', desc: 'AI assistant dari Anthropic dengan kemampuan analisis dokumen panjang.', perks: ['Extended Context','Priority Access','File Analysis','Artifacts'], oldPrice: 320000, price: 80000, period: '/bulan', badge: '' },
];

// ===== TESTIMONIALS DATA =====
const testimonials = [
    { name: 'Raka Pratama', initials: 'RP', product: 'Spotify Premium', quote: 'Udah 8 bulan langganan di sini, ga pernah ada masalah. Harga jauh lebih murah dari official. Mantap!' },
    { name: 'Dini Safitri', initials: 'DS', product: 'Netflix Premium', quote: 'Awalnya ragu, tapi ternyata beneran works. Nonton bareng keluarga jadi hemat banget.' },
    { name: 'Fajar Hidayat', initials: 'FH', product: 'Kiro AI Pro', quote: 'Sebagai developer, Kiro AI ini game changer. Koding jadi jauh lebih cepat. Worth every rupiah!' },
    { name: 'Anisa Rahma', initials: 'AR', product: 'Canva Pro', quote: 'Desain konten IG jadi gampang banget. Template-nya bagus-bagus, ga perlu hire designer lagi.' },
    { name: 'Bimo Ardiansyah', initials: 'BA', product: 'ChatGPT Plus', quote: 'GPT-4 emang beda kelas. Buat riset dan nulis artikel jadi super efisien. Recommended!' },
    { name: 'Sinta Dewi', initials: 'SD', product: 'YouTube Premium', quote: 'Akhirnya bisa nonton tanpa iklan. Background play juga enak buat dengerin podcast.' },
];

// ===== FAQ DATA =====
const faqs = [
    { q: 'Apakah akun yang dijual legal dan aman?', a: 'Ya, semua akun yang kami jual adalah akun resmi dengan metode berlangganan yang sah. Kami menggunakan metode family sharing dan regional pricing yang legal.' },
    { q: 'Berapa lama proses aktivasi setelah pembayaran?', a: 'Proses aktivasi hanya membutuhkan 1-5 menit setelah pembayaran dikonfirmasi. Pada jam sibuk, maksimal 30 menit.' },
    { q: 'Bagaimana jika akun bermasalah?', a: 'Kami memberikan garansi full replacement. Jika akun bermasalah dalam masa garansi, kami akan mengganti dengan akun baru tanpa biaya tambahan.' },
    { q: 'Metode pembayaran apa saja yang tersedia?', a: 'Kami menerima pembayaran via Dana, OVO, GoPay, ShopeePay, transfer bank (BCA, BRI, Mandiri, BNI), dan QRIS.' },
    { q: 'Apakah bisa request produk yang tidak ada di katalog?', a: 'Tentu! Silakan hubungi kami via WhatsApp untuk request produk digital lainnya. Kami akan coba carikan untuk Anda.' },
    { q: 'Apakah ada diskon untuk pembelian jangka panjang?', a: 'Ya! Kami memberikan diskon tambahan 10-20% untuk pembelian paket 3 bulan, 6 bulan, dan 12 bulan.' },
];


// ===== CART STATE =====
let cart = JSON.parse(localStorage.getItem('digimart_cart')) || [];

function saveCart() { localStorage.setItem('digimart_cart', JSON.stringify(cart)); }

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== FORMAT CURRENCY =====
function formatRp(num) { return 'Rp ' + num.toLocaleString('id-ID'); }

// ===== RENDER PRODUCTS =====
function renderProducts(filter = 'all') {
    const grid = document.getElementById('productGrid');
    const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);
    grid.innerHTML = filtered.map(p => `
        <div class="product-card ${p.badge}" data-category="${p.cat}">
            <div class="product-top">
                <div class="product-logo" style="background:${p.color}"><i class="${p.icon}"></i></div>
                <div>
                    <h3>${p.name}</h3>
                    <span class="product-cat">${p.cat.charAt(0).toUpperCase() + p.cat.slice(1)}</span>
                </div>
            </div>
            <p class="product-desc">${p.desc}</p>
            <ul class="product-perks">
                ${p.perks.map(pk => `<li><i class="fas fa-check"></i> ${pk}</li>`).join('')}
            </ul>
            <div class="product-bottom">
                <div class="product-price">
                    <span class="old">${formatRp(p.oldPrice)}</span>
                    <span class="current">${formatRp(p.price)}</span>
                    <span class="period">${p.period}</span>
                </div>
                <button class="btn-add-cart" onclick="addToCart(${p.id})" title="Tambah ke keranjang">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// ===== PRODUCT FILTERS =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderTestimonials();
    renderFAQ();
    updateCartUI();

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });
});


// ===== CART FUNCTIONS =====
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    const existing = cart.find(item => item.id === id);
    if (existing) {
        showToast(`${product.name} sudah ada di keranjang`, 'error');
        return;
    }
    cart.push({ id: product.id, name: product.name, price: product.price, color: product.color, icon: product.icon });
    saveCart();
    updateCartUI();
    showToast(`${product.name} ditambahkan ke keranjang`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
    showToast('Produk dihapus dari keranjang');
}

function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    const itemsEl = document.getElementById('cartItems');
    const footerEl = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');
    countEl.textContent = cart.length;
    if (cart.length === 0) {
        itemsEl.innerHTML = '<div class="cart-empty"><i class="fas fa-shopping-basket"></i><p>Keranjang masih kosong</p></div>';
        footerEl.style.display = 'none';
    } else {
        itemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-icon" style="background:${item.color}"><i class="${item.icon}"></i></div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>${formatRp(item.price)}/bulan</span>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
            </div>
        `).join('');
        footerEl.style.display = 'block';
        totalEl.textContent = formatRp(cart.reduce((sum, item) => sum + item.price, 0));
    }
}

// ===== CART SIDEBAR TOGGLE =====
const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');

cartIcon.addEventListener('click', () => { cartSidebar.classList.add('active'); cartOverlay.classList.add('active'); });
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
function closeCart() { cartSidebar.classList.remove('active'); cartOverlay.classList.remove('active'); }

// ===== CHECKOUT VIA WHATSAPP =====
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return;
    let msg = '🛒 *Pesanan Baru dari DigiMart*\n\n';
    cart.forEach(item => { msg += `• ${item.name} - ${formatRp(item.price)}/bulan\n`; });
    msg += `\n💰 *Total: ${formatRp(cart.reduce((s, i) => s + i.price, 0))}*\n\nMohon diproses ya, terima kasih!`;
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/6281234567890?text=${encoded}`, '_blank');
});


// ===== DARK MODE =====
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('digimart_theme') || 'light';
if (savedTheme === 'dark') { document.documentElement.setAttribute('data-theme', 'dark'); themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; }

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('digimart_theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('digimart_theme', 'dark');
    }
});

// ===== MOBILE NAV =====
const mobileToggle = document.getElementById('mobileToggle');
const mobileNav = document.getElementById('mobileNav');
mobileToggle.addEventListener('click', () => { mobileNav.classList.toggle('active'); });
document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => { mobileNav.classList.remove('active'); });
});

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 60) { navbar.style.borderBottomColor = 'var(--border)'; navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; }
    else { navbar.style.boxShadow = 'none'; }
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (link) {
            if (scrollY >= top && scrollY < top + height) { link.classList.add('active'); }
            else { link.classList.remove('active'); }
        }
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) { window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' }); }
    });
});

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) { backToTop.classList.add('visible'); }
    else { backToTop.classList.remove('visible'); }
});
backToTop.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });


// ===== TESTIMONIAL SLIDER =====
let testimonialIndex = 0;
function renderTestimonials() {
    const track = document.getElementById('testimonialTrack');
    track.innerHTML = testimonials.map(t => `
        <div class="testimonial-card">
            <div class="stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
            <p class="quote">"${t.quote}"</p>
            <div class="author">
                <div class="avatar">${t.initials}</div>
                <div class="author-info"><h4>${t.name}</h4><span>${t.product}</span></div>
            </div>
        </div>
    `).join('');
}

document.getElementById('prevTestimonial').addEventListener('click', () => { moveTestimonial(-1); });
document.getElementById('nextTestimonial').addEventListener('click', () => { moveTestimonial(1); });

function moveTestimonial(dir) {
    const track = document.getElementById('testimonialTrack');
    const cards = track.querySelectorAll('.testimonial-card');
    const cardWidth = cards[0].offsetWidth + 24;
    const maxIndex = Math.max(0, cards.length - Math.floor(track.parentElement.offsetWidth / cardWidth));
    testimonialIndex = Math.max(0, Math.min(testimonialIndex + dir, maxIndex));
    track.style.transform = `translateX(-${testimonialIndex * cardWidth}px)`;
}

// ===== FAQ ACCORDION =====
function renderFAQ() {
    const list = document.getElementById('faqList');
    list.innerHTML = faqs.map((f, i) => `
        <div class="faq-item${i === 0 ? ' active' : ''}">
            <button class="faq-question" onclick="toggleFAQ(this)">
                <span>${f.q}</span>
                <i class="fas fa-chevron-down"></i>
            </button>
            <div class="faq-answer"><p>${f.a}</p></div>
        </div>
    `).join('');
}

function toggleFAQ(btn) {
    const item = btn.parentElement;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
    if (!isActive) item.classList.add('active');
}

// ===== STATS COUNTER ANIMATION =====
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.stat-value').forEach(el => {
                const target = parseInt(el.dataset.target);
                animateValue(el, 0, target, 1500);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) statsObserver.observe(statsSection);

function animateValue(el, start, end, duration) {
    const range = end - start;
    let current = start;
    const increment = end > 100 ? Math.ceil(range / 60) : 1;
    const stepTime = Math.max(Math.floor(duration / (range / increment)), 20);
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) { current = end; clearInterval(timer); }
        el.textContent = current.toLocaleString('id-ID');
    }, stepTime);
}

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelectorAll('.product-card, .step-card, .testimonial-card, .contact-item, .faq-item').forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
            revealObserver.observe(el);
        });
    }, 100);
});

console.log('DigiMart v2.0 loaded');
