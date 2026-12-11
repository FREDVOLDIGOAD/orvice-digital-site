const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const siteHeader = document.querySelector('.site-header');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
    menuToggle.focus();
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

const backToTop = document.getElementById('backToTop');

if (backToTop) {
  const updateBackToTop = () => {
    const shouldShow = window.scrollY > 80;
    backToTop.classList.toggle('visible', shouldShow);
    backToTop.setAttribute('aria-hidden', String(!shouldShow));
    backToTop.tabIndex = shouldShow ? 0 : -1;
  };

  window.addEventListener('scroll', updateBackToTop, { passive: true });
  backToTop.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  });
  updateBackToTop();
}

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const message = [
      'Bonjour ORVICE DIGITAL,',
      '',
      `Je m'appelle : ${data.get('name')}`,
      `Mon numéro : ${data.get('phone')}`,
      `Service souhaité : ${data.get('service')}`,
      `Mon projet : ${data.get('message')}`,
      '',
      'Je souhaite discuter de ce projet avec vous.'
    ].join('\n');

    const whatsappUrl = `https://wa.me/22890353562?text=${encodeURIComponent(message)}`;
    const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (openedWindow) {
      formStatus.textContent = 'WhatsApp a été ouvert avec votre message prérempli.';
    } else {
      formStatus.textContent = 'Autorisez les fenêtres ouvertes pour continuer dans WhatsApp.';
    }
  });
}

const revealTargets = document.querySelectorAll(
  '.service-card, .project, .process-step, .about-copy, .about-art, .contact-copy, .contact-form'
);

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((target) => {
    target.classList.add('reveal');
    revealObserver.observe(target);
  });
}

  const orvVisual = document.querySelector('.orv');
  const orvStage = document.querySelector('.orv-stage');

  function fitOrvVisual() {
    if (!orvVisual || !orvStage) return;
    orvStage.style.transform = `scale(${orvVisual.clientWidth / 960})`;
  }

  if ('ResizeObserver' in window && orvVisual) {
    new ResizeObserver(fitOrvVisual).observe(orvVisual);
  }
  window.addEventListener('resize', fitOrvVisual);
  fitOrvVisual();

