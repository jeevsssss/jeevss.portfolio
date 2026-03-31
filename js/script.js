const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const toggleSwitch = document.querySelector('#switch');
const year = document.querySelector('#year');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => navMenu.classList.remove('active'));
  });
}

const storedTheme = localStorage.getItem('theme');
if (storedTheme) {
  document.documentElement.setAttribute('data-theme', storedTheme);
  if (toggleSwitch) toggleSwitch.checked = storedTheme === 'dark';
}

if (toggleSwitch) {
  toggleSwitch.addEventListener('change', (event) => {
    const theme = event.target.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}
