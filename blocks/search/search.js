const locationNames = [
  "Munnar, Kerala",
  "Goa Beach Resort",
  "Himalayan Trek",
  "Maldives Villa",
  "Coorg Cottage",
  "Mumbai Grand Hotel",
  "Rajasthan Desert Camp",
  "Shimla Mountain Lodge",
  "Andaman Beach Resort",
  "Kashmir Houseboat",
  "Delhi Grand Palace",
  "Darjeeling Tea Estate",
  "Pondicherry Beach Villa",
  "Jaipur Heritage Hotel",
  "Manali Pine Cottage",
  "Ranthambore Safari Lodge"
];

export default function decorate(block) {
  const searchHTML = `
    <div class="search-bar">
      <div class="search-item location-item">
        <label>Location</label>
        <input type="text" id="location-input" placeholder="Where are you going?" autocomplete="off">
        <ul id="suggestions-list" class="suggestions-list"></ul>
      </div>
      <div class="search-item">
        <label>Check In</label>
        <input type="date" id="checkin">
      </div>
      <div class="search-item">
        <label>Check out</label>
        <input type="date" id="checkout">
      </div>
      <div class="search-item">
        <label>Guests</label>
        <input type="number" id="guests-input" min="1" max="15" placeholder="Number of guests">
      </div>
      <button id="search-btn">Search</button>
    </div>
  `;

  block.innerHTML = searchHTML;

  const locationInput = block.querySelector('#location-input');
  const suggestionsList = block.querySelector('#suggestions-list');
  const searchBtn = block.querySelector('#search-btn');
  const checkinInput = block.querySelector('#checkin');
  const checkoutInput = block.querySelector('#checkout');
  const guestsInput = block.querySelector('#guests-input');

  // Autocomplete functionality
  locationInput.addEventListener('input', () => {
    const input = locationInput.value.toLowerCase().trim();
    suggestionsList.innerHTML = '';

    if (input) {
      const matches = locationNames.filter(name => name.toLowerCase().includes(input));

      matches.forEach(match => {
        const li = document.createElement('li');
        li.textContent = match;
        li.addEventListener('click', () => {
          locationInput.value = match;
          suggestionsList.classList.remove('show');
          performSearch();
        });
        suggestionsList.appendChild(li);
      });

      if (matches.length > 0) {
        suggestionsList.classList.add('show');
      } else {
        suggestionsList.classList.remove('show');
      }
    } else {
      suggestionsList.classList.remove('show');
    }
  });

  // Close suggestions when clicking outside
  document.addEventListener('click', (e) => {
    if (!locationInput.contains(e.target) && !suggestionsList.contains(e.target)) {
      suggestionsList.classList.remove('show');
    }
  });

  // Search functionality
  function performSearch() {
    const searchQuery = locationInput.value.toLowerCase().trim();
    
    // Dispatch custom event for listings to listen to
    const searchEvent = new CustomEvent('hotelo-search', {
      detail: { query: searchQuery }
    });
    document.dispatchEvent(searchEvent);
  }

  searchBtn.addEventListener('click', performSearch);

  locationInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      performSearch();
      suggestionsList.classList.remove('show');
    }
  });

  // Date validation
  const today = new Date().toISOString().split('T')[0];
  checkinInput.setAttribute('min', today);

  checkinInput.addEventListener('change', () => {
    const selectedCheckin = checkinInput.value;
    checkoutInput.setAttribute('min', selectedCheckin);
    
    if (checkoutInput.value && checkoutInput.value <= selectedCheckin) {
      checkoutInput.value = '';
      // eslint-disable-next-line no-alert
      alert('Check-out date must be after check-in date');
    }
  });

  checkoutInput.addEventListener('change', () => {
    const selectedCheckin = checkinInput.value;
    const selectedCheckout = checkoutInput.value;
    
    if (selectedCheckin && selectedCheckout <= selectedCheckin) {
      checkoutInput.value = '';
      // eslint-disable-next-line no-alert
      alert('Check-out date must be after check-in date');
    }
  });

  // Guest input validation
  const MAX_GUESTS = 15;
  guestsInput.addEventListener('input', () => {
    const value = parseInt(guestsInput.value, 10);
    
    if (value > MAX_GUESTS) {
      // eslint-disable-next-line no-alert
      alert(`Maximum ${MAX_GUESTS} guests allowed`);
      guestsInput.value = MAX_GUESTS;
    }
    
    if (value < 1 && guestsInput.value !== '') {
      guestsInput.value = 1;
    }
  });
}
