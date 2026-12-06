const actions = document.querySelector('.contact-inline-actions');
const copyButton = actions?.querySelector('button');
const phoneLink = actions?.querySelector('a[href^="tel:"]');
const feedback = document.querySelector('.copy-feedback');
let resetTimer;

if (copyButton && phoneLink && feedback) {
  copyButton.addEventListener('click', async () => {
    const number = phoneLink.getAttribute('href').slice(4);
    try {
      await navigator.clipboard.writeText(number);
      feedback.textContent = 'Номер скопирован';
    } catch {
      feedback.textContent = 'Скопируйте номер: ' + number;
    }
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { feedback.textContent = ''; }, 3500);
  });
}
