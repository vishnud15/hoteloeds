const propertiesData = [
  {
    id: '1',
    category: 'cabins',
    name: 'Munnar, Kerala',
    image: 'https://images.unsplash.com/photo-1606402179428-a57976d71fa4?q=80&w=1074&auto=format&fit=crop',
    distance: '462 kilometers away',
    dates: 'Oct 15-20',
    price: 125
  },
  {
    id: '2',
    category: 'beach',
    name: 'Goa Beach Resort',
    image: 'https://q-xx.bstatic.com/xdata/images/hotel/max1200/207321005.jpg?k=1edb37487105bfdb2e86e1cc39788982b80d3a523a5eace91e62f3f2c32ae469&o=',
    distance: '580 kilometers away',
    dates: 'Nov 5-10',
    price: 180
  },
  {
    id: '3',
    category: 'exp',
    name: 'Himalayan Trek',
    image: 'https://livingnomads.com/wp-content/uploads/2017/10/05/himalayan-trekking-3.jpg',
    distance: '1200 kilometers away',
    dates: 'Dec 1-7',
    price: 95
  },
  {
    id: '4',
    category: 'beach',
    name: 'Maldives Villa',
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1149&auto=format&fit=crop',
    distance: '2400 kilometers away',
    dates: 'Jan 15-22',
    price: 450
  },
  {
    id: '5',
    category: 'cabins',
    name: 'Coorg Cottage',
    image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=1170&auto=format&fit=crop',
    distance: '350 kilometers away',
    dates: 'Oct 20-25',
    price: 110
  },
  {
    id: '6',
    category: 'serv',
    name: 'Mumbai Grand Hotel',
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/26/6e/23/ac/grand-hotel-mumbai.jpg?w=700&h=-1&s=1',
    distance: '1400 kilometers away',
    dates: 'Nov 12-16',
    price: 275
  },
  {
    id: '7',
    category: 'exp',
    name: 'Rajasthan Desert Camp',
    image: 'https://indiathrills.com/wp-content/uploads/2020/07/P1.jpg',
    distance: '920 kilometers away',
    dates: 'Feb 1-5',
    price: 85
  },
  {
    id: '8',
    category: 'cabins',
    name: 'Shimla Mountain Lodge',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1165&auto=format&fit=crop',
    distance: '680 kilometers away',
    dates: 'Dec 15-20',
    price: 145
  },
  {
    id: '9',
    category: 'beach',
    name: 'Andaman Beach Resort',
    image: 'https://www.andamantourism.org/wp-content/uploads/2019/12/seashell-havelock-andaman.jpg',
    distance: '1800 kilometers away',
    dates: 'Jan 10-15',
    price: 200
  },
  {
    id: '10',
    category: 'exp',
    name: 'Kashmir Houseboat',
    image: 'https://kashmirkarewa.com/wp-content/uploads/2022/08/boat-rentals-pune-maharashtra-processed-600x500-1-600x426.jpg',
    distance: '1500 kilometers away',
    dates: 'Feb 5-10',
    price: 120
  },
  {
    id: '11',
    category: 'serv',
    name: 'Delhi Grand Palace',
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1632&auto=format&fit=crop',
    distance: '1200 kilometers away',
    dates: 'Mar 1-5',
    price: 300
  },
  {
    id: '12',
    category: 'cabins',
    name: 'Darjeeling Tea Estate',
    image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1170&auto=format&fit=crop',
    distance: '800 kilometers away',
    dates: 'Apr 15-20',
    price: 135
  },
  {
    id: '13',
    category: 'beach',
    name: 'Pondicherry Beach Villa',
    image: 'https://www.holidify.com/images/cmsuploads/compressed/b6113e85-dcfc-47c4-b3c6-639ab0589347_20210122143324.jpg',
    distance: '2200 kilometers away',
    dates: 'May 10-15',
    price: 160
  },
  {
    id: '14',
    category: 'serv',
    name: 'Jaipur Heritage Hotel',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1170&auto=format&fit=crop',
    distance: '950 kilometers away',
    dates: 'Mar 20-25',
    price: 220
  },
  {
    id: '15',
    category: 'cabins',
    name: 'Manali Pine Cottage',
    image: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=1170&auto=format&fit=crop',
    distance: '720 kilometers away',
    dates: 'Jun 1-6',
    price: 155
  },
  {
    id: '16',
    category: 'exp',
    name: 'Ranthambore Safari Lodge',
    image: 'https://images.unsplash.com/photo-1504870712357-65ea720d6078?q=80&w=1176&auto=format&fit=crop',
    distance: '1100 kilometers away',
    dates: 'Apr 5-10',
    price: 175
  }
];

// LocalStorage management
function manageLocalStorage(action, key, value) {
  if (action === 'get') {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } if (action === 'set') {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } if (action === 'remove') {
    localStorage.removeItem(key);
    return true;
  }
  return null;
}

let currentFilter = 'all';
let currentSearchQuery = '';
let likedCards = manageLocalStorage('get', 'likedCards') || [];

export default function decorate(block) {
  const listingsContainer = document.createElement('div');
  listingsContainer.className = 'listings-container';

  // Render all cards
  renderCards(listingsContainer);

  block.textContent = '';
  block.append(listingsContainer);

  // Setup intersection observer for animations
  setupIntersectionObserver();

  // Listen for filter events
  document.addEventListener('hotelo-filter', (e) => {
    currentFilter = e.detail.filter;
    applyFilterAndSearch();
  });

  // Listen for search events
  document.addEventListener('hotelo-search', (e) => {
    currentSearchQuery = e.detail.query;
    applyFilterAndSearch();
  });
}

function renderCards(container) {
  container.innerHTML = '';

  propertiesData.forEach(property => {
    const card = document.createElement('div');
    card.className = 'card';
    card.setAttribute('data-category', property.category);
    card.setAttribute('data-id', property.id);

    const isLiked = likedCards.includes(property.id);

    card.innerHTML = `
      <div class="heart-icon ${isLiked ? 'liked' : ''}">&#10084;</div>
      <img src="${property.image}" alt="${property.name}" loading="lazy">
      <div class="card-info">
        <h3>${property.name}</h3>
        <p>${property.distance}</p>
        <p>${property.dates}</p>
        <p class="price"><strong>$${property.price}</strong>/night</p>
      </div>
    `;

    // Add heart click event
    const heart = card.querySelector('.heart-icon');
    heart.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleLike(property.id, heart);
    });

    container.appendChild(card);
  });
}

function toggleLike(cardId, heart) {
  heart.classList.toggle('liked');

  if (heart.classList.contains('liked')) {
    if (!likedCards.includes(cardId)) {
      likedCards.push(cardId);
    }
  } else {
    likedCards = likedCards.filter(id => id !== cardId);
  }

  manageLocalStorage('set', 'likedCards', likedCards);
}

function applyFilterAndSearch() {
  const cards = document.querySelectorAll('.listings .card');

  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    const cardTitle = card.querySelector('h3').innerText.toLowerCase();

    // Check if card matches filter
    const matchesFilter = currentFilter === 'all' || currentFilter === cardCategory;

    // Check if card matches search
    const matchesSearch = currentSearchQuery === '' || cardTitle.includes(currentSearchQuery);

    // Show card only if it matches both filter and search
    if (matchesFilter && matchesSearch) {
      card.style.display = 'flex';
      // Remove show class first to allow re-animation
      card.classList.remove('show');
      // Trigger reflow
      // eslint-disable-next-line no-void
      void card.offsetWidth;
      // Re-observe for intersection
      if (window.listingsObserver) {
        window.listingsObserver.unobserve(card);
        window.listingsObserver.observe(card);
      }
    } else {
      card.style.display = 'none';
      card.classList.remove('show');
    }
  });
}

function setupIntersectionObserver() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, {
    threshold: 0.1
  });

  // Store observer globally for re-use
  window.listingsObserver = observer;

  // Observe all cards
  const cards = document.querySelectorAll('.listings .card');
  cards.forEach(card => observer.observe(card));
}
