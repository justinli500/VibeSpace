// Demo data for the streaming platform
const demoData = {
    recentlyPlayed: [
        { icon: '🎸', title: 'Rock Classics', subtitle: '50 songs' },
        { icon: '🎹', title: 'Chill Vibes', subtitle: '32 songs' },
        { icon: '🎤', title: 'Hip Hop Essentials', subtitle: '45 songs' },
        { icon: '🎧', title: 'Electronic Dreams', subtitle: '28 songs' },
        { icon: '🎵', title: 'Jazz Night', subtitle: '36 songs' }
    ],
    yourLibrary: [
        { icon: '⭐', title: 'Favorites', subtitle: '64 songs' },
        { icon: '📀', title: 'My Playlist #1', subtitle: '18 songs' },
        { icon: '🔥', title: 'Workout Mix', subtitle: '25 songs' },
        { icon: '🌙', title: 'Late Night', subtitle: '31 songs' },
        { icon: '☀️', title: 'Morning Boost', subtitle: '22 songs' }
    ],
    trendingNow: [
        { icon: '🚀', title: 'Viral Hits', subtitle: 'Updated daily' },
        { icon: '💎', title: 'Top 50 Global', subtitle: 'Most played' },
        { icon: '🌟', title: 'Rising Stars', subtitle: 'New artists' },
        { icon: '🔊', title: 'Bass Heavy', subtitle: '40 songs' },
        { icon: '🎼', title: 'Classical Hits', subtitle: '55 songs' }
    ],
    madeForYou: [
        { icon: '🎯', title: 'Discover Weekly', subtitle: 'Made for you' },
        { icon: '🌈', title: 'Your Mix', subtitle: 'Based on your taste' },
        { icon: '⚡', title: 'Daily Mix 1', subtitle: '50 songs' },
        { icon: '🎨', title: 'Daily Mix 2', subtitle: '50 songs' },
        { icon: '💫', title: 'Release Radar', subtitle: 'New releases' }
    ],
    topArtists: [
        { icon: '👤', title: 'Artist Name 1', subtitle: '1.2M listeners' },
        { icon: '👤', title: 'Artist Name 2', subtitle: '980K listeners' },
        { icon: '👤', title: 'Artist Name 3', subtitle: '756K listeners' },
        { icon: '👤', title: 'Artist Name 4', subtitle: '654K listeners' },
        { icon: '👤', title: 'Artist Name 5', subtitle: '543K listeners' }
    ]
};

// Color variations for playlist cards - Ocean theme
const gradients = [
    'linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%)',
    'linear-gradient(135deg, #0891b2 0%, #22d3ee 100%)',
    'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    'linear-gradient(135deg, #0ea5e9 0%, #14b8a6 100%)',
    'linear-gradient(135deg, #22d3ee 0%, #a78bfa 100%)',
    'linear-gradient(135deg, #06b6d4 0%, #2dd4bf 100%)',
    'linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)',
    'linear-gradient(135deg, #14b8a6 0%, #60a5fa 100%)'
];

// Create a playlist card
function createPlaylistCard(data, index) {
    const card = document.createElement('div');
    card.className = 'playlist-card';

    const gradient = gradients[index % gradients.length];

    card.innerHTML = `
        <div class="playlist-cover" style="background: ${gradient}">
            <span>${data.icon}</span>
        </div>
        <div class="playlist-info">
            <h3>${data.title}</h3>
            <p>${data.subtitle}</p>
        </div>
    `;

    card.addEventListener('click', () => {
        alert(`Opening "${data.title}"... (Demo)`);
    });

    return card;
}

// Populate sections
function populateSections() {
    // Recently Played
    const recentlyPlayedContainer = document.getElementById('recentlyPlayed');
    demoData.recentlyPlayed.forEach((item, index) => {
        recentlyPlayedContainer.appendChild(createPlaylistCard(item, index));
    });

    // Your Library
    const yourLibraryContainer = document.getElementById('yourLibrary');
    demoData.yourLibrary.forEach((item, index) => {
        yourLibraryContainer.appendChild(createPlaylistCard(item, index + 5));
    });

    // Trending Now
    const trendingContainer = document.getElementById('trendingNow');
    demoData.trendingNow.forEach((item, index) => {
        trendingContainer.appendChild(createPlaylistCard(item, index + 10));
    });

    // Made For You
    const madeForYouContainer = document.getElementById('madeForYou');
    demoData.madeForYou.forEach((item, index) => {
        madeForYouContainer.appendChild(createPlaylistCard(item, index + 15));
    });

    // Top Artists
    const topArtistsContainer = document.getElementById('topArtists');
    demoData.topArtists.forEach((item, index) => {
        topArtistsContainer.appendChild(createPlaylistCard(item, index + 20));
    });
}

// Category pill interactions
function setupCategoryPills() {
    const pills = document.querySelectorAll('.pill');
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active from all
            pills.forEach(p => p.classList.remove('active'));
            // Add active to clicked
            pill.classList.add('active');
        });
    });
}

// Initialize when page loads
window.addEventListener('load', () => {
    populateSections();
    setupCategoryPills();
});
