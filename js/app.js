/* ==========================================================================
   APP SCRIPT - DE INVISIBLE A IMPARABLE
   Lógica interactiva, autodiagnóstico, countdown, Hotmart checkout y live sales popups
   ========================================================================== */

// --- CONFIGURACIÓN PRINCIPAL ---
const CHECKOUT_URL = 'https://pay.hotmart.com/D106348773D?checkoutMode=10';

document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initChecklist();
  initFaqAccordion();
  initFloatingBar();
  initSmoothScroll();
  initLiveSalesNotifications();
});

/* --- 1. COUNTDOWN TIMER (Urgencia de Lanzamiento) --- */
function initCountdown() {
  const timerElement = document.getElementById('countdown-timer');
  if (!timerElement) return;

  let remainingSeconds = localStorage.getItem('offer_countdown_seconds');
  if (!remainingSeconds || parseInt(remainingSeconds) <= 0) {
    remainingSeconds = 14 * 60 + 52; // 14m 52s iniciales
  } else {
    remainingSeconds = parseInt(remainingSeconds);
  }

  function updateDisplay() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    timerElement.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    if (remainingSeconds > 0) {
      remainingSeconds--;
      localStorage.setItem('offer_countdown_seconds', remainingSeconds);
    } else {
      remainingSeconds = 15 * 60;
    }
  }

  updateDisplay();
  setInterval(updateDisplay, 1000);
}

/* --- 2. CHECKLIST INTERACTIVO DE AUTODIAGNÓSTICO --- */
function initChecklist() {
  const checkItems = document.querySelectorAll('.check-item');
  const resultBox = document.getElementById('diagnostic-result');
  const counterText = document.getElementById('selected-count');

  if (!checkItems.length) return;

  checkItems.forEach(item => {
    item.addEventListener('click', () => {
      item.classList.toggle('active');
      
      const activeCount = document.querySelectorAll('.check-item.active').length;
      
      if (counterText) {
        counterText.textContent = activeCount;
      }

      if (activeCount > 0 && resultBox) {
        resultBox.style.display = 'block';
      }
    });
  });
}

/* --- 3. ACORDEÓN DE PREGUNTAS FRECUENTES --- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      faqItems.forEach(otherItem => otherItem.classList.remove('active'));

      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });
}

/* --- 4. BARRA FLOTANTE DE COMPRA RÁPIDA --- */
function initFloatingBar() {
  const floatingBar = document.getElementById('floating-bar');
  const heroSection = document.getElementById('hero');

  if (!floatingBar || !heroSection) return;

  window.addEventListener('scroll', () => {
    const heroBottom = heroSection.getBoundingClientRect().bottom;

    if (heroBottom < 0) {
      floatingBar.classList.add('visible');
    } else {
      floatingBar.classList.remove('visible');
    }
  });
}

/* --- 5. REDIRECCIÓN A HOTMART CHECKOUT --- */
function initSmoothScroll() {
  const ctaButtons = document.querySelectorAll('.js-cta-trigger');

  ctaButtons.forEach(button => {
    // Asegurar que el href apunte al Hotlink de Hotmart
    button.setAttribute('href', CHECKOUT_URL);
    button.setAttribute('target', '_blank');
    button.setAttribute('rel', 'noopener noreferrer');
  });
}

/* --- 6. ANIMACIONES DE NOTIFICACIONES DE COMPRA EN VIVO (SOCIAL PROOF) --- */
function initLiveSalesNotifications() {
  const popup = document.getElementById('sales-popup');
  if (!popup) return;

  const salesData = [
    { name: 'Valeria M.', city: 'Buenos Aires', country: '🇦🇷', time: 'hace 2 minutos', product: 'De Invisible a Imparable + 5 Bonos' },
    { name: 'Sofía R.', city: 'Ciudad de México', country: '🇲🇽', time: 'hace 4 minutos', product: 'De Invisible a Imparable + 5 Bonos' },
    { name: 'Carolina T.', city: 'Santiago', country: '🇨🇱', time: 'hace 1 minuto', product: 'De Invisible a Imparable + 5 Bonos' },
    { name: 'Andrea G.', city: 'Bogotá', country: '🇨🇴', time: 'hace 3 minutos', product: 'De Invisible a Imparable + 5 Bonos' },
    { name: 'Lucía P.', city: 'Madrid', country: '🇪🇸', time: 'hace 5 minutos', product: 'De Invisible a Imparable + 5 Bonos' },
    { name: 'Mariana S.', city: 'Lima', country: '🇵🇪', time: 'hace 2 minutos', product: 'De Invisible a Imparable + 5 Bonos' },
    { name: 'Romina D.', city: 'Montevideo', country: '🇺🇾', time: 'hace 6 minutos', product: 'De Invisible a Imparable + 5 Bonos' },
    { name: 'Gabriela K.', city: 'Córdoba', country: '🇦🇷', time: 'hace 3 minutos', product: 'De Invisible a Imparable + 5 Bonos' },
    { name: 'Marcela V.', city: 'Guadalajara', country: '🇲🇽', time: 'hace 1 minuto', product: 'De Invisible a Imparable + 5 Bonos' }
  ];

  let currentIndex = 0;
  let isClosed = false;

  const closeBtn = popup.querySelector('.sales-popup-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      popup.classList.remove('active');
      isClosed = true;
    });
  }

  function showNextNotification() {
    if (isClosed) return;

    const data = salesData[currentIndex];
    currentIndex = (currentIndex + 1) % salesData.length;

    // Actualizar contenido
    const nameEl = popup.querySelector('.sales-buyer-name');
    const cityEl = popup.querySelector('.sales-buyer-city');
    const timeEl = popup.querySelector('.sales-time');
    const avatarEl = popup.querySelector('.sales-avatar');

    if (nameEl) nameEl.textContent = data.name;
    if (cityEl) cityEl.textContent = `${data.country} ${data.city}`;
    if (timeEl) timeEl.textContent = data.time;
    if (avatarEl) avatarEl.textContent = data.name.charAt(0);

    // Mostrar popup
    popup.classList.add('active');

    // Ocultar después de 4.5 segundos
    setTimeout(() => {
      popup.classList.remove('active');
    }, 4500);
  }

  // Primera notificación a los 3.5 segundos
  setTimeout(() => {
    showNextNotification();
    // Repetir cada 9 segundos
    setInterval(showNextNotification, 9000);
  }, 3500);
}
