// Anymovie - Netflix Clone JavaScript
// Main functionality for movie streaming platform

// Movie Database with all provided content
const movieDatabase = [
    {
        id: 1,
        title: "Welcome",
        description: "A thrilling welcome to the Anymovie platform with exclusive content and previews.",
        coverImage: "./resources/movie-posters/family_man.jpg",
        embedUrl: "https://dintezuvio.com/embed/la96qke5mit5",
        downloadUrl: "https://hubcdn.fans/dl/?link=https%3A%2F%2Fpub-58c37aacc5ca4f78ba86b47195edec29.r2.dev%2FIT.Welcome.to.Derry.S01E02.1080p.10Bit.WEB-DL.Hindi.2.0-English.5.1.HEVC.x265-HDHub4u.Ms.mkv",
        category: "featured",
        type: "movie",
        rating: 4.8,
        year: 2024,
        duration: "2h 15m",
        genre: ["Thriller", "Action"]
    },
    {
        id: 2,
        title: "The Family Man S1 E1",
        description: "A compelling story about family, duty, and the choices we make in life.",
        coverImage: "./resources/movie-posters/family_man.jpg",
        embedUrl: "https://dintezuvio.com/embed/o5c8tpfw9vq8",
        downloadUrl: "",
        category: "tv-shows",
        type: "tv",
        rating: 4.6,
        year: 2023,
        duration: "45m",
        genre: ["Drama", "Family"]
    },
    {
        id: 3,
        title: "The Family Man S1 E2",
        description: "The journey continues as relationships are tested and secrets revealed.",
        coverImage: "./resources/movie-posters/family_man_alt.jpg",
        embedUrl: "https://dintezuvio.com/embed/u9zue3yhv61e",
        category: "tv-shows",
        type: "tv",
        rating: 4.5,
        year: 2023,
        duration: "42m",
        genre: ["Drama", "Family"]
    },
    {
        id: 4,
        title: "The Family Man S1 E3",
        description: "Tensions rise as the family faces new challenges and unexpected revelations.",
        coverImage: "./resources/movie-posters/family_man.jpg",
        embedUrl: "https://dintezuvio.com/embed/7dksuu1zik4t",
        category: "tv-shows",
        type: "tv",
        rating: 4.7,
        year: 2023,
        duration: "48m",
        genre: ["Drama", "Family"]
    },
    {
        id: 5,
        title: "The Family Man S1 E4",
        description: "The plot thickens with emotional moments and critical decisions.",
        coverImage: "./resources/movie-posters/family_man_alt.jpg",
        embedUrl: "https://dintezuvio.com/embed/uy9ohp3kb1am",
        category: "tv-shows",
        type: "tv",
        rating: 4.4,
        year: 2023,
        duration: "46m",
        genre: ["Drama", "Family"]
    },
    {
        id: 6,
        title: "The Family Man S1 E5",
        description: "Family bonds are tested in this emotional rollercoaster of an episode.",
        coverImage: "./resources/movie-posters/family_man.jpg",
        embedUrl: "https://dintezuvio.com/embed/3oogcwtkc6sk",
        category: "tv-shows",
        type: "tv",
        rating: 4.6,
        year: 2023,
        duration: "44m",
        genre: ["Drama", "Family"]
    },
    {
        id: 7,
        title: "The Family Man S1 E6",
        description: "The story reaches new heights with unexpected twists and turns.",
        coverImage: "./resources/movie-posters/family_man_alt.jpg",
        embedUrl: "https://dintezuvio.com/embed/uy9ohp3kb1am",
        category: "tv-shows",
        type: "tv",
        rating: 4.5,
        year: 2023,
        duration: "47m",
        genre: ["Drama", "Family"]
    },
    {
        id: 8,
        title: "The Family Man S1 E7",
        description: "The season finale brings resolution and sets up future storylines.",
        coverImage: "./resources/movie-posters/family_man.jpg",
        embedUrl: "https://dintezuvio.com/embed/uy9ohp3kb1am",
        category: "tv-shows",
        type: "tv",
        rating: 4.8,
        year: 2023,
        duration: "50m",
        genre: ["Drama", "Family"]
    },
    {
        id: 9,
        title: "Stranger Things",
        description: "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces.",
        coverImage: "./resources/movie-posters/primitive_war.jpg",
        embedUrl: "https://dintezuvio.com/embed/hpow0ir439f7",
        category: "popular",
        type: "tv",
        rating: 4.9,
        year: 2022,
        duration: "4 seasons",
        genre: ["Sci-Fi", "Horror", "Drama"]
    },
    {
        id: 10,
        title: "Predator: Badlands",
        description: "The ultimate hunter returns in this thrilling installment of the legendary franchise.",
        coverImage: "./resources/movie-posters/predator_badlands.jpg",
        embedUrl: "https://dintezuvio.com/embed/3searyff87wf",
        category: "popular",
        type: "movie",
        rating: 4.3,
        year: 2024,
        duration: "2h 10m",
        genre: ["Action", "Sci-Fi", "Thriller"]
    },
    {
        id: 11,
        title: "Last Samurai Standing",
        description: "An epic tale of honor, courage, and the last warrior's final battle.",
        coverImage: "./resources/movie-posters/last_samurai_standing.jpg",
        embedUrl: "https://dintezuvio.com/embed/0b982ger5u0n",
        category: "new-releases",
        type: "movie",
        rating: 4.7,
        year: 2024,
        duration: "2h 30m",
        genre: ["Action", "Drama", "History"]
    },
    {
        id: 12,
        title: "Aaryan",
        description: "A captivating story of love, ambition, and the price of success in modern India.",
        coverImage: "./resources/movie-posters/aaryan.jpg",
        embedUrl: "https://dintezuvio.com/embed/8tqmb10ekaap",
        category: "popular",
        type: "movie",
        rating: 4.5,
        year: 2023,
        duration: "2h 20m",
        genre: ["Drama", "Romance", "Bollywood"]
    },
    {
        id: 13,
        title: "Troll 1",
        description: "Ancient creatures awaken in this thrilling fantasy adventure.",
        coverImage: "./resources/movie-posters/primitive_war.jpg",
        embedUrl: "https://dintezuvio.com/embed/zmi9qnwhqic7",
        category: "new-releases",
        type: "movie",
        rating: 4.2,
        year: 2023,
        duration: "1h 45m",
        genre: ["Fantasy", "Adventure", "Horror"]
    },
    {
        id: 14,
        title: "Primitive War",
        description: "Survival against prehistoric beasts in this action-packed thriller.",
        coverImage: "./resources/movie-posters/primitive_war.jpg",
        embedUrl: "https://dintezuvio.com/embed/iyjhbog3hoqr",
        category: "popular",
        type: "movie",
        rating: 4.4,
        year: 2024,
        duration: "2h 5m",
        genre: ["Action", "Thriller", "Sci-Fi"]
    },
    {
        id: 15,
        title: "Dracula: A Love Tale",
        description: "The legendary vampire's romantic side unveiled in this gothic romance.",
        coverImage: "./resources/movie-posters/aaryan_alt.jpg",
        embedUrl: "https://dintezuvio.com/embed/eqlwrgc8udk3",
        category: "new-releases",
        type: "movie",
        rating: 4.6,
        year: 2024,
        duration: "2h 15m",
        genre: ["Horror", "Romance", "Fantasy"]
    },
    {
        id: 16,
        title: "Troll 2",
        description: "The epic conclusion to the troll saga with even more mythical creatures.",
        coverImage: "./resources/movie-posters/primitive_war.jpg",
        embedUrl: "https://dintezuvio.com/embed/la96qke5mit5",
        category: "new-releases",
        type: "movie",
        rating: 4.3,
        year: 2024,
        duration: "1h 50m",
        genre: ["Fantasy", "Adventure", "Horror"]
    }
];

// Global variables
let allMovies = [];
let watchlist = [];
let currentSearchResults = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load movies from local storage or use default database
    loadMovies();
    
    // Initialize UI components
    initializeHeroText();
    createFloatingParticles();
    initializeCarousels();
    populateMovieGrids();
    setupEventListeners();
    
    // Initialize search functionality
    setupSearch();
    
    console.log('Anymovie initialized successfully!');
}

function loadMovies() {
    // Try to load movies from localStorage, fallback to default database
    const storedMovies = localStorage.getItem('anymovie_database');
    if (storedMovies) {
        allMovies = JSON.parse(storedMovies);
    } else {
        allMovies = [...movieDatabase];
        saveMoviesToStorage();
    }
    
    // Load watchlist
    const storedWatchlist = localStorage.getItem('anymovie_watchlist');
    if (storedWatchlist) {
        watchlist = JSON.parse(storedWatchlist);
    }
}

function saveMoviesToStorage() {
    localStorage.setItem('anymovie_database', JSON.stringify(allMovies));
}

function saveWatchlistToStorage() {
    localStorage.setItem('anymovie_watchlist', JSON.stringify(watchlist));
}

function initializeHeroText() {
    const heroText = document.getElementById('heroText');
    if (heroText) {
        const typed = new Typed('#heroText', {
            strings: ['UNLIMITED', 'STREAMING', 'ANYMOVIE'],
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

function createFloatingParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particlesContainer.appendChild(particle);
    }
}

function initializeCarousels() {
    // Popular Movies Carousel
    const popularMovies = allMovies.filter(movie => movie.category === 'popular');
    populateCarousel('popularMoviesList', popularMovies);
    
    // TV Shows Carousel
    const tvShows = allMovies.filter(movie => movie.type === 'tv');
    populateCarousel('tvShowsList', tvShows);
    
    // New Releases Carousel
    const newReleases = allMovies.filter(movie => movie.category === 'new-releases');
    populateCarousel('newReleasesList', newReleases);
    
    // Initialize Splide carousels
    initializeSplide('popularMovies');
    initializeSplide('tvShows');
    initializeSplide('newReleases');
}

function populateCarousel(listId, movies) {
    const list = document.getElementById(listId);
    if (!list) return;
    
    list.innerHTML = '';
    
    movies.forEach(movie => {
        const movieElement = createMovieCard(movie);
        const listItem = document.createElement('li');
        listItem.className = 'splide__slide';
        listItem.appendChild(movieElement);
        list.appendChild(listItem);
    });
}

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card relative bg-gray-800 rounded-lg overflow-hidden';
    card.style.aspectRatio = '2/3';
    
    const isInWatchlist = watchlist.includes(movie.id);
    
    card.innerHTML = `
        <img src="${movie.coverImage}" alt="${movie.title}" 
             class="w-full h-full object-cover" 
             onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgdmlld0JveD0iMCAwIDMwMCA0NTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDUwIiBmaWxsPSIjMzc0MTUxIi8+Cjx0ZXh0IHg9IjE1MCIgeT0iMjI1IiBmaWxsPSIjOUNBM0FGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4='">
        <div class="movie-overlay">
            <h3 class="text-white font-bold text-lg mb-2">${movie.title}</h3>
            <div class="flex items-center justify-between mb-2">
                <span class="text-yellow-400 text-sm">★ ${movie.rating}</span>
                <span class="text-gray-300 text-sm">${movie.year}</span>
            </div>
            <p class="text-gray-300 text-sm mb-3 line-clamp-2">${movie.description}</p>
            <div class="flex space-x-2">
                <button onclick="playMovie(${movie.id})" 
                        class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition-colors flex-1">
                    Play
                </button>
                <button onclick="toggleWatchlist(${movie.id})" 
                        class="${isInWatchlist ? 'bg-red-600' : 'bg-gray-600'} hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition-colors">
                    ${isInWatchlist ? '❤️' : '🤍'}
                </button>
            </div>
            ${movie.downloadUrl ? `
            <button onclick="downloadMovie(${movie.id})" 
                    class="w-full bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors mt-2">
                📥 Download
            </button>
            ` : ''}
        </div>
    `;
    
    return card;
}

function initializeSplide(carouselId) {
    const carousel = document.getElementById(carouselId);
    if (!carousel) return;
    
    new Splide(`#${carouselId}`, {
        type: 'loop',
        perPage: 6,
        perMove: 1,
        gap: '1rem',
        pagination: false,
        breakpoints: {
            1024: { perPage: 4 },
            768: { perPage: 3 },
            480: { perPage: 2 }
        }
    }).mount();
}

function populateMovieGrids() {
    const allMoviesGrid = document.getElementById('allMoviesGrid');
    if (!allMoviesGrid) return;
    
    allMoviesGrid.innerHTML = '';
    
    allMovies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        allMoviesGrid.appendChild(movieCard);
    });
}

function setupEventListeners() {
    // Play Welcome Movie button
    const playBtn = document.getElementById('playBtn');
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            const welcomeMovie = allMovies.find(movie => movie.id === 1);
            if (welcomeMovie) {
                playMovie(welcomeMovie.id);
            }
        });
    }
    
    // Download Welcome Movie button
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const welcomeMovie = allMovies.find(movie => movie.id === 1);
            if (welcomeMovie && welcomeMovie.downloadUrl) {
                downloadMovie(welcomeMovie.id);
            } else {
                showNotification('Download not available for this movie');
            }
        });
    }
    
    // Admin button
    const adminBtn = document.getElementById('adminBtn');
    if (adminBtn) {
        adminBtn.addEventListener('click', () => {
            window.location.href = 'admin.html';
        });
    }
    
    // Navigation scroll effect
    window.addEventListener('scroll', handleScroll);
    
    // Movie card hover effects
    setupHoverEffects();
}

function handleScroll() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('nav-blur');
    } else {
        nav.classList.remove('nav-blur');
    }
}

function setupHoverEffects() {
    // Add hover effects using Anime.js
    const movieCards = document.querySelectorAll('.movie-card');
    
    movieCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            anime({
                targets: card,
                scale: 1.05,
                rotateY: 5,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            anime({
                targets: card,
                scale: 1,
                rotateY: 0,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput || !searchResults) return;
    
    let searchTimeout;
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const query = e.target.value.trim();
        
        if (query.length === 0) {
            searchResults.style.display = 'none';
            return;
        }
        
        searchTimeout = setTimeout(() => {
            performSearch(query);
        }, 300);
    });
    
    // Hide search results when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });
}

function performSearch(query) {
    const searchResults = document.getElementById('searchResults');
    if (!searchResults) return;
    
    const results = allMovies.filter(movie => 
        movie.title.toLowerCase().includes(query.toLowerCase()) ||
        movie.description.toLowerCase().includes(query.toLowerCase()) ||
        movie.genre.some(genre => genre.toLowerCase().includes(query.toLowerCase()))
    );
    
    currentSearchResults = results;
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item text-gray-400">No movies found</div>';
    } else {
        searchResults.innerHTML = results.map(movie => `
            <div class="search-result-item" onclick="playMovie(${movie.id})">
                <div class="flex items-center space-x-3">
                    <img src="${movie.coverImage}" alt="${movie.title}" class="w-12 h-16 object-cover rounded">
                    <div>
                        <h4 class="text-white font-semibold">${movie.title}</h4>
                        <p class="text-gray-400 text-sm">${movie.genre.join(', ')} • ${movie.year}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    searchResults.style.display = 'block';
}

function playMovie(movieId) {
    const movie = allMovies.find(m => m.id === movieId);
    if (!movie) {
        console.error('Movie not found:', movieId);
        return;
    }
    
    // Store movie data for player page
    localStorage.setItem('current_movie', JSON.stringify(movie));
    
    // Navigate to player page
    window.location.href = 'player.html';
}

function downloadMovie(movieId) {
    const movie = allMovies.find(m => m.id === movieId);
    if (!movie || !movie.downloadUrl) {
        showNotification('Download link not available');
        return;
    }
    
    // Open download link in new tab
    window.open(movie.downloadUrl, '_blank');
    showNotification('Download started!');
}

function toggleWatchlist(movieId) {
    const index = watchlist.indexOf(movieId);
    
    if (index > -1) {
        watchlist.splice(index, 1);
        showNotification('Removed from watchlist');
    } else {
        watchlist.push(movieId);
        showNotification('Added to watchlist');
    }
    
    saveWatchlistToStorage();
    
    // Update UI
    populateMovieGrids();
    initializeCarousels();
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-red-600 text-white px-4 py-2 rounded-lg z-50 transform translate-x-full transition-transform duration-300';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Hide notification
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Admin Functions (for future use)
function addMovie(movieData) {
    const newId = Math.max(...allMovies.map(m => m.id)) + 1;
    const newMovie = {
        id: newId,
        ...movieData
    };
    
    allMovies.push(newMovie);
    saveMoviesToStorage();
    populateMovieGrids();
    
    return newMovie;
}

function updateMovie(movieId, movieData) {
    const index = allMovies.findIndex(m => m.id === movieId);
    if (index > -1) {
        allMovies[index] = { ...allMovies[index], ...movieData };
        saveMoviesToStorage();
        populateMovieGrids();
        return allMovies[index];
    }
    return null;
}

function deleteMovie(movieId) {
    const index = allMovies.findIndex(m => m.id === movieId);
    if (index > -1) {
        allMovies.splice(index, 1);
        saveMoviesToStorage();
        populateMovieGrids();
        return true;
    }
    return false;
}

// Export functions for global access
window.playMovie = playMovie;
window.toggleWatchlist = toggleWatchlist;
window.addMovie = addMovie;
window.updateMovie = updateMovie;
window.deleteMovie = deleteMovie;

// Initialize scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    duration: 800,
                    easing: 'easeOutQuad',
                    delay: anime.stagger(100)
                });
            }
        });
    }, observerOptions);
    
    // Observe category sections
    document.querySelectorAll('.category-section').forEach(section => {
        observer.observe(section);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initScrollAnimations, 1000);
});

console.log('Anymovie JavaScript loaded successfully!');