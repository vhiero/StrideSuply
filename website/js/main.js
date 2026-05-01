/* Stride Supply Co. — Lightweight interactivity
   - Mobile menu toggle
   - Cart counter (in-memory, resets on reload — demo purposes)
   - Product card "Add to Cart" feedback
   - Filter chip selection (products page)
*/

document.addEventListener('DOMContentLoaded', () => {
  // ----- Mobile menu -----
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // ----- Cart counter -----
  let cartCount = 0;
  const cartBadge = document.querySelector('.cart-badge');
  const updateCart = () => {
    if (!cartBadge) return;
    cartBadge.textContent = String(cartCount);
    cartBadge.style.display = cartCount > 0 ? 'inline-block' : 'none';
  };
  updateCart();

  document.querySelectorAll('.product-cta').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      cartCount += 1;
      updateCart();
      const original = btn.textContent;
      btn.textContent = 'Added!';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 900);
    });
  });

  // ----- Filter chips (products page) -----
  const chips = document.querySelectorAll('.filter-chip');
  const productCards = document.querySelectorAll('.product-card');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.filter;
      productCards.forEach((card) => {
        const cat = card.dataset.category;
        card.style.display =
          filter === 'all' || cat === filter ? '' : 'none';
      });
    });
  });

  // ----- Contact form (demo only — prevents real submit) -----
  const contactForm = document.querySelector('.form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.querySelector('.form-status');
      if (status) {
        status.textContent =
          'Thanks! Your message has been received. (Demo form — no data is sent.)';
        status.style.color = 'var(--brand-blue)';
      }
      contactForm.reset();
    });
  }
});
