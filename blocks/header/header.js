export default function decorate(block) {
  const nav = document.createElement('nav');
  nav.innerHTML = `
    <div class="logo">
      <img src="/logo.webp" alt="Hotelo Logo">
    </div>
    <button class="hamburger" id="hamburger" aria-label="Menu">
      <span></span>
      <span></span>
      <span></span>
    </button>
    <ul id="nav-menu">
      <li><a href="/">Home</a></li>
      <li><a href="/book">Book Now</a></li>
      <li><a href="/contact">Contact</a></li>
      <li><a href="/about">About Us</a></li>
    </ul>
  `;

  const hamburger = nav.querySelector('#hamburger');
  const navMenu = nav.querySelector('#nav-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });

  block.textContent = '';
  block.append(nav);
}
