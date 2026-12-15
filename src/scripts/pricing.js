const NOTES = {
  monthly: 'Billed monthly.',
  yearly: 'Billed yearly. Prices shown per month.',
};

/** Monthly / yearly billing toggle that swaps plan prices. */
export function initPricing() {
  const group = document.querySelector('[data-billing]');
  if (!group) return;

  const options = group.querySelectorAll('[data-period]');
  const amounts = document.querySelectorAll('.plan__amount[data-monthly]');
  const note = document.querySelector('[data-billing-note]');

  const setPeriod = (period) => {
    options.forEach((option) => {
      option.setAttribute('aria-pressed', String(option.dataset.period === period));
    });
    amounts.forEach((amount) => {
      amount.textContent = `$${amount.dataset[period]}`;
    });
    if (note) note.textContent = NOTES[period];
  };

  options.forEach((option) => {
    option.addEventListener('click', () => setPeriod(option.dataset.period));
  });
}
