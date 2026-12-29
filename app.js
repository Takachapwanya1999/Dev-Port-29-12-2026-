const root = document.documentElement;
const themeButton = document.querySelector('#theme');
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? '☀' : '☾';
  themeButton.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
  try { localStorage.setItem('dev-pot-theme', theme); } catch {}
}
try { setTheme(localStorage.getItem('dev-pot-theme') === 'dark' ? 'dark' : 'light'); } catch { setTheme('light'); }
themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
  menu.textContent = '☰';
}
menu.addEventListener('click', () => {
  if (navigation.classList.contains('open')) return closeMenu();
  navigation.classList.add('open');
  menu.setAttribute('aria-expanded', 'true');
  menu.setAttribute('aria-label', 'Close navigation');
  menu.textContent = '×';
});
navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    document.querySelectorAll('.project').forEach(project => {
      project.hidden = button.dataset.filter !== 'all' && !project.dataset.category.split(' ').includes(button.dataset.filter);
    });
  });
});

const projects = {
  book: {
    title: 'DEV–PAINKILLER', label: 'DIGITAL PRODUCT · LIVE WEBSITE',
    description: 'A career-focused digital guide for people breaking into technology, supported by a dedicated online storefront. The idea is to make the first-job journey more approachable for aspiring developers.',
    features: ['Career guidance written for aspiring and junior developers', 'A dedicated product landing page', 'Clear messaging for the target audience'],
    tags: ['Digital product', 'Web', 'E-commerce'], url: 'https://book.chaptech.tech/'
  },
  furniture: {
    title: 'Farai Furnitures', label: 'BUSINESS WEBSITE · WEB DEVELOPMENT',
    description: 'A responsive website for a furniture manufacturing and upholstery business in Chloorkop, Edenvale, South Africa. It was designed to communicate services and help prospective customers get in touch.',
    features: ['Service and gallery sections', 'Contact and enquiry experience', 'Responsive page layouts'],
    tags: ['HTML', 'CSS', 'JavaScript'], url: 'https://faraifurnitures.co.za/'
  },
  dashboard: {
    title: 'Tech Galore', label: 'SOFTWARE · DEVELOPMENT PROJECT',
    description: 'A React-based admin dashboard project exploring how a technology retailer could manage its daily operations from a single interface. The artwork is an illustrative UI concept rather than a screenshot of a deployed product.',
    features: ['Product and inventory management', 'Order and dashboard views', 'Wallet and profile interface concepts'],
    tags: ['React', 'JavaScript', 'Dashboard UI']
  },
  rental: {
    title: 'Rental Management', label: 'SAAS · PRODUCT CONCEPT',
    description: 'A planned multi-landlord software product designed to reduce the administrative burden of managing rental properties. This is a product concept, not a claim of a launched service.',
    features: ['Property, unit and tenant organisation', 'Rent tracking and maintenance requests', 'Landlord dashboard and subscription model'],
    tags: ['SaaS', 'Product design', 'Full-stack']
  }
};
const liveFeatures = {
  rusetat: ["Trip planning and visa information","Au pair and recruitment programmes","Online enquiries and account access"],
  clippulse: ["Campaign and submission tracking","Manual view verification","Earnings based on views per thousand"],
  travel: ["Day-by-day trip planning","Client proposal links","Online proposal review and approval"],
  smartdeals: ["Service guides and vehicle listings","Online enquiries and request tracking","Client and staff workspaces"]
};
for (const [id, features] of Object.entries(liveFeatures)) {
  const card = document.querySelector(`[data-project="${id}"]`).closest('.project');
  const link = card.querySelector('.project-link');
  projects[id] = {
    title: card.querySelector('h3').textContent,
    label: card.querySelector('.project-meta span:last-child').textContent,
    description: card.querySelector('p').textContent,
    tags: Array.from(card.querySelectorAll('.tags span'), tag => tag.textContent),
    features, url: link.href, linkText: link.textContent
  };
}
const dialog = document.querySelector('#project-dialog');
let previousFocus;
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    previousFocus = button;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-label').textContent = project.label;
    document.querySelector('#dialog-description').textContent = project.description;
    const features = document.querySelector('#dialog-features');
    features.replaceChildren(...project.features.map(feature => Object.assign(document.createElement('li'), {textContent: feature})));
    document.querySelector('#dialog-tags').replaceChildren(...project.tags.map(tag => Object.assign(document.createElement('span'), {textContent: tag})));
    const link = document.querySelector('#dialog-link');
    link.hidden = !project.url;
    link.textContent = project.linkText || 'Visit website ↗';
    if (project.url) link.href = project.url; else link.removeAttribute('href');
    dialog.showModal();
    dialog.querySelector('.close').focus();
  });
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => previousFocus?.focus());

document.querySelector('#copy-email').addEventListener('click', async () => {
  const email = 'chapwanyatakafakare1@gmail.com';
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = 'Email address copied.';
  } catch {
    status.textContent = 'Email: ' + email;
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window) {
  const links = [...navigation.querySelectorAll('a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.classList.toggle('current', a.hash === '#' + entry.target.id));
    });
  }, {rootMargin: '-25% 0px -50% 0px'});
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
