/* X 图片查看器 — landing page behaviour */
(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  /* Progressive reveal for below-the-fold blocks. */
  const revealItems = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.04 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* Feature explorer: accessible tab pattern with roving tabindex. */
  const tablist = $('.feature-tabs');
  const tabs = tablist ? $$('[role="tab"]', tablist) : [];
  const selectTab = (nextTab, moveFocus = false) => {
    if (!nextTab) return;
    for (const tab of tabs) {
      const selected = tab === nextTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    }
    if (moveFocus) nextTab.focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      const orientation = tablist.getAttribute('aria-orientation');
      const previousKey = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft';
      const nextKey = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight';
      let targetIndex = null;
      if (event.key === previousKey) targetIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === nextKey) targetIndex = (index + 1) % tabs.length;
      else if (event.key === 'Home') targetIndex = 0;
      else if (event.key === 'End') targetIndex = tabs.length - 1;
      if (targetIndex === null) return;
      event.preventDefault();
      selectTab(tabs[targetIndex], true);
    });
  });
  if (tablist && tabs.length) {
    if ('matchMedia' in window) {
      const narrowTabs = window.matchMedia('(max-width: 920px)');
      const syncOrientation = () => tablist.setAttribute('aria-orientation', narrowTabs.matches ? 'horizontal' : 'vertical');
      syncOrientation();
      if (typeof narrowTabs.addEventListener === 'function') narrowTabs.addEventListener('change', syncOrientation);
    }
  }

  /* Optical loupe that follows the pointer across the hero screenshot. */
  const loupeZone = $('[data-loupe-zone]');
  if (loupeZone) {
    const heroShot = $('.hero-shot', loupeZone);
    const loupe = $('[data-loupe]', loupeZone);
    const loupeImage = $('.loupe-img', loupeZone);
    const zoom = 2.3;
    const position = { x: 0.63, y: 0.48 };
    let scheduled = 0;

    const layoutLoupe = () => {
      scheduled = 0;
      const width = heroShot.clientWidth;
      const height = heroShot.clientHeight;
      if (!width || !height) return;
      const radius = loupe.offsetWidth / 2;
      const lx = clamp(position.x * width, radius / zoom, width - radius / zoom);
      const ly = clamp(position.y * height, radius / zoom, height - radius / zoom);
      loupe.style.left = lx + 'px';
      loupe.style.top = ly + 'px';
      loupeImage.style.width = width * zoom + 'px';
      loupeImage.style.transform = 'translate(' + (radius - lx * zoom) + 'px, ' + (radius - ly * zoom) + 'px)';
    };

    const scheduleLayout = () => {
      if (scheduled) return;
      scheduled = requestAnimationFrame(layoutLoupe);
    };

    const moveLoupe = (event) => {
      const rect = heroShot.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      position.x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      position.y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      scheduleLayout();
    };

    heroShot.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch' && event.buttons === 0) return;
      moveLoupe(event);
    });
    heroShot.addEventListener('pointerdown', moveLoupe);
    // Keep the magnifier sharp if the image is responsive and the window changes.
    if ('ResizeObserver' in window) new ResizeObserver(scheduleLayout).observe(heroShot);
    window.addEventListener('resize', scheduleLayout, { passive: true });
    if (heroShot.complete) scheduleLayout();
    else heroShot.addEventListener('load', scheduleLayout, { once: true });
    // Use the higher-resolution source when the lens opens, regardless of viewport density.
    loupeImage.addEventListener('error', () => loupe.classList.add('is-missing'), { once: true });
    scheduleLayout();
  }

  /* Screenshot lightbox built on the native dialog element. */
  const lightbox = $('#lightbox');
  if (lightbox) {
    const lightboxImage = $('#lightbox-image', lightbox);
    const lightboxCaption = $('#lightbox-caption', lightbox);
    const closeButton = $('.lightbox-close', lightbox);
    const openerButtons = $$('[data-lightbox]');
    let lastOpener = null;

    const closeLightbox = () => {
      if (lightbox.open) lightbox.close();
    };

    openerButtons.forEach((button) => {
      button.addEventListener('click', () => {
        lastOpener = button;
        lightboxImage.src = button.dataset.lightbox || '';
        lightboxImage.alt = button.dataset.lightboxAlt || '';
        lightboxCaption.textContent = button.dataset.lightboxCaption || '';
        lightbox.showModal();
        requestAnimationFrame(() => closeButton.focus());
      });
    });
    closeButton.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || event.target.classList.contains('lightbox-inner')) closeLightbox();
    });
    lightbox.addEventListener('close', () => {
      // Return focus explicitly for browsers that do not restore it to the trigger.
      if (lastOpener && document.activeElement === document.body) lastOpener.focus();
    });
  }
})();
