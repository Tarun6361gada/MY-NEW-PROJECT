// Results Page with Multiple Streaming Platforms, Share, Skip, Watchlist, and Confidence Score

let currentPlatform = 'prime';
let currentRecommendation = null;
let skipsRemaining = 3;
let movieDatabase = [];
let filteredMovies = [];
let currentMovieIndex = 0;

// Movie Database with Complete Metadata
const movieDatabase_full = [
    // ACTION/ADVENTURE
    { genre: 'Action/Adventure', title: 'Mad Max Fury Road', year: 2015, duration: 120, intensity: 'Intense', rating: 8.1, platforms: ['prime', 'netflix', 'disney', 'hotstar'], description: 'A high-octane action thriller with stunning visuals' },
    { genre: 'Action/Adventure', title: 'John Wick', year: 2014, duration: 101, intensity: 'Intense', rating: 7.4, platforms: ['prime', 'netflix', 'hotstar'], description: 'Stylish and thrilling action masterpiece' },
    { genre: 'Action/Adventure', title: 'The Dark Knight', year: 2008, duration: 152, intensity: 'Intense', rating: 9.0, platforms: ['prime', 'netflix', 'hotstar'], description: 'Epic superhero action with deep storytelling' },
    { genre: 'Action/Adventure', title: 'Top Gun Maverick', year: 2022, duration: 131, intensity: 'Moderate', rating: 8.3, platforms: ['prime', 'disney', 'hotstar'], description: 'High-flying action with nostalgia' },
    { genre: 'Action/Adventure', title: 'Mission Impossible 7', year: 2023, duration: 163, intensity: 'Intense', rating: 7.8, platforms: ['prime', 'netflix', 'hotstar'], description: 'Spectacular stunts and action sequences' },
    { genre: 'Action/Adventure', title: 'Dune', year: 2021, duration: 155, intensity: 'Moderate', rating: 8.0, platforms: ['prime', 'disney', 'hotstar'], description: 'Epic sci-fi adventure with great action' },
    { genre: 'Action/Adventure', title: 'Fast & Furious 9', year: 2021, duration: 145, intensity: 'Intense', rating: 5.7, platforms: ['prime', 'netflix', 'hotstar'], description: 'High-speed action and adventure' },
    
    // COMEDY
    { genre: 'Comedy', title: 'The Grand Budapest Hotel', year: 2014, duration: 99, intensity: 'Light', rating: 8.3, platforms: ['prime', 'netflix', 'hotstar'], description: 'Quirky and hilarious comedy' },
    { genre: 'Comedy', title: 'Superbad', year: 2007, duration: 113, intensity: 'Light', rating: 7.6, platforms: ['prime', 'netflix', 'hotstar'], description: 'Hilarious teen comedy classic' },
    { genre: 'Comedy', title: 'The Hangover', year: 2009, duration: 100, intensity: 'Moderate', rating: 7.7, platforms: ['prime', 'netflix', 'hotstar'], description: 'Outrageous comedy with great humor' },
    { genre: 'Comedy', title: 'Knives Out', year: 2019, duration: 130, intensity: 'Light', rating: 8.1, platforms: ['prime', 'netflix', 'disney', 'hotstar'], description: 'Comedy mystery that\'s both fun and clever' },
    { genre: 'Comedy', title: 'Everything Everywhere All At Once', year: 2022, duration: 139, intensity: 'Moderate', rating: 8.1, platforms: ['prime', 'netflix', 'hotstar'], description: 'Quirky sci-fi comedy adventure' },
    
    // DRAMA/ROMANCE
    { genre: 'Drama/Romance', title: 'The Notebook', year: 2004, duration: 123, intensity: 'Moderate', rating: 7.8, platforms: ['prime', 'netflix', 'hotstar'], description: 'Timeless romantic drama' },
    { genre: 'Drama/Romance', title: 'La La Land', year: 2016, duration: 128, intensity: 'Moderate', rating: 8.0, platforms: ['prime', 'netflix', 'hotstar'], description: 'Beautiful romantic musical drama' },
    { genre: 'Drama/Romance', title: 'Titanic', year: 1997, duration: 194, intensity: 'Intense', rating: 7.8, platforms: ['prime', 'netflix', 'hotstar'], description: 'Epic romance and drama' },
    { genre: 'Drama/Romance', title: 'Pride and Prejudice', year: 2005, duration: 127, intensity: 'Light', rating: 7.8, platforms: ['prime', 'netflix', 'hotstar'], description: 'Classic romantic drama' },
    { genre: 'Drama/Romance', title: 'Eternal Sunshine of the Spotless Mind', year: 2004, duration: 108, intensity: 'Intense', rating: 8.3, platforms: ['prime', 'netflix', 'hotstar'], description: 'Unique sci-fi romantic drama' },
    { genre: 'Drama/Romance', title: 'The Shape of Water', year: 2017, duration: 123, intensity: 'Moderate', rating: 7.3, platforms: ['prime', 'netflix', 'hotstar'], description: 'Enchanting fantasy romance' },
    
    // SCI-FI/THRILLER
    { genre: 'Sci-Fi/Thriller', title: 'Inception', year: 2010, duration: 148, intensity: 'Intense', rating: 8.8, platforms: ['prime', 'netflix', 'hotstar'], description: 'Mind-bending sci-fi thriller masterpiece' },
    { genre: 'Sci-Fi/Thriller', title: 'The Matrix', year: 1999, duration: 136, intensity: 'Intense', rating: 8.7, platforms: ['prime', 'netflix', 'hotstar'], description: 'Revolutionary sci-fi thriller' },
    { genre: 'Sci-Fi/Thriller', title: 'Interstellar', year: 2014, duration: 169, intensity: 'Intense', rating: 8.6, platforms: ['prime', 'hotstar'], description: 'Epic sci-fi adventure thriller' },
    { genre: 'Sci-Fi/Thriller', title: 'Blade Runner 2049', year: 2017, duration: 163, intensity: 'Intense', rating: 8.0, platforms: ['prime', 'netflix', 'hotstar'], description: 'Visually stunning sci-fi thriller' },
    { genre: 'Sci-Fi/Thriller', title: 'The Sixth Sense', year: 1999, duration: 107, intensity: 'Moderate', rating: 8.1, platforms: ['prime', 'netflix', 'hotstar'], description: 'Classic psychological thriller' },
    { genre: 'Sci-Fi/Thriller', title: 'Twisters', year: 2024, duration: 122, intensity: 'Intense', rating: 6.5, platforms: ['prime', 'hotstar'], description: 'Thrilling action with disaster elements' },
    
    // HORROR
    { genre: 'Horror', title: 'The Shining', year: 1980, duration: 146, intensity: 'Extreme', rating: 8.4, platforms: ['prime', 'netflix', 'hotstar'], description: 'Psychological horror masterpiece' },
    { genre: 'Horror', title: 'Get Out', year: 2017, duration: 104, intensity: 'Intense', rating: 7.7, platforms: ['prime', 'netflix', 'hotstar'], description: 'Terrifying social thriller' },
    { genre: 'Horror', title: 'Hereditary', year: 2018, duration: 127, intensity: 'Extreme', rating: 7.6, platforms: ['prime', 'netflix', 'hotstar'], description: 'Disturbing and intense horror' },
    { genre: 'Horror', title: 'A Quiet Place', year: 2018, duration: 95, intensity: 'Intense', rating: 7.5, platforms: ['prime', 'netflix', 'hotstar'], description: 'Suspenseful and innovative horror' },
    { genre: 'Horror', title: 'The Conjuring', year: 2013, duration: 112, intensity: 'Intense', rating: 7.5, platforms: ['prime', 'netflix', 'hotstar'], description: 'Atmospheric supernatural horror' },
    
    // FAMILY/ANIMATED
    { genre: 'Family/Animated', title: 'Toy Story', year: 1995, duration: 81, intensity: 'Light', rating: 8.3, platforms: ['prime', 'disney', 'hotstar'], description: 'Classic animated adventure for all ages' },
    { genre: 'Family/Animated', title: 'Frozen', year: 2013, duration: 102, intensity: 'Light', rating: 7.4, platforms: ['prime', 'disney', 'hotstar'], description: 'Beloved animated musical' },
    { genre: 'Family/Animated', title: 'Encanto', year: 2021, duration: 102, intensity: 'Light', rating: 7.2, platforms: ['prime', 'disney', 'hotstar'], description: 'Colorful animated family film' },
    { genre: 'Family/Animated', title: 'Coco', year: 2017, duration: 105, intensity: 'Light', rating: 8.4, platforms: ['prime', 'disney', 'hotstar'], description: 'Beautiful animated family adventure' },
    { genre: 'Family/Animated', title: 'Inside Out', year: 2015, duration: 98, intensity: 'Light', rating: 8.2, platforms: ['prime', 'disney', 'hotstar'], description: 'Creative animated family film' },
    { genre: 'Family/Animated', title: 'The Lion King', year: 1994, duration: 88, intensity: 'Light', rating: 8.5, platforms: ['prime', 'disney', 'hotstar'], description: 'Epic animated classic' },
    { genre: 'Family/Animated', title: 'Spirited Away', year: 2001, duration: 125, intensity: 'Light', rating: 8.6, platforms: ['prime', 'netflix', 'hotstar'], description: 'Magical animated adventure' }
];

// Platform URLs - Category-specific pages for each platform
const platformURLs = {
    prime: {
        'Action/Adventure': 'https://www.primevideo.com/storefront/ref=atv_nb_sf_act?contentType=movie&contentId=action',
        'Comedy': 'https://www.primevideo.com/storefront/ref=atv_nb_sf_com?contentType=movie&contentId=comedy',
        'Drama/Romance': 'https://www.primevideo.com/storefront/ref=atv_nb_sf_rom?contentType=movie&contentId=romance',
        'Sci-Fi/Thriller': 'https://www.primevideo.com/storefront/ref=atv_nb_sf_thr?contentType=movie&contentId=thriller',
        'Horror': 'https://www.primevideo.com/storefront/ref=atv_nb_sf_hor?contentType=movie&contentId=horror',
        'Family/Animated': 'https://www.primevideo.com/storefront/ref=atv_nb_sf_fam?contentType=movie&contentId=family'
    },
    netflix: {
        'Action/Adventure': 'https://www.netflix.com/browse/genre/1365',
        'Comedy': 'https://www.netflix.com/browse/genre/6548',
        'Drama/Romance': 'https://www.netflix.com/browse/genre/8883',
        'Sci-Fi/Thriller': 'https://www.netflix.com/browse/genre/852490',
        'Horror': 'https://www.netflix.com/browse/genre/8711',
        'Family/Animated': 'https://www.netflix.com/browse/genre/783'
    },
    disney: {
        'Action/Adventure': 'https://www.disneyplus.com/movies?contentType=movies&category=action-adventure',
        'Comedy': 'https://www.disneyplus.com/movies?contentType=movies&category=comedy',
        'Drama/Romance': 'https://www.disneyplus.com/movies?contentType=movies&category=drama',
        'Sci-Fi/Thriller': 'https://www.disneyplus.com/movies?contentType=movies&category=science-fiction',
        'Horror': 'https://www.disneyplus.com/movies?contentType=movies&category=thriller',
        'Family/Animated': 'https://www.disneyplus.com/movies?contentType=movies&category=animation'
    },
    hotstar: {
        'Action/Adventure': 'https://www.hotstar.com/in/movies?genre=action',
        'Comedy': 'https://www.hotstar.com/in/movies?genre=comedy',
        'Drama/Romance': 'https://www.hotstar.com/in/movies?genre=romance',
        'Sci-Fi/Thriller': 'https://www.hotstar.com/in/movies?genre=thriller',
        'Horror': 'https://www.hotstar.com/in/movies?genre=horror',
        'Family/Animated': 'https://www.hotstar.com/in/movies?genre=family'
    }
};

// Movie Category Info
const categoryInfo = {
    'Action/Adventure': {
        description: 'Get ready for adrenaline-pumping action sequences, thrilling adventures, and epic battles that will keep you on the edge of your seat!',
        tags: ['Action', 'Adventure', 'Thriller'],
        confidence: 92
    },
    'Comedy': {
        description: 'Laugh out loud with hilarious comedies that will brighten your day. Perfect for unwinding and having a great time!',
        tags: ['Comedy', 'Funny', 'Entertainment'],
        confidence: 89
    },
    'Drama/Romance': {
        description: 'Experience heartfelt stories, emotional journeys, and beautiful romances that will touch your soul.',
        tags: ['Drama', 'Romance', 'Emotional'],
        confidence: 95
    },
    'Sci-Fi/Thriller': {
        description: 'Dive into mind-bending sci-fi worlds and suspenseful thrillers that challenge your imagination.',
        tags: ['Sci-Fi', 'Thriller', 'Mystery'],
        confidence: 88
    },
    'Horror': {
        description: 'Prepare for spine-chilling scares and terrifying tales that will haunt your dreams!',
        tags: ['Horror', 'Scary', 'Suspense'],
        confidence: 85
    },
    'Family/Animated': {
        description: 'Enjoy heartwarming family movies and delightful animations perfect for all ages!',
        tags: ['Family', 'Animated', 'Kids'],
        confidence: 93
    }
};

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Results page loaded - Initializing...');
    
    try {
        // Check if elements exist
        const platformBtns = document.querySelectorAll('.platform-btn');
        const watchBtn = document.getElementById('watch-btn');
        const skipBtn = document.getElementById('skip-btn');
        
        console.log('Platform buttons found:', platformBtns.length);
        console.log('Watch button found:', !!watchBtn);
        console.log('Skip button found:', !!skipBtn);
        
        // Load saved platform preference
        const savedPlatform = localStorage.getItem('preferredPlatform');
        if (savedPlatform) {
            currentPlatform = savedPlatform;
            updateActivePlatform(savedPlatform);
        }
        
        // Platform selector
        platformBtns.forEach((btn, index) => {
            console.log(`Setting up platform button ${index + 1}:`, btn.dataset.platform);
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const platform = this.dataset.platform;
                console.log('✓ Platform button clicked:', platform, '| Previous platform:', currentPlatform);
                
                currentPlatform = platform;
                localStorage.setItem('preferredPlatform', platform);
                updateActivePlatform(platform);
                
                // Show visual feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                // Always regenerate recommendation when platform changes
                console.log('🔄 Regenerating recommendation for new platform:', platform);
                generateRecommendation();
                
                // Show brief loading indicator
                const card = document.getElementById('recommendation-card');
                if (card && card.style.display !== 'none') {
                    card.style.opacity = '0.5';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 300);
                }
            });
        });
        
        // Show loading then recommendation
        setTimeout(() => {
            console.log('🎬 Triggering recommendation generation...');
            const loadingState = document.getElementById('loading-state');
            const recommendationCard = document.getElementById('recommendation-card');
            
            if (loadingState) {
                loadingState.style.display = 'none';
            }
            
            generateRecommendation();
            
            if (recommendationCard) {
                recommendationCard.style.display = 'block';
            }
        }, 2000);
        
        // Watch button
        if (watchBtn) {
            watchBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('✓ Watch Now button clicked!');
                
                if (currentRecommendation) {
                    console.log('Redirecting to movie...');
                    
                    // Visual feedback
                    this.innerHTML = '<span class="btn-icon">⏳</span> Loading...';
                    this.style.opacity = '0.7';
                    
                    setTimeout(() => {
                        redirectToMovie();
                    }, 500);
                } else {
                    console.error('No recommendation available!');
                }
            });
        } else {
            console.warn('Watch button not found in DOM!');
        }
        
        // Skip button
        if (skipBtn) {
            skipBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('✓ Skip button clicked!');
                
                if (skipsRemaining > 0) {
                    console.log('Skip clicked - Skips remaining:', skipsRemaining - 1);
                    
                    skipsRemaining--;
                    const skipsLeftEl = document.getElementById('skips-left');
                    if (skipsLeftEl) {
                        skipsLeftEl.textContent = skipsRemaining;
                    }
                    
                    // Visual feedback - loading state
                    const card = document.getElementById('recommendation-card');
                    if (card) {
                        card.style.opacity = '0.3';
                        card.style.transform = 'scale(0.98)';
                    }
                    
                    setTimeout(() => {
                        // Cycle to next movie in filtered list
                        if (filteredMovies.length > 0) {
                            currentMovieIndex = (currentMovieIndex + 1) % filteredMovies.length;
                            const nextMovie = filteredMovies[currentMovieIndex];
                            const userAnswers = JSON.parse(localStorage.getItem('userAnswers') || '{}');
                            const matchScore = calculateMatchScore(nextMovie, userAnswers);
                            
                            currentRecommendation = {
                                ...nextMovie,
                                matchScore: matchScore,
                                platform: currentPlatform
                            };
                            
                            updateMovieUI(nextMovie, matchScore, userAnswers);
                        } else {
                            generateRecommendation();
                        }
                        
                        if (card) {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }
                    }, 400);
                    
                    if (skipsRemaining === 0) {
                        setTimeout(() => {
                            this.disabled = true;
                            this.innerHTML = '<span class="btn-icon">✕</span> No more skips';
                            this.style.opacity = '0.5';
                            this.style.cursor = 'not-allowed';
                        }, 400);
                    }
                }
            });
        } else {
            console.warn('Skip button not found in DOM!');
        }
        
        // Watchlist button - with null check
        const watchlistBtn = document.getElementById('watchlist-btn');
        if (watchlistBtn) {
            watchlistBtn.addEventListener('click', function() {
                console.log('Add to Watchlist clicked');
                addToWatchlist();
            });
        }
        
        // Share buttons - with null checks
        const shareWhatsapp = document.getElementById('share-whatsapp');
        if (shareWhatsapp) {
            shareWhatsapp.addEventListener('click', () => {
                console.log('Share on WhatsApp clicked');
                shareOn('whatsapp');
            });
        }
        
        const shareFacebook = document.getElementById('share-facebook');
        if (shareFacebook) {
            shareFacebook.addEventListener('click', () => {
                console.log('Share on Facebook clicked');
                shareOn('facebook');
            });
        }
        
        const shareTwitter = document.getElementById('share-twitter');
        if (shareTwitter) {
            shareTwitter.addEventListener('click', () => {
                console.log('Share on Twitter clicked');
                shareOn('twitter');
            });
        }
        
        const copyLinkBtn = document.getElementById('copy-link');
        if (copyLinkBtn) {
            copyLinkBtn.addEventListener('click', () => {
                console.log('Copy Link clicked');
                copyLink();
            });
        }
        
        // Watchlist modal
        const closeWatchlistBtn = document.getElementById('close-watchlist');
        if (closeWatchlistBtn) {
            closeWatchlistBtn.addEventListener('click', function() {
                const modal = document.getElementById('watchlist-modal');
                if (modal) {
                    modal.style.display = 'none';
                }
            });
        }
        
        // Show watchlist when clicking on watchlist count (if exists)
        window.showWatchlist = function() {
            displayWatchlist();
            const modal = document.getElementById('watchlist-modal');
            if (modal) {
                modal.style.display = 'flex';
            }
        };
        
        console.log('✅ All event listeners attached successfully');
    } catch (error) {
        console.error('❌ Error during initialization:', error);
    }
});

function updateActivePlatform(platform) {
    document.querySelectorAll('.platform-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.platform === platform) {
            btn.classList.add('active');
        }
    });
}

// HELPER: Convert year preference to acceptable movie years
function getYearRange(yearPreference) {
    const currentYear = new Date().getFullYear();
    switch(yearPreference) {
        case '5years':
            return currentYear - 5;
        case '10years':
            return currentYear - 10;
        case '25years':
            return currentYear - 25;
        case 'Anytime':
        default:
            return 1900;
    }
}

// HELPER: Convert duration string to minutes
function getDurationInMinutes(durationCategory) {
    switch(durationCategory) {
        case 'Short': return 90;
        case 'Medium': return 120;
        case 'Long': return 150;
        case 'Epic': return 999;
        default: return 120;
    }
}

// HELPER: Calculate match score based on all criteria
function calculateMatchScore(movie, userAnswers) {
    let score = 100;
    
    // Genre match (most important)
    if (movie.genre !== userAnswers.mood) {
        score -= 50;
    }
    
    // Year preference
    const minYear = getYearRange(userAnswers.year);
    if (movie.year < minYear) {
        score -= 20;
    }
    
    // Duration preference
    const maxDuration = getDurationInMinutes(userAnswers.duration);
    if (movie.duration > maxDuration) {
        score -= 15;
    }
    
    // Intensity match
    if (movie.intensity !== userAnswers.intensity) {
        score -= 10;
    }
    
    // Rating preference
    const minRating = parseFloat(userAnswers.rating || "7.0");
    if (movie.rating < minRating) {
        score -= 10;
    }
    
    // Platform availability
    if (!movie.platforms.includes(currentPlatform)) {
        score -= 30;
    }
    
    return Math.max(0, score);
}

// FILTER: Get movies matching user criteria
function filterMovies(userAnswers) {
    console.log('🔍 ========== FILTERING MOVIES ==========');
    console.log('User Criteria:');
    console.log('  - Genre/Mood:', userAnswers.mood);
    console.log('  - Year:', userAnswers.year);
    console.log('  - Duration:', userAnswers.duration);
    console.log('  - Intensity:', userAnswers.intensity);
    console.log('  - Rating:', userAnswers.rating);
    console.log('  - Platform:', currentPlatform);
    
    let filtered = movieDatabase_full.filter(movie => {
        // Must match genre
        if (movie.genre !== userAnswers.mood) {
            return false;
        }
        
        // Must meet minimum year
        const minYear = getYearRange(userAnswers.year);
        if (movie.year < minYear) {
            return false;
        }
        
        // Must meet maximum duration
        const maxDuration = getDurationInMinutes(userAnswers.duration);
        if (movie.duration > maxDuration) {
            return false;
        }
        
        // Must match intensity
        if (movie.intensity !== userAnswers.intensity) {
            return false;
        }
        
        // Must meet minimum rating
        const minRating = parseFloat(userAnswers.rating || "7.0");
        if (movie.rating < minRating) {
            return false;
        }
        
        // Must be available on current platform
        if (!movie.platforms.includes(currentPlatform)) {
            return false;
        }
        
        return true;
    });
    
    console.log(`✅ Strict filtering result: ${filtered.length} movies match ALL criteria`);
    if (filtered.length > 0 && filtered.length <= 5) {
        console.log('Matching movies:', filtered.map(m => `${m.title} (${m.genre})`).join(', '));
    }
    console.log('==========================================');
    return filtered;
}

// Helper to update movie UI elements
function updateMovieUI(movie, matchScore, userAnswers) {
    const titleEl = document.getElementById('movie-category');
    const descEl = document.getElementById('movie-description');
    const confNumEl = document.getElementById('confidence-number');
    const confDescEl = document.getElementById('confidence-description');
    
    if (titleEl) titleEl.textContent = movie.title;
    if (descEl) descEl.textContent = `${movie.description} (Rating: ${movie.rating}/10)`;
    if (confNumEl) confNumEl.textContent = matchScore;
    if (confDescEl) {
        confDescEl.textContent = `${matchScore}% match - Perfect for your ${userAnswers.mood.toLowerCase()} preference!`;
    }
    
    // Update confidence circle
    const circle = document.getElementById('confidence-circle');
    if (circle) {
        const circumference = 314;
        const offset = circumference - (matchScore / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }
    
    // Update tags
    const tagsContainer = document.getElementById('movie-tags');
    if (tagsContainer) {
        tagsContainer.innerHTML = '';
        const tags = [movie.genre, `${movie.year}`, `${movie.duration}m`];
        tags.forEach(tag => {
            const tagEl = document.createElement('span');
            tagEl.className = 'tag';
            tagEl.textContent = tag;
            tagsContainer.appendChild(tagEl);
        });
    }
    console.log('✅ UI updated for:', movie.title);
}

function generateRecommendation() {
    console.log('🎬 Generating recommendation...');
    const userAnswersJSON = localStorage.getItem('userAnswers');
    
    console.log('📦 LocalStorage userAnswers:', userAnswersJSON);
    
    if (userAnswersJSON) {
        try {
            const userAnswers = JSON.parse(userAnswersJSON);
            console.log('📝 Parsed User Answers:', userAnswers);
            console.log('🎭 Current Platform:', currentPlatform);
            console.log('🎬 Selected Genre:', userAnswers.mood);
            
            // Filter movies based on ALL criteria
            filteredMovies = filterMovies(userAnswers);
            
            if (filteredMovies.length === 0) {
                console.warn('⚠️ No exact matches found, relaxing filters...');
                // Fallback Level 1: Match genre and platform only (ignore other criteria)
                filteredMovies = movieDatabase_full.filter(movie => 
                    movie.genre === userAnswers.mood && 
                    movie.platforms.includes(currentPlatform)
                );
                console.log('🔄 Fallback Level 1: Genre + Platform filtered to:', filteredMovies.length, 'movies');
                
                if (filteredMovies.length === 0) {
                    console.error('❌ No movies found for genre:', userAnswers.mood, 'on platform:', currentPlatform);
                    // Fallback Level 2: Match genre only (any platform)
                    filteredMovies = movieDatabase_full.filter(movie => movie.genre === userAnswers.mood);
                    console.log('🔄 Fallback Level 2: Genre only filtered to:', filteredMovies.length, 'movies (showing available platforms)');
                    
                    if (filteredMovies.length === 0) {
                        console.error('❌ CRITICAL: No movies at all for genre:', userAnswers.mood);
                        alert(`Sorry, no ${userAnswers.mood} movies are available in our database. Please go back and select a different genre.`);
                        return;
                    }
                }
            }
            
            console.log(`📊 Found ${filteredMovies.length} potential matches`);
            
            // Get first movie from filtered list
            if (filteredMovies.length > 0) {
                currentMovieIndex = 0;
                const selectedMovie = filteredMovies[currentMovieIndex];
                
                console.log('🎯 Selected movie:', selectedMovie.title, '| Genre:', selectedMovie.genre, '| Platform:', currentPlatform);
                
                // Verify the movie matches the user's genre
                if (selectedMovie.genre !== userAnswers.mood) {
                    console.error('❌ GENRE MISMATCH! User selected:', userAnswers.mood, 'but showing:', selectedMovie.genre);
                }
                
                const matchScore = calculateMatchScore(selectedMovie, userAnswers);
                
                currentRecommendation = {
                    ...selectedMovie,
                    matchScore: matchScore,
                    platform: currentPlatform
                };
                
                console.log('🎬 RECOMMENDED MOVIE:', currentRecommendation);
                
                updateMovieUI(selectedMovie, matchScore, userAnswers);
                console.log('✅ Recommendation fully generated');
            } else {
                console.error('❌ No movies available after filtering');
                alert(`Sorry, no ${userAnswers.mood} movies are available. Please go back and select a different genre.`);
            }
        } catch (e) {
            console.error('❌ Error generating recommendation:', e);
            console.error('Error stack:', e.stack);
            alert('An error occurred while generating your recommendation. Please try again.');
        }
    } else {
        console.warn('⚠️ No user answers found in localStorage, using default');
        alert('No preferences found. Please go back and complete the questionnaire.');
        setTimeout(() => {
            window.location.href = 'Picker.html';
        }, 2000);
    }
}

function useDefaultRecommendation(userAnswers) {
    const defaultGenre = userAnswers?.mood || 'Drama/Romance';
    const defaultMovies = movieDatabase_full.filter(m => m.genre === defaultGenre && m.platforms.includes(currentPlatform));
    
    if (defaultMovies.length > 0) {
        filteredMovies = defaultMovies;
        currentMovieIndex = 0;
        const movie = defaultMovies[0];
        
        currentRecommendation = {
            ...movie,
            matchScore: 75,
            platform: currentPlatform
        };
        
        const defaultAnswers = userAnswers || { mood: defaultGenre };
        updateMovieUI(movie, 75, defaultAnswers);
        console.log('Using default recommendation:', movie.title);
    }
}

function redirectToMovie() {
    if (currentRecommendation && currentRecommendation.genre) {
        const searchQuery = encodeURIComponent(currentRecommendation.title);
        
        let platformUrl = '';
        
        switch(currentPlatform) {
            case 'prime':
                platformUrl = `https://www.primevideo.com/search?ref=atv_nb_sr&k=${searchQuery}`;
                break;
            case 'netflix':
                platformUrl = `https://www.netflix.com/search?q=${searchQuery}`;
                break;
            case 'disney':
                platformUrl = `https://www.disneyplus.com/search?q=${searchQuery}`;
                break;
            case 'hotstar':
                platformUrl = `https://www.hotstar.com/search?q=${searchQuery}`;
                break;
            default:
                platformUrl = platformURLs[currentPlatform][currentRecommendation.genre];
        }
        
        console.log('✓ Redirecting to:', platformUrl);
        console.log('Movie:', currentRecommendation.title);
        console.log('Platform:', currentPlatform);
        console.log('Genre:', currentRecommendation.genre);
        
        // Clear and redirect
        localStorage.removeItem('userAnswers');
        window.location.href = platformUrl;
    } else {
        console.error('❌ Cannot redirect - No valid recommendation');
        alert('Unable to redirect. Please try selecting a platform and genre again.');
    }
}

function addToWatchlist() {
    if (!currentRecommendation) return;
    
    let watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    
    const item = {
        id: Date.now(),
        title: currentRecommendation.title,
        genre: currentRecommendation.genre,
        platform: currentRecommendation.platform,
        rating: currentRecommendation.rating,
        addedAt: new Date().toLocaleString()
    };
    
    watchlist.push(item);
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    
    // Show feedback
    const btn = document.getElementById('watchlist-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span class="btn-icon">✓</span> Added!';
    btn.style.background = 'rgba(0, 255, 0, 0.2)';
    btn.style.borderColor = 'rgba(0, 255, 0, 0.5)';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.style.borderColor = '';
    }, 2000);
}

function displayWatchlist() {
    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    const container = document.getElementById('watchlist-items');
    
    if (watchlist.length === 0) {
        container.innerHTML = '<p class="empty-watchlist">Your watchlist is empty. Add movies to watch later!</p>';
        return;
    }
    
    container.innerHTML = '';
    watchlist.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'watchlist-item';
        itemEl.innerHTML = `
            <div class="watchlist-item-info">
                <h4>${item.title}</h4>
                <p>${item.genre} • ${item.platform.toUpperCase()} • ⭐ ${item.rating}/10</p>
                <small>Added ${item.addedAt}</small>
            </div>
            <button class="watchlist-item-remove" onclick="removeFromWatchlist(${item.id})">Remove</button>
        `;
        container.appendChild(itemEl);
    });
}

window.removeFromWatchlist = function(id) {
    let watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    watchlist = watchlist.filter(item => item.id !== id);
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    displayWatchlist();
};

function shareOn(platform) {
    if (!currentRecommendation) return;
    
    const text = `Check out this ${currentRecommendation.genre} movie "${currentRecommendation.title}" (${currentRecommendation.rating}/10) recommended by FindMeACinema!`;
    const url = window.location.href;
    
    let shareUrl = '';
    
    switch(platform) {
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
            break;
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

function copyLink() {
    const url = window.location.href;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
            showCopyFeedback();
        });
    } else {
        // Fallback
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showCopyFeedback();
    }
}

function showCopyFeedback() {
    const btn = document.getElementById('copy-link');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span class="share-icon">✓</span>';
    btn.style.background = 'rgba(0, 255, 0, 0.2)';
    btn.style.borderColor = 'rgba(0, 255, 0, 0.5)';
    
    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.style.borderColor = '';
    }, 2000);
}
