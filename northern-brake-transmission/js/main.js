document.addEventListener('DOMContentLoaded', () => {
  // Highlight today's row in the Hours table
  const today = new Date().getDay();
  const rows = document.querySelectorAll('.hours-table tr[data-day]');
  rows.forEach((row) => {
    if (Number(row.getAttribute('data-day')) === today) {
      row.classList.add('today');
      const dayCell = row.querySelector('td');
      if (dayCell && !dayCell.querySelector('.today-tag')) {
        const tag = document.createElement('span');
        tag.className = 'today-tag';
        tag.textContent = 'Today';
        dayCell.appendChild(tag);
      }
    }
  });

  // Mobile navigation toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth scroll for in-page anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id && id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
});
