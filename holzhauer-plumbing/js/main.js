document.addEventListener('DOMContentLoaded', () => {
  // Highlight today's row in the hours table
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayName = days[new Date().getDay()];
  document.querySelectorAll('[data-day]').forEach((row) => {
    if (row.getAttribute('data-day') === todayName) {
      row.classList.add('is-today');
      const dayCell = row.querySelector('.day-name');
      if (dayCell && !dayCell.querySelector('.today-pill')) {
        const pill = document.createElement('span');
        pill.className = 'today-pill';
        pill.textContent = 'Today';
        dayCell.appendChild(pill);
      }
    }
  });

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
});
