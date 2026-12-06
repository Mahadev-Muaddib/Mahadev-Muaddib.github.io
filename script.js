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

  document.querySelectorAll('.hero-copy > *, .hero-visual, .hero-foot, .section-label, .about-illustration, .about-content > h2, .about-columns > p, .about-facts > div, .section-heading, .project, .interest-grid > article, .contact-copy, .contact-details, .site-footer').forEach((element) => {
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
      if (isIntersecting) target.classList.add('has-entered');
    });
  });
  document.querySelectorAll('.orbit-art, .project-art, .about-art-space').forEach((element) => {
    illustrationObserver.observe(element);
  });
}

reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    activeReveals.forEach((animation) => animation.cancel());
    activeReveals.clear();
  }
});

// Update the progress line only when scrolling or the document size changes.
let progressFrame = 0;
const updateProgress = () => {
  progressFrame = 0;
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
  document.documentElement.style.setProperty('--scroll-progress', progress);
};
const scheduleProgress = () => {
  if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
};
window.addEventListener('scroll', scheduleProgress, { passive: true });
window.addEventListener('resize', scheduleProgress);
if ('ResizeObserver' in window) new ResizeObserver(scheduleProgress).observe(document.body);
updateProgress();

// Keep pointer effects inside the illustrations, with no idle animation loop.
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const resetArtEffects = [];
document.querySelectorAll('.orbit-art, .project-art').forEach((art) => {
  let pointerFrame = 0;
  let pointerX = 0;
  let pointerY = 0;

  const reset = () => {
    cancelAnimationFrame(pointerFrame);
    pointerFrame = 0;
    art.classList.remove('pointer-active');
    ['--pointer-x', '--pointer-y', '--tilt-x', '--tilt-y'].forEach((property) => {
      art.style.removeProperty(property);
    });
  };
  resetArtEffects.push(reset);

  art.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || !finePointer.matches || event.pointerType === 'touch') return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (pointerFrame) return;
    pointerFrame = requestAnimationFrame(() => {
      pointerFrame = 0;
      const bounds = art.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (pointerX - bounds.left) / bounds.width));
      const y = Math.min(1, Math.max(0, (pointerY - bounds.top) / bounds.height));
      art.style.setProperty('--pointer-x', `${x * 100}%`);
      art.style.setProperty('--pointer-y', `${y * 100}%`);
      art.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`);
      art.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`);
      art.classList.add('pointer-active');
    });
  }, { passive: true });
  art.addEventListener('pointerleave', reset);
  art.addEventListener('pointercancel', reset);
});

const resetAllArtEffects = () => resetArtEffects.forEach((reset) => reset());
reducedMotion.addEventListener('change', resetAllArtEffects);
finePointer.addEventListener('change', resetAllArtEffects);
const syncMotionVisibility = () => {
  document.body.classList.toggle('motion-paused', document.hidden);
  if (document.hidden) resetAllArtEffects();
};
document.addEventListener('visibilitychange', syncMotionVisibility);
syncMotionVisibility();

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
