'use strict';

document.getElementById('year').textContent = new Date().getFullYear();

// Animate on arrival without hiding content before JavaScript loads.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const activeReveals = new Set();

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      revealObserver.unobserve(target);

      if (reducedMotion.matches || typeof target.animate !== 'function') return;

      const animation = target.animate([
        { opacity: 0, transform: 'translateY(16px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], {
        duration: 700,
        delay: Number(target.dataset.revealDelay || 0),
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'backwards'
      });

      activeReveals.add(animation);
      const release = () => activeReveals.delete(animation);
      animation.onfinish = release;
      animation.oncancel = release;
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.hero-copy > *, .hero-visual, .hero-foot, .section-label, .about-portrait, .about-content > h2, .about-columns > p, .about-facts > div, .section-heading, .project, .interest-grid > article, .contact-copy, .contact-details, .site-footer').forEach((element) => {
    if (element.matches('.hero-copy > *, .about-facts > div, .interest-grid > article')) {
      const index = Array.from(element.parentElement.children).indexOf(element);
      element.dataset.revealDelay = String(index * 75);
    }
    revealObserver.observe(element);
  });

  // Keep decorative animation idle while its illustration is off screen.
  const illustrationObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      target.classList.toggle('motion-visible', isIntersecting);
    });
  });
  document.querySelectorAll('.orbit-art, .project-art, .portrait-space').forEach((element) => {
    illustrationObserver.observe(element);
  });
}

reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    activeReveals.forEach((animation) => animation.cancel());
    activeReveals.clear();
  }
});

// Keyboard navigation should always reveal a focused control immediately.
document.addEventListener('focusin', (event) => {
  activeReveals.forEach((animation) => {
    if (animation.effect.target.contains(event.target)) animation.cancel();
  });
});

const copyButton = document.querySelector('[data-copy]');
const copyStatus = document.querySelector('.copy-status');
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.copy);
    copyStatus.textContent = 'Email copied. Looking forward to hearing from you.';
  } catch {
    copyStatus.textContent = 'Select the email address above to copy it, or click it to send a message.';
  }
});
