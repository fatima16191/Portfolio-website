(() => {
  const body = document.getElementById('body');
  const themeBtn = document.getElementById('themeBtn');
  const year = document.getElementById('year');

  if (year) year.textContent = new Date().getFullYear();

  // ===== Theme =====
  const savedTheme = localStorage.getItem('theme');
  const applyTheme = (theme) => {
    if (!body) return;
    const isDark = theme === 'dark';
    body.classList.toggle('dark', isDark);
    if (themeBtn) themeBtn.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  };

  if (savedTheme === 'dark') applyTheme('dark');
  else applyTheme(savedTheme || 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = body.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // ===== Active nav on scroll (simple) =====
  const navLinks = Array.from(document.querySelectorAll('.navbar .nav-link'));
  const sections = navLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const setActive = () => {
    const y = window.scrollY + 120;
    let current = null;
    for (const sec of sections) {
      if (sec.offsetTop <= y) current = sec;
    }
    navLinks.forEach(a => {
      const target = document.querySelector(a.getAttribute('href'));
      a.classList.toggle('active', target && target === current);
    });
  };

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  // ===== Contact form -> mailto =====
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  const setStatus = (msg, ok = true) => {
    if (!status) return;
    status.textContent = msg;
    status.style.color = ok ? '#22c55e' : '#ef4444';
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      setStatus('');

      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const subject = form.elements['subject'].value.trim();
      const message = form.elements['message'].value.trim();

      const isValidEmail = (val) => /^\S+@\S+\.\S+$/.test(val);

      // Basic validation
      let valid = true;

      const setFieldInvalid = (el, condition) => {
        if (!el) return;
        if (condition) {
          el.classList.add('is-invalid');
          valid = false;
        } else {
          el.classList.remove('is-invalid');
        }
      };

      setFieldInvalid(form.elements['name'], name.length < 2);
      setFieldInvalid(form.elements['email'], !isValidEmail(email));
      setFieldInvalid(form.elements['subject'], subject.length < 3);
      setFieldInvalid(form.elements['message'], message.length < 10);

      // If HTML5 validation is desired, you could call form.checkValidity(); but we keep it explicit.
      if (!valid) {
        setStatus('Please fix the highlighted fields.', false);
        return;
      }

      const to = 'fatimafht3@gmail.com';
      const fullSubject = `Portfolio Inquiry: ${subject}`;
      const bodyText = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

      const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(bodyText)}`;

      // Open the user's email client
      window.location.href = mailto;
      setStatus('Opening your email client...', true);
    });

    // Reset styling feedback
    form.addEventListener('reset', () => {
      setStatus('');
      const invalids = form.querySelectorAll('.is-invalid');
      invalids.forEach(el => el.classList.remove('is-invalid'));
    });
  }
})();

