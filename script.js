// MoodVibe Journal - JavaScript functionality

// Mood data with quotes, emojis, and music links
const moodData = {
    happy: {
        emojis: ['😊', '😄', '😁', '🤗', '🥰', '😆', '🤩', '😃'],
        quotes: [
            "Happiness is not something ready made. It comes from your own actions. - Dalai Lama",
            "The secret of happiness is to find a congenial work. - Pearl S. Buck",
            "Happiness is a warm puppy. - Charles M. Schulz",
            "The purpose of our lives is to be happy. - Dalai Lama",
            "Happiness is when what you think, what you say, and what you do are in harmony. - Mahatma Gandhi",
            "The best way to cheer yourself up is to try to cheer somebody else up. - Mark Twain"
        ],
        music: [
            "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Never Gonna Give You Up
            "https://www.youtube.com/watch?v=9bZkp7q19f0", // PSY - GANGNAM STYLE
            "https://www.youtube.com/watch?v=L_jWHffIx5E", // Smells Like Teen Spirit
            "https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh" // Happy - Pharrell Williams
        ]
    },
    sad: {
        emojis: ['😢', '😔', '😞', '😟', '😕', '🥺', '😿', '💔'],
        quotes: [
            "The way sadness works is one of the strange riddles of the world. - Lemony Snicket",
            "Tears are words that need to be written. - Paulo Coelho",
            "The walls we build around us to keep sadness out also keeps out the joy. - Jim Rohn",
            "Sadness is but a wall between two gardens. - Kahlil Gibran",
            "Every man has his secret sorrows which the world knows not. - Henry Wadsworth Longfellow",
            "The good thing about sadness is that it's honest. - Unknown"
        ],
        music: [
            "https://www.youtube.com/watch?v=YQHsXMglC9A", // Hello - Adele
            "https://www.youtube.com/watch?v=3JZ_D3ELwOQ", // Someone Like You - Adele
            "https://open.spotify.com/track/0VjIjW4W4H0g4T8r0dNx9M", // Hurt - Johnny Cash
            "https://open.spotify.com/track/1D1X4ooITHsCfj3VayzyaJ" // Mad World - Gary Jules
        ]
    },
    calm: {
        emojis: ['😌', '🧘', '🌊', '🌸', '🍃', '☁️', '🌙', '🕊️'],
        quotes: [
            "Peace comes from within. Do not seek it without. - Buddha",
            "The present moment is the only time over which we have dominion. - Thích Nhất Hạnh",
            "Calm mind brings inner strength and self-confidence. - Dalai Lama",
            "In the midst of movement and chaos, keep stillness inside of you. - Deepak Chopra",
            "The quieter you become, the more you are able to hear. - Rumi",
            "Peace is not the absence of conflict, but the ability to cope with it. - Unknown"
        ],
        music: [
            "https://www.youtube.com/watch?v=7maJOI3QMu0", // Weightless - Marconi Union
            "https://open.spotify.com/track/0VjIjW4W4H0g4T8r0dNx9M", // Clair de Lune - Debussy
            "https://open.spotify.com/playlist/37i9dQZF1DX3Ogo9pFvBkY", // Peaceful Piano
            "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6" // Chill Hits
        ]
    },
    energetic: {
        emojis: ['⚡', '🔥', '💪', '🚀', '⭐', '🌟', '💥', '🎯'],
        quotes: [
            "Energy and persistence conquer all things. - Benjamin Franklin",
            "The way to get started is to quit talking and begin doing. - Walt Disney",
            "Success is the sum of small efforts repeated day in and day out. - Robert Collier",
            "You are never too old to set another goal or to dream a new dream. - C.S. Lewis",
            "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
            "Don't watch the clock; do what it does. Keep going. - Sam Levenson"
        ],
        music: [
            "https://www.youtube.com/watch?v=fJ9rUzIMcZQ", // Don't Stop Me Now - Queen
            "https://www.youtube.com/watch?v=HgzGwKwLmgM", // Eye of the Tiger - Survivor
            "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT", // Stronger - Kanye West
            "https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd" // RapCaviar
        ]
    },
    excited: {
        emojis: ['🤩', '🎉', '🎊', '✨', '🎈', '🎁', '🌈', '🦄'],
        quotes: [
            "Excitement is the more practical synonym for happiness. - Tom Bissell",
            "The most exciting thing in life is to live it. - Unknown",
            "Excitement is the electricity of life. - Gordon Parks",
            "Life is either a daring adventure or nothing at all. - Helen Keller",
            "The biggest adventure you can take is to live the life of your dreams. - Oprah Winfrey",
            "Excitement is the more practical synonym for happiness. - Tom Bissell"
        ],
        music: [
            "https://www.youtube.com/watch?v=9bZkp7q19f0", // PSY - GANGNAM STYLE
            "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Never Gonna Give You Up
            "https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh", // Happy - Pharrell Williams
            "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M" // Today's Top Hits
        ]
    },
    peaceful: {
        emojis: ['🕊️', '🌅', '🌊', '🌸', '🍃', '☀️', '🌿', '🦋'],
        quotes: [
            "Peace is not absence of conflict, it is the ability to handle conflict by peaceful means. - Ronald Reagan",
            "If you want to make peace with your enemy, you have to work with your enemy. Then he becomes your partner. - Nelson Mandela",
            "Peace cannot be kept by force; it can only be achieved by understanding. - Albert Einstein",
            "The best way to find yourself is to lose yourself in the service of others. - Mahatma Gandhi",
            "Peace begins with a smile. - Mother Teresa",
            "In the end, we will remember not the words of our enemies, but the silence of our friends. - Martin Luther King Jr."
        ],
        music: [
            "https://www.youtube.com/watch?v=7maJOI3QMu0", // Weightless - Marconi Union
            "https://open.spotify.com/playlist/37i9dQZF1DX3Ogo9pFvBkY", // Peaceful Piano
            "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6", // Chill Hits
            "https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd" // Nature Sounds
        ]
    },
    anxious: {
        emojis: ['😰', '😟', '😬', '🤯', '😵', '💭', '🌀', '⚡'],
        quotes: [
            "Anxiety is the dizziness of freedom. - Søren Kierkegaard",
            "You have been assigned this mountain to show others it can be moved. - Mel Robbins",
            "Worry never robs tomorrow of its sorrow, it only saps today of its joy. - Leo Buscaglia",
            "The present moment is the only time over which we have dominion. - Thích Nhất Hạnh",
            "You are braver than you believe, stronger than you seem, and smarter than you think. - A.A. Milne",
            "This too shall pass. - Persian adage"
        ],
        music: [
            "https://www.youtube.com/watch?v=7maJOI3QMu0", // Weightless - Marconi Union
            "https://open.spotify.com/playlist/37i9dQZF1DX3Ogo9pFvBkY", // Peaceful Piano
            "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6", // Chill Hits
            "https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd" // Meditation Music
        ]
    },
    grateful: {
        emojis: ['🙏', '💝', '🌻', '☀️', '🌈', '🦋', '🌸', '💖'],
        quotes: [
            "Gratitude turns what we have into enough. - Anonymous",
            "Be thankful for what you have; you'll end up having more. - Oprah Winfrey",
            "Gratitude is not only the greatest of virtues but the parent of all others. - Cicero",
            "The unthankful heart discovers no mercies; but the thankful heart will find, in every hour, some heavenly blessings to be grateful for. - Henry Ward Beecher",
            "Gratitude is the fairest blossom which springs from the soul. - Henry Ward Beecher",
            "When we give cheerfully and accept gratefully, everyone is blessed. - Maya Angelou"
        ],
        music: [
            "https://www.youtube.com/watch?v=4iV5W9uYEdYUVa79Axb7Rh", // Happy - Pharrell Williams
            "https://open.spotify.com/playlist/37i9dQZF1DX3Ogo9pFvBkY", // Peaceful Piano
            "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6", // Chill Hits
            "https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd" // Uplifting Songs
        ]
    }
};

// Default mood data for unknown moods
const defaultMood = {
    emojis: ['😊', '🤔', '😌', '🌟', '💫', '✨', '🎭', '🎨'],
    quotes: [
        "Every mood is a message from your soul. - Unknown",
        "Feelings are just visitors, let them come and go. - Mooji",
        "Your mood doesn't have to match the weather. - Unknown",
        "The only way out is through. - Robert Frost",
        "This too shall pass. - Persian adage",
        "You are exactly where you need to be. - Unknown"
    ],
    music: [
        "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Never Gonna Give You Up
        "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M", // Today's Top Hits
        "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6", // Chill Hits
        "https://open.spotify.com/playlist/37i9dQZF1DX3Ogo9pFvBkY" // Peaceful Piano
    ]
};

// DOM elements
const moodInput = document.getElementById('moodInput');
const saveMoodBtn = document.getElementById('saveMoodBtn');
const moodDisplay = document.getElementById('moodDisplay');
const currentMood = document.getElementById('currentMood');
const moodEmoji = document.getElementById('moodEmoji');
const moodQuote = document.getElementById('moodQuote');
const musicLink = document.getElementById('musicLink');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadHistory();
    setupEventListeners();
});

// Set up event listeners
function setupEventListeners() {
    saveMoodBtn.addEventListener('click', saveMood);
    moodInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            saveMood();
        }
    });
    clearHistoryBtn.addEventListener('click', clearHistory);
}

// Save mood function
function saveMood() {
    const mood = moodInput.value.trim().toLowerCase();
    
    if (!mood) {
        alert('Please enter your mood!');
        return;
    }
    
    // Get mood data
    const moodInfo = getMoodData(mood);
    
    // Update display
    updateMoodDisplay(mood, moodInfo);
    
    // Save to localStorage
    saveToHistory(mood, moodInfo);
    
    // Clear input
    moodInput.value = '';
    
    // Show success animation
    saveMoodBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        saveMoodBtn.style.transform = 'scale(1)';
    }, 150);
}

// Get mood data based on input
function getMoodData(mood) {
    // Check for exact matches first
    if (moodData[mood]) {
        return moodData[mood];
    }
    
    // Check for partial matches
    for (const [key, data] of Object.entries(moodData)) {
        if (mood.includes(key) || key.includes(mood)) {
            return data;
        }
    }
    
    // Check for mood synonyms
    const moodSynonyms = {
        'joyful': 'happy',
        'cheerful': 'happy',
        'glad': 'happy',
        'merry': 'happy',
        'depressed': 'sad',
        'down': 'sad',
        'blue': 'sad',
        'melancholy': 'sad',
        'relaxed': 'calm',
        'serene': 'calm',
        'tranquil': 'calm',
        'energized': 'energetic',
        'pumped': 'energetic',
        'thrilled': 'excited',
        'ecstatic': 'excited',
        'elated': 'excited',
        'worried': 'anxious',
        'nervous': 'anxious',
        'stressed': 'anxious',
        'thankful': 'grateful',
        'appreciative': 'grateful'
    };
    
    if (moodSynonyms[mood]) {
        return moodData[moodSynonyms[mood]];
    }
    
    // Return default mood data
    return defaultMood;
}

// Update mood display
function updateMoodDisplay(mood, moodInfo) {
    // Update background
    updateBackground(mood);
    
    // Update mood text
    currentMood.textContent = mood;
    
    // Update emoji
    const randomEmoji = moodInfo.emojis[Math.floor(Math.random() * moodInfo.emojis.length)];
    moodEmoji.textContent = randomEmoji;
    
    // Update quote
    const randomQuote = moodInfo.quotes[Math.floor(Math.random() * moodInfo.quotes.length)];
    moodQuote.textContent = randomQuote;
    
    // Update music link
    const randomMusic = moodInfo.music[Math.floor(Math.random() * moodInfo.music.length)];
    musicLink.href = randomMusic;
    
    // Show the display
    moodDisplay.style.display = 'block';
    
    // Scroll to display
    moodDisplay.scrollIntoView({ behavior: 'smooth' });
}

// Update background based on mood
function updateBackground(mood) {
    // Remove existing mood classes
    document.body.className = '';
    
    // Add new mood class
    if (moodData[mood]) {
        document.body.classList.add(mood);
    } else {
        // Try to find a matching mood
        for (const key of Object.keys(moodData)) {
            if (mood.includes(key) || key.includes(mood)) {
                document.body.classList.add(key);
                return;
            }
        }
        // Default to calm if no match found
        document.body.classList.add('calm');
    }
}

// Save mood to history
function saveToHistory(mood, moodInfo) {
    const moodEntry = {
        mood: mood,
        emoji: moodInfo.emojis[Math.floor(Math.random() * moodInfo.emojis.length)],
        quote: moodInfo.quotes[Math.floor(Math.random() * moodInfo.quotes.length)],
        date: new Date().toLocaleDateString(),
        timestamp: new Date().toISOString()
    };
    
    // Get existing history
    let history = JSON.parse(localStorage.getItem('moodHistory') || '[]');
    
    // Add new entry
    history.unshift(moodEntry);
    
    // Keep only last 50 entries
    if (history.length > 50) {
        history = history.slice(0, 50);
    }
    
    // Save to localStorage
    localStorage.setItem('moodHistory', JSON.stringify(history));
    
    // Update display
    loadHistory();
}

// Load and display history
function loadHistory() {
    const history = JSON.parse(localStorage.getItem('moodHistory') || '[]');
    
    if (history.length === 0) {
        historyList.innerHTML = '<p class="no-history">No moods recorded yet. Start by entering your first mood above!</p>';
        return;
    }
    
    historyList.innerHTML = history.map(entry => `
        <div class="history-item">
            <div class="history-mood">${entry.emoji} ${entry.mood}</div>
            <div class="history-date">${entry.date}</div>
            <div class="history-quote">"${entry.quote}"</div>
        </div>
    `).join('');
}

// Clear history
function clearHistory() {
    if (confirm('Are you sure you want to clear all your mood history? This action cannot be undone.')) {
        localStorage.removeItem('moodHistory');
        loadHistory();
        
        // Show confirmation
        clearHistoryBtn.textContent = 'Cleared!';
        clearHistoryBtn.style.background = 'rgba(255, 255, 255, 0.3)';
        setTimeout(() => {
            clearHistoryBtn.textContent = 'Clear History';
            clearHistoryBtn.style.background = 'rgba(255, 255, 255, 0.2)';
        }, 2000);
    }
}

// Add some fun interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add floating animation to emojis
    const style = document.createElement('style');
    style.textContent = `
        .mood-emoji:hover {
            animation: float 1s ease-in-out infinite;
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        .history-item:hover .history-mood {
            transform: scale(1.05);
            transition: transform 0.2s ease;
        }
    `;
    document.head.appendChild(style);
    
    // Add click effect to save button
    saveMoodBtn.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.95)';
    });
    
    saveMoodBtn.addEventListener('mouseup', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Add focus effect to input
    moodInput.addEventListener('focus', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    moodInput.addEventListener('blur', function() {
        this.style.transform = 'translateY(0)';
    });
});
