// Anitta Jose portfolio interactions — vanilla JavaScript only

// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll('main section[id]');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

// Typing animation in the hero.
const typedText = document.getElementById('typedText');
const words = ['programming.', 'web development.', 'creative problem-solving.', 'new ideas.'];
let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeWords() {
  const currentWord = words[wordIndex];
  typedText.textContent = currentWord.substring(0, letterIndex);
  if (!deleting && letterIndex < currentWord.length) {
    letterIndex++;
    setTimeout(typeWords, 90);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeWords, 45);
  } else {
    deleting = !deleting;
    if (!deleting) wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeWords, 750);
  }
}
typeWords();

// Light/dark theme toggle.
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const lightModeOn = document.body.classList.contains('light-mode');
  themeToggle.textContent = lightModeOn ? '☾' : '☼';
  themeToggle.setAttribute('aria-label', lightModeOn ? 'Switch to dark theme' : 'Switch to light theme');
});

// Back-to-top button.
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Certificate preview modal.
const certificateModal = document.getElementById('certificateModal');
const modalClose = document.getElementById('modalClose');
document.querySelectorAll('.certificate-preview').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById('modalTitle').textContent = button.dataset.title;
    document.getElementById('modalOrg').textContent = `Organization: ${button.dataset.org}`;
    document.getElementById('modalDate').textContent = `Date: ${button.dataset.date}`;
    certificateModal.classList.add('open');
    certificateModal.setAttribute('aria-hidden', 'false');
    modalClose.focus();
  });
});
function closeCertificateModal() {
  certificateModal.classList.remove('open');
  certificateModal.setAttribute('aria-hidden', 'true');
}
modalClose.addEventListener('click', closeCertificateModal);
certificateModal.addEventListener('click', (event) => {
  if (event.target === certificateModal) closeCertificateModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeCertificateModal();
});

// The contact form validates locally. No message is sent to a server.
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    formFeedback.textContent = 'Please complete all fields before continuing.';
    formFeedback.className = 'form-feedback error';
  } else if (!emailPattern.test(email)) {
    formFeedback.textContent = 'Please enter a valid email address.';
    formFeedback.className = 'form-feedback error';
  } else {
    formFeedback.textContent = 'Looks good! This is a demo form; connect a backend or form service to send messages.';
    formFeedback.className = 'form-feedback success';
  }
});

// The resume button gives a clear reminder until a real PDF is added.
document.getElementById('resumeLink').addEventListener('click', (event) => {
  event.preventDefault();
  alert('Add your resume PDF to this folder and update the Resume link in index.html.');
});

document.getElementById('currentYear').textContent = new Date().getFullYear();

// Placeholder project links should be replaced before publishing.
document.querySelectorAll('.placeholder-link').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (link.getAttribute('href') === '#') {
      event.preventDefault();
      alert('Replace this placeholder with your real GitHub repository or live demo URL.');
    }
  });
});
