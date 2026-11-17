'use strict';

document.getElementById('year').textContent = new Date().getFullYear();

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
