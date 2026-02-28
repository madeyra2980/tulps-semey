// ===== HEADER SCROLL =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

// ===== BURGER MENU =====
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// ===== ORDER MODAL =====
function order(name) {
  document.getElementById('modalBouquet').textContent = '«' + name + '»';
  document.getElementById('modalOverlay').classList.add('active');
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ===== CONTACT FORM =====
function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('orderForm');
  const success = document.getElementById('successMsg');
  form.style.display = 'none';
  success.style.display = 'block';
}

// ===== CALCULATOR =====
// ===== CALCULATOR =====
const PRICE_PER_STEM = 800;

function updateCalc() {
  const input = document.getElementById('calcQty');
  const result = document.getElementById('calcResult');
  const orderBtn = document.getElementById('calcOrderBtn');
  if (!input || !result) return;

  const qty = Math.max(1, parseInt(input.value) || 1);
  input.value = qty;

  const total = qty * PRICE_PER_STEM;

  result.innerHTML = `
    <div class="calc-row"><span>Количество:</span><strong>${qty} шт.</strong></div>
    <div class="calc-row"><span>Цена за 1 шт:</span><strong>${PRICE_PER_STEM} ₸</strong></div>
    <div class="calc-row calc-total-row"><span>Итого:</span><strong>${total.toLocaleString('ru')} ₸</strong></div>
  `;

  // Update WhatsApp order button with prefilled message
  const msg = encodeURIComponent(
    `Привет! Хочу заказать ${qty} тюльпанов. Итого: ${total.toLocaleString('ru')} ₸`
  );
  orderBtn.href = `https://wa.me/77077523317?text=${msg}`;
}

function changeQty(delta) {
  const input = document.getElementById('calcQty');
  const current = parseInt(input.value) || 1;
  input.value = Math.max(1, current + delta);
  updateCalc();
}

function setQty(n) {
  document.getElementById('calcQty').value = n;
  updateCalc();

  // Highlight active preset
  document.querySelectorAll('.calc-presets button').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.textContent) === n);
  });
}

// Run on load
document.addEventListener('DOMContentLoaded', () => {
  updateCalc();
});

// ===== SMOOTH APPEAR =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .why-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});
