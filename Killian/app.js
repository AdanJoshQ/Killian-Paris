/* ========================
   KILIAN PARIS — Frontend JS
   ======================== */

// ── CART STATE ──
let cart = JSON.parse(localStorage.getItem('kilian_cart') || '[]');

// ── CURSOR ──
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor scale on interactive elements
const interactives = document.querySelectorAll('a, button, .collection-card, .pillar, .testimonial-card');
interactives.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
    cursor.style.background = 'rgba(201, 169, 110, 0.4)';
    follower.style.width = '60px';
    follower.style.height = '60px';
    follower.style.borderColor = 'rgba(201, 169, 110, 0.6)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursor.style.background = '#c9a96e';
    follower.style.width = '36px';
    follower.style.height = '36px';
    follower.style.borderColor = 'rgba(201, 169, 110, 0.5)';
  });
});

// ── NAV SCROLL ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

// Open cart on clicking cart icon
document.querySelector('.cart-link').addEventListener('click', (e) => {
  e.preventDefault();
  openCart();
});

// ── CART FUNCTIONS ──
function addToCart(name, price) {
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  saveCart();
  updateCartUI();
  openCart();
  showToast(`Added: ${name}`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('kilian_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const countEl = document.querySelector('.cart-count');
  const total = cart.reduce((s, i) => s + i.qty, 0);
  countEl.textContent = total;

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="cart-empty">Your cart is empty.<br><em>Discover a fragrance.</em></p>';
    footerEl.style.display = 'none';
    return;
  }

  footerEl.style.display = 'block';
  let html = '';
  cart.forEach((item, i) => {
    html += `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>Qty: ${item.qty} &nbsp;·&nbsp; EAU DE PARFUM</p>
        </div>
        <div class="cart-item-right">
          <span class="cart-item-price">$${item.price * item.qty}</span>
          <button class="cart-item-remove" onclick="removeFromCart(${i})">✕</button>
        </div>
      </div>
    `;
  });
  itemsEl.innerHTML = html;

  const grandTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  totalEl.textContent = `$${grandTotal}`;
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function checkout() {
  showToast('Redirecting to secure checkout...');
  setTimeout(() => {
    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
    showToast('Thank you for your order!');
  }, 1500);
}

// ── TOAST ──
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

// ── NEWSLETTER ──
function handleNewsletter() {
  const input = document.getElementById('emailInput');
  const email = input.value.trim();
  if (!email || !email.includes('@')) {
    showToast('Please enter a valid email address.');
    return;
  }
  input.value = '';
  showToast('Welcome to the House of KILIAN PARIS ✦');
}

// Allow Enter key in newsletter
document.getElementById('emailInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleNewsletter();
});

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll(
  '.collection-card, .pillar, .testimonial-card, .section-header, .story-body, .stat, .discovery-text, .discovery-visual, .footer-col'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      // Stagger within parent
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sib, i) => {
        if (sib === entry.target) delay = i * 80;
      });
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// ── PARALLAX SUBTLE ──
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');
  if (orb1) orb1.style.transform = `translateY(${scrolled * 0.15}px)`;
  if (orb2) orb2.style.transform = `translateY(${scrolled * -0.08}px)`;
}, { passive: true });

// ── COLLECTION CARD — tilt effect ──
document.querySelectorAll('.collection-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    card.style.transform = `translateY(-4px) rotateX(${y}deg) rotateY(${x}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease, border-color 0.4s';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});

// ── INIT ──
updateCartUI();

// Smooth anchor scrolling
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

console.log('%cKILIAN PARIS', 'font-size:24px; color:#c9a96e; font-family:serif; letter-spacing:8px;');
console.log('%cLuxury Fragrance House — Est. 2007', 'color:#7a6e5c; font-size:12px;');
