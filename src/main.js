import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';

import { initNav } from './scripts/nav.js';
import { initPricing } from './scripts/pricing.js';
import { initCtaForm } from './scripts/cta-form.js';
import { initYear } from './scripts/year.js';

document.documentElement.classList.add('js');

initNav();
initPricing();
initCtaForm();
initYear();
