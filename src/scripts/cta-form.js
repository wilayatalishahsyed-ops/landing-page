const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MESSAGES = {
  empty: 'Please enter your email address.',
  invalid: "That email doesn't look quite right. Please check it.",
  success: 'Thanks. Your first note arrives on Thursday.',
};

/** Client-side validation for the newsletter form (demo only: nothing is sent). */
export function initCtaForm() {
  const form = document.querySelector('[data-cta-form]');
  if (!form) return;

  const input = form.querySelector('input[type="email"]');
  const message = form.querySelector('.cta__message');

  const show = (text, state) => {
    message.textContent = text;
    message.classList.toggle('is-error', state === 'error');
    message.classList.toggle('is-success', state === 'success');
    input.setAttribute('aria-invalid', String(state === 'error'));
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value.trim();

    if (!value) {
      show(MESSAGES.empty, 'error');
      input.focus();
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      show(MESSAGES.invalid, 'error');
      input.focus();
      return;
    }
    show(MESSAGES.success, 'success');
    form.reset();
  });

  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') show('', 'idle');
  });
}
