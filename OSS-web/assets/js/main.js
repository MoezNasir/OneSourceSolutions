// One Source Solutions — shared site behavior

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      var isOpen = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    // Close menu when a link is tapped (mobile)
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); });
    });
  }

  // Contact form handling (placeholder — wire to a real backend/service later)
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = document.getElementById('form-status');

      // Basic client-side validation
      var name = form.querySelector('#name').value.trim();
      var email = form.querySelector('#email').value.trim();
      var message = form.querySelector('#message').value.trim();
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        showStatus(status, 'Please fill in your name, email, and message.', 'error');
        return;
      }
      if (!emailPattern.test(email)) {
        showStatus(status, 'Please enter a valid email address.', 'error');
        return;
      }

      // NOTE: This currently only simulates a successful submission.
      // Next step: connect this form to Formspree, Web3Forms, or a small
      // serverless function so messages actually reach your inbox.
      showStatus(status, "Thanks — your message has been noted. We'll be in touch soon.", 'success');
      form.reset();
    });
  }

  function showStatus(el, text, type) {
    if (!el) return;
    el.textContent = text;
    el.className = 'show ' + type;
  }
});
