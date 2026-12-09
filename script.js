(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));
  document.getElementById('year').textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('img');
  const lightboxText = lightbox.querySelector('p');
  document.querySelectorAll('.work-item').forEach(item => item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.image;
    lightboxImg.alt = item.dataset.title;
    lightboxText.textContent = item.dataset.title + ' — illustrative concept';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }));
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    document.body.style.overflow = '';
  };
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

  document.getElementById('enquiry-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent('Website enquiry — ' + data.get('service'));
    const body = encodeURIComponent(
      'Hello Kyzoe Holdings,\n\nI would like to enquire about a project.\n\n' +
      'Name: ' + data.get('name') + '\n' +
      'Phone: ' + data.get('phone') + '\n' +
      'Email: ' + (data.get('email') || 'Not provided') + '\n' +
      'Service: ' + data.get('service') + '\n\n' +
      'Project details:\n' + data.get('message') + '\n\nThank you.'
    );
    document.getElementById('form-status').textContent = 'Your email application should open with the enquiry prepared. Please review and send it there.';
    window.location.href = 'mailto:Tommygurajena@gmail.com?subject=' + subject + '&body=' + body;
  });
})();
