export default function decorate(block) {
  // The block content comes from da.live
  // Just add any additional classes or functionality if needed
  block.classList.add('hero-main');
  
  const heroContent = block.querySelector('h1, h2, h3');
  if (heroContent) {
    heroContent.parentElement.classList.add('hero-content');
  }
}
