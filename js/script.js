const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
}));

const courseDetails = {
  English:{essential:'₹4,999',immersive:'₹7,999',private:'₹12,999'},
  French:{essential:'₹5,999',immersive:'₹8,999',private:'₹14,999'},
  German:{essential:'₹6,499',immersive:'₹9,499',private:'₹15,499'},
  Spanish:{essential:'₹5,499',immersive:'₹8,499',private:'₹13,999'},
  Japanese:{essential:'₹6,999',immersive:'₹10,499',private:'₹16,999'},
  Mandarin:{essential:'₹6,499',immersive:'₹9,999',private:'₹15,999'}
};
const modal = document.getElementById('courseModal');
const modalTitle = document.getElementById('modalTitle');
const openCourse = name => {
  const p = courseDetails[name] || courseDetails.French;
  modalTitle.textContent = name;
  document.getElementById('modalEyebrow').textContent = `Your ${name} learning path`;
  document.getElementById('priceEssential').textContent = p.essential;
  document.getElementById('priceImmersive').textContent = p.immersive;
  document.getElementById('pricePrivate').textContent = p.private;
  modal.showModal();
};
document.querySelectorAll('.course-card').forEach(card => {
  card.querySelector('.course-arrow').addEventListener('click', () => openCourse(card.dataset.course));
  card.querySelector('.view-path').addEventListener('click', () => openCourse(card.dataset.course));
});
document.querySelectorAll('[data-footer-course]').forEach(link => link.addEventListener('click', () => {
  setTimeout(() => openCourse(link.dataset.footerCourse), 250);
}));
document.querySelector('.modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
document.querySelectorAll('[data-package]').forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.package;
  const language = modalTitle.textContent;
  modal.close();
  document.querySelector('#enquiry select[name="language"]').value = language;
  document.querySelector('#enquiry select[name="package"]').value = selected;
  document.getElementById('enquiry').scrollIntoView({behavior:'smooth'});
}));

const form = document.getElementById('enquiryForm');
const phoneInput = form.querySelector('input[name="phone"]');

// Clear any previous custom validation message when the user edits the number.
phoneInput.addEventListener('input', () => {
  phoneInput.setCustomValidity('');
});

form.addEventListener('submit', event => {
  event.preventDefault();

  const phone = phoneInput.value.replace(/[\s-]/g, '');

  // Valid Indian mobile number: 10 digits, starting from 6 to 9.
  // Optional country code: +91
  const phoneRegex = /^(?:\+91)?[6-9]\d{9}$/;

  if (!phoneRegex.test(phone)) {
    phoneInput.setCustomValidity(
      'Please enter a valid 10-digit Indian mobile number.'
    );
    phoneInput.reportValidity();
    return;
  }

  phoneInput.setCustomValidity('');

  const data = new FormData(form);
  const name = data.get('name').trim();

  document.getElementById('formMessage').textContent =
    `Thank you, ${name}! Your enquiry is ready. We will connect with you shortly.`;

  form.reset();
});


// Speakify automatic hero slideshow
const heroSlides = document.querySelectorAll(
  '.hero-image .hero-slideshow img'
);

let currentSlide = 0;

if (heroSlides.length > 1) {
  setInterval(() => {
    heroSlides[currentSlide].classList.remove('is-active');

    currentSlide = (currentSlide + 1) % heroSlides.length;

    heroSlides[currentSlide].classList.add('is-active');
  }, 4500);
}

// Back to top button
const backToTop = document.querySelector('.footer-bottom a[href="#top"]');

if (backToTop) {
  backToTop.addEventListener('click', event => {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
