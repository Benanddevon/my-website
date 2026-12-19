document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  document.querySelectorAll('.like-button').forEach(button => {
    button.addEventListener('click', () => {
      const selected = button.classList.toggle('selected');
      button.textContent = selected ? '✓ Interested' : '♡ Interested';
    });
  });

  const form = document.querySelector('#profile-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const name = document.querySelector('#display-name').value.trim();
      const interests = document.querySelector('#interests').value.trim();
      const feedback = document.querySelector('#form-feedback');
      feedback.textContent = `Preview ready, ${name}!${interests ? ` Your interests: ${interests}.` : ''} This demo does not save or transmit your information.`;
    });
  }
});
