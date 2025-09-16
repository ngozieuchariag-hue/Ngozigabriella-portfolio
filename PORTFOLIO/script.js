// Basic interactivity: mobile nav toggle, contact form feedback, skill bar animation

document.addEventListener('DOMContentLoaded', function () {
  // NAV TOGGLE
  const navToggle = document.querySelector('.nav-toggle');
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true' || false;
      this.setAttribute('aria-expanded', !expanded);
      document.body.classList.toggle('nav-open');
    });
  }

  // Close mobile nav when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      document.body.classList.remove('nav-open');
      const toggle = document.querySelector('.nav-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // CONTACT FORM - simple client-side feedback
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      // Basic client-side validation already handled by 'required'
      // Show a small success toast and reset the form
      showToast('Thanks! Your message was sent (demo).');
      contactForm.reset();
    });
  }

  // SKILL BARS - animate based on data-percent
  const skillBars = document.querySelectorAll('.skill-bar');
  if (skillBars.length) {
    // If IntersectionObserver supported, animate when visible
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.skill-bar');
            bars.forEach(bar => {
              const percent = bar.dataset.percent || 0;
              bar.style.width = percent + '%';
            });
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      // observe the section wrapper (closest .skills-section) if exists
      const skillsSection = document.querySelector('.skills-section');
      if (skillsSection) obs.observe(skillsSection);
      else { // fallback animate right away
        skillBars.forEach(bar => bar.style.width = bar.dataset.percent + '%');
      }
    } else {
      // fallback: animate immediately
      skillBars.forEach(bar => bar.style.width = bar.dataset.percent + '%');
    }
  }

  // small helper toast
  function showToast(msg) {
    const t = document.createElement('div');
    t.className = 'site-toast';
    t.textContent = msg;
    Object.assign(t.style, {
      position: 'fixed',
      right: '1rem',
      bottom: '1rem',
      background: '#0f1724',
      color: '#fff',
      padding: '0.8rem 1rem',
      borderRadius: '10px',
      zIndex: 9999,
      boxShadow: '0 8px 30px rgba(0,0,0,0.25)'
    });
    document.body.appendChild(t);
    setTimeout(() => t.style.opacity = '0', 2400);
    setTimeout(() => t.remove(), 3000);
  }
});