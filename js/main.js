/* ==========================================================================
   Lachlan Ladd Portfolio — Shared UI Interactions
   Handles mobile navigation, project filters, lightbox zoom, and YouTube titles
   ========================================================================== */

(function () {
  // 1. Mobile Navigation Drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Project Category Filtering (on projects.html)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        projectCards.forEach((card) => {
          const categories = card.getAttribute('data-category') || '';
          const match = filter === 'all' || categories.includes(filter);
          card.classList.toggle('hidden', !match);
        });
      });
    });
  }

  // 3. Lightbox Image Zoom (on project case-study pages)
  const zoomTriggers = document.querySelectorAll('[data-lightbox-src]');
  if (zoomTriggers.length) {
    let modal = document.getElementById('lightboxModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'lightboxModal';
      modal.className = 'lightbox';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <button type="button" class="lightbox-close" aria-label="Close enlarged image">&times;</button>
        <div class="lightbox-inner">
          <img class="lightbox-img" src="" alt="Enlarged project view" />
          <p class="lightbox-caption"></p>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const modalImg = modal.querySelector('.lightbox-img');
    const modalCaption = modal.querySelector('.lightbox-caption');
    const closeBtn = modal.querySelector('.lightbox-close');

    function closeLightbox() {
      modal.classList.remove('open');
      modalImg.src = '';
      document.body.style.overflow = '';
    }

    zoomTriggers.forEach((el) => {
      el.addEventListener('click', () => {
        modalImg.src = el.getAttribute('data-lightbox-src');
        modalImg.alt = el.getAttribute('alt') || 'Enlarged project view';
        modalCaption.textContent = el.getAttribute('data-lightbox-caption') || '';
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeLightbox();
      }
    });
  }

  // 4. Auto-sync YouTube Demo Titles (on demos.html)
  const videoCards = document.querySelectorAll('[data-video-id]');
  if (videoCards.length) {
    videoCards.forEach(async (card) => {
      const videoId = card.getAttribute('data-video-id');
      const titleEl = card.querySelector('.video-title');
      const iframeEl = card.querySelector('iframe');
      if (!videoId || !titleEl) return;

      try {
        const res = await fetch(
          `https://noembed.com/embed?url=https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.title) {
          titleEl.textContent = data.title;
          titleEl.title = data.title;
          if (iframeEl) iframeEl.title = data.title;
        }
      } catch (_) {
        // Retain fallback title if offline
      }
    });
  }
})();
