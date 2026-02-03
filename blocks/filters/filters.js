export default function decorate(block) {
  const filtersHTML = `
    <div class="filter-bar">
      <div class="filter-item active" data-filter="all">All</div>
      <div class="filter-item" data-filter="beach">Beachfront</div>
      <div class="filter-item" data-filter="cabins">Cabins</div>
      <div class="filter-item" data-filter="exp">Experiences</div>
      <div class="filter-item" data-filter="serv">Services</div>
    </div>
  `;

  block.innerHTML = filtersHTML;

  const filterItems = block.querySelectorAll('.filter-item');

  filterItems.forEach(filter => {
    filter.addEventListener('click', () => {
      // Remove active class from all filters
      filterItems.forEach(f => f.classList.remove('active'));
      
      // Add active class to clicked filter
      filter.classList.add('active');
      
      const filterValue = filter.getAttribute('data-filter');
      
      // Dispatch custom event for listings to listen to
      const filterEvent = new CustomEvent('hotelo-filter', {
        detail: { filter: filterValue }
      });
      document.dispatchEvent(filterEvent);
    });
  });
}
