/* ES Podcast Studio — Global JS */

// Top CTA bar (above header)
function initTopBar() {
  if (document.body.classList.contains('book-landing')) return;
  if (document.querySelector('.top-cta-bar')) return;

  const script = document.querySelector('script[src*="main.js"]');
  const base = script ? script.getAttribute('src').replace(/js\/main\.js.*$/, '') : '';

  const bar = document.createElement('div');
  bar.className = 'top-cta-bar';
  bar.setAttribute('role', 'banner');
  bar.innerHTML = `
    <div class="container top-cta-bar__inner">
      <span class="top-cta-bar__text">📍 Sector 63, Noida · Premium podcast studio from ₹1999/hr</span>
      <div class="top-cta-bar__actions">
        <a href="tel:+918709328057" class="top-cta-link">📞 Call Now</a>
        <a href="https://wa.me/918709328057?text=Hi!%20I%20want%20to%20book%20a%20session%20at%20ES%20Podcast%20Studio" class="top-cta-link top-cta-link--wa" target="_blank" rel="noopener">WhatsApp</a>
        <a href="${base}contact.html" class="top-cta-btn">Book Now</a>
      </div>
    </div>
  `;

  document.body.insertBefore(bar, document.body.firstChild);
  document.body.classList.add('has-topbar');
}
initTopBar();

// Sticky navbar
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// Mobile navigation
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  let overlay = document.getElementById('navOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'navOverlay';
    overlay.className = 'nav-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(overlay);
  }

  const setOpen = (open) => {
    hamburger.classList.toggle('open', open);
    navLinks.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    document.body.classList.toggle('nav-open', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      const first = navLinks.querySelector('a');
      if (first) setTimeout(() => first.focus(), 100);
    }
  };

  hamburger.setAttribute('aria-controls', 'navMenu');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', 'Open menu');
  navLinks.id = 'navMenu';

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!navLinks.classList.contains('open'));
  });

  overlay.addEventListener('click', () => setOpen(false));

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      setOpen(false);
      hamburger.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navLinks.classList.contains('open')) {
      setOpen(false);
    }
  });
}
initMobileNav();

// FAQ accordion
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = answer.classList.contains('open');
  document.querySelectorAll('.faq-a').forEach((a) => a.classList.remove('open'));
  document.querySelectorAll('.faq-q').forEach((b) => b.classList.remove('open'));
  if (!isOpen) {
    answer.classList.add('open');
    btn.classList.add('open');
  }
}
window.toggleFaq = toggleFaq;

// Pre-select package from URL ?plan=
function initPlanFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const plan = params.get('plan');
  if (!plan) return;
  const map = {
    basic: 'Basic Studio ₹1999/hr',
    pro: 'Pro Studio ₹2999/hr',
    editing: 'Editing Package ₹5000',
  };
  const value = map[plan.toLowerCase()];
  if (!value) return;
  const radio = document.querySelector(`input[name="package"][value="${value}"]`);
  if (radio) radio.checked = true;
}
initPlanFromUrl();

// Booking form — Web3Forms (FormSubmit returns 522 / server down)
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const STUDIO_EMAIL = 'espodcaststudionoida@gmail.com';

function getWeb3FormsKey() {
  return (window.ES_FORM_CONFIG && window.ES_FORM_CONFIG.web3formsAccessKey) || '';
}

function buildBookingPayload(fd) {
  return {
    access_key: getWeb3FormsKey(),
    subject: 'New Studio Booking — ES Podcast Studio',
    from_name: 'ES Podcast Studio Website',
    name: fd.get('name'),
    phone: fd.get('phone'),
    email: fd.get('email'),
    date: fd.get('date'),
    hours: fd.get('hours'),
    time: fd.get('time'),
    package: fd.get('package'),
    guests: fd.get('guests'),
    message: fd.get('message') || '—',
    botcheck: '',
  };
}

function buildWhatsAppBookingUrl(fd) {
  const msg = [
    'Hi! I want to book a session at ES Podcast Studio.',
    `Name: ${fd.get('name')}`,
    `WhatsApp: ${fd.get('phone')}`,
    `Email: ${fd.get('email')}`,
    `Date: ${fd.get('date')}`,
    `Duration: ${fd.get('hours')}`,
    `Time slot: ${fd.get('time')}`,
    `Package: ${fd.get('package')}`,
    `Persons: ${fd.get('guests')}`,
    fd.get('message') ? `Notes: ${fd.get('message')}` : '',
  ]
    .filter(Boolean)
    .join('\n');
  return `https://wa.me/918709328057?text=${encodeURIComponent(msg)}`;
}

function initBookingModal() {
  if (document.getElementById('bookingModal')) return;
  const modal = document.createElement('div');
  modal.id = 'bookingModal';
  modal.className = 'booking-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'bookingModalTitle');
  modal.innerHTML = `
    <div class="booking-modal__backdrop" data-close-modal></div>
    <div class="booking-modal__box">
      <div class="booking-modal__icon">✓</div>
      <h2 id="bookingModalTitle">Request received!</h2>
      <p>Thank you for booking with ES Podcast Studio. Our team will connect with you shortly and let you know if your preferred slot is available or not.</p>
      <p class="booking-modal__sub">We'll reach you on WhatsApp and email within 30 minutes.</p>
      <button type="button" class="btn-primary booking-modal__btn" data-close-modal>Got it</button>
    </div>
  `;
  document.body.appendChild(modal);
  modal.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => hideBookingModal());
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideBookingModal();
  });
}

function showBookingModal() {
  initBookingModal();
  const modal = document.getElementById('bookingModal');
  modal.classList.add('open');
  document.body.classList.add('modal-open');
  modal.querySelector('.booking-modal__btn')?.focus();
}

function hideBookingModal() {
  const modal = document.getElementById('bookingModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.classList.remove('modal-open');
}

async function submitBookingForm(e) {
  e.preventDefault();
  const form = e.target;

  if (form.querySelector('[name="_honey"]')?.value || form.querySelector('[name="botcheck"]')?.checked) return;

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const submitBtn = form.querySelector('[type="submit"]');
  const statusEl = document.getElementById('formStatus');
  const originalHtml = submitBtn?.innerHTML;

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
  }
  if (statusEl) statusEl.textContent = '';

  const fd = new FormData(form);
  const accessKey = getWeb3FormsKey();

  if (!accessKey) {
    if (statusEl) {
      statusEl.innerHTML =
        'Email service not configured yet. <a href="' +
        buildWhatsAppBookingUrl(fd) +
        '" target="_blank" rel="noopener" style="color:var(--accent)">Send booking via WhatsApp →</a>';
      statusEl.className = 'form-status form-status--error';
    }
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml || 'Confirm My Booking Request';
    }
    return;
  }

  try {
    const res = await fetch(WEB3FORMS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(buildBookingPayload(fd)),
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok && data.success) {
      showBookingModal();
      form.reset();
      if (statusEl) statusEl.textContent = '';
    } else {
      throw new Error(data.message || 'Submission failed');
    }
  } catch (err) {
    const waUrl = buildWhatsAppBookingUrl(fd);
    const msg =
      'Email could not be sent right now. Please complete your booking via WhatsApp: ';
    if (statusEl) {
      statusEl.innerHTML =
        msg + '<a href="' + waUrl + '" target="_blank" rel="noopener" style="color:var(--accent)">Open WhatsApp →</a>';
      statusEl.className = 'form-status form-status--error';
    } else {
      window.open(waUrl, '_blank', 'noopener');
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHtml || 'Confirm My Booking Request';
    }
  }
}

const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  initBookingModal();

  const dateInput = document.getElementById('date');
  if (dateInput) {
    dateInput.setAttribute('min', new Date().toISOString().split('T')[0]);
  }

  if (bookingForm.dataset.whatsapp === 'true') {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
      }
      window.location.href = buildWhatsAppBookingUrl(new FormData(bookingForm));
    });
  } else {
    bookingForm.addEventListener('submit', submitBookingForm);
  }
}

// Gallery filter
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('[data-category]');
if (filterBtns.length && galleryItems.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach((item) => {
        const cats = item.dataset.category.split(' ');
        const show = filter === 'all' || cats.includes(filter);
        item.style.display = show ? '' : 'none';
      });
    });
  });
}

// Thank you page — show submitted name
const thankYouName = document.getElementById('thankYouName');
if (thankYouName) {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name');
  if (name) thankYouName.textContent = name.split(' ')[0];
}

// Book landing — urgency slot (next weekday 11am)
const slotEl = document.getElementById('nextSlot');
if (slotEl) {
  const d = new Date();
  d.setDate(d.getDate() + (d.getHours() >= 18 ? 2 : 1));
  while (d.getDay() === 0) d.setDate(d.getDate() + 1);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  slotEl.textContent = `${days[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1} · 11:00 AM`;
}

// Active nav link
const currentPath = window.location.pathname.replace(/\/$/, '') || '/index.html';
document.querySelectorAll('.nav-links a').forEach((link) => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('http') || href.includes('contact')) return;
  const normalized = href.replace(/\/$/, '') || '/';
  if (
    currentPath.endsWith(normalized.replace(/^\//, '')) ||
    (currentPath.includes('blog') && href.includes('blog'))
  ) {
    link.classList.add('active');
  }
});

// AOS init
if (typeof AOS !== 'undefined') {
  AOS.init({ duration: 700, once: true, offset: 60 });
}

// Swiper testimonials (mobile)
if (typeof Swiper !== 'undefined' && document.querySelector('.testimonials-swiper')) {
  new Swiper('.testimonials-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: { el: '.swiper-pagination', clickable: true },
    autoplay: { delay: 5000, disableOnInteraction: false },
  });
}
