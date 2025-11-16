// Spotify Clone - Main JavaScript
class SpotifyClone {
    constructor() {
        this.currentTrack = null;
        this.isPlaying = false;
        this.currentTime = 0;
        this.duration = 0;
        this.volume = 0.7;
        this.shuffle = false;
        this.repeat = false;
        this.queue = [];
        this.currentQueueIndex = 0;
        this.playlists = {
            liked: { name: 'Liked Songs', tracks: [], icon: 'fas fa-heart' },
            chill: { name: 'Chill Vibes', tracks: [], icon: 'fas fa-leaf' },
            workout: { name: 'Workout Mix', tracks: [], icon: 'fas fa-dumbbell' },
            focus: { name: 'Focus Flow', tracks: [], icon: 'fas fa-brain' },
            bollywood: { name: 'Bollywood Hits', tracks: [], icon: 'fas fa-music' }
        };
        this.userPlaylists = [];
        this.likedTracks = [];
        
        // Sample music data
        this.musicData = {
            tracks: [
                {
                    id: 1,
                    name: "Blinding Lights",
                    artist: "The Weeknd",
                    album: "After Hours",
                    duration: 200,
                    image: "https://picsum.photos/seed/blinding/300/300",
                    genre: "pop"
                },
                {
                    id: 2,
                    name: "Watermelon Sugar",
                    artist: "Harry Styles",
                    album: "Fine Line",
                    duration: 174,
                    image: "https://picsum.photos/seed/watermelon/300/300",
                    genre: "pop"
                },
                {
                    id: 3,
                    name: "Levitating",
                    artist: "Dua Lipa",
                    album: "Future Nostalgia",
                    duration: 203,
                    image: "https://picsum.photos/seed/levitating/300/300",
                    genre: "pop"
                },
                {
                    id: 4,
                    name: "Good 4 U",
                    artist: "Olivia Rodrigo",
                    album: "SOUR",
                    duration: 178,
                    image: "https://picsum.photos/seed/good4u/300/300",
                    genre: "pop"
                },
                {
                    id: 5,
                    name: "Stay",
                    artist: "The Kid LAROI & Justin Bieber",
                    album: "F*CK LOVE 3",
                    duration: 141,
                    image: "https://picsum.photos/seed/stay/300/300",
                    genre: "pop"
                },
                {
                    id: 6,
                    name: "Heat Waves",
                    artist: "Glass Animals",
                    album: "Dreamland",
                    duration: 238,
                    image: "https://picsum.photos/seed/heatwaves/300/300",
                    genre: "indie"
                },
                {
                    id: 7,
                    name: "Shivers",
                    artist: "Ed Sheeran",
                    album: "=",
                    duration: 234,
                    image: "https://picsum.photos/seed/shivers/300/300",
                    genre: "pop"
                },
                {
                    id: 8,
                    name: "Industry Baby",
                    artist: "Lil Nas X & Jack Harlow",
                    album: "MONTERO",
                    duration: 212,
                    image: "https://picsum.photos/seed/industry/300/300",
                    genre: "hip-hop"
                },
                {
                    id: 9,
                    name: "Bad Habits",
                    artist: "Ed Sheeran",
                    album: "=",
                    duration: 231,
                    image: "https://picsum.photos/seed/badhabits/300/300",
                    genre: "pop"
                },
                {
                    id: 10,
                    name: "Montero",
                    artist: "Lil Nas X",
                    album: "MONTERO",
                    duration: 137,
                    image: "https://picsum.photos/seed/montero/300/300",
                    genre: "hip-hop"
                },
                // Indian Songs
                {
                    id: 11,
                    name: "Tum Hi Ho",
                    artist: "Arijit Singh",
                    album: "Aashiqui 2",
                    duration: 258,
                    image: "https://picsum.photos/seed/tumhiho/300/300",
                    genre: "bollywood"
                },
                {
                    id: 12,
                    name: "Gerua",
                    artist: "Arijit Singh & Antara Mitra",
                    album: "Dilwale",
                    duration: 285,
                    image: "https://picsum.photos/seed/gerua/300/300",
                    genre: "bollywood"
                },
                {
                    id: 13,
                    name: "Chaiyya Chaiyya",
                    artist: "A.R. Rahman & Sukhwinder Singh",
                    album: "Dil Se",
                    duration: 246,
                    image: "https://picsum.photos/seed/chaiyya/300/300",
                    genre: "bollywood"
                },
                {
                    id: 14,
                    name: "Jai Ho",
                    artist: "A.R. Rahman",
                    album: "Slumdog Millionaire",
                    duration: 201,
                    image: "https://picsum.photos/seed/jaiho/300/300",
                    genre: "bollywood"
                },
                {
                    id: 15,
                    name: "Kala Chashma",
                    artist: "Amar Arshi & Badshah",
                    album: "Baar Baar Dekho",
                    duration: 194,
                    image: "https://picsum.photos/seed/kalachashma/300/300",
                    genre: "bollywood"
                },
                {
                    id: 16,
                    name: "Nashe Si Chadh Gayi",
                    artist: "Arijit Singh",
                    album: "Befikre",
                    duration: 238,
                    image: "https://picsum.photos/seed/nashe/300/300",
                    genre: "bollywood"
                },
                {
                    id: 17,
                    name: "Dil Diyan Gallan",
                    artist: "Atif Aslam",
                    album: "Tiger Zinda Hai",
                    duration: 254,
                    image: "https://picsum.photos/seed/dildiyan/300/300",
                    genre: "bollywood"
                },
                {
                    id: 18,
                    name: "Raabta",
                    artist: "Arijit Singh",
                    album: "Agent Vinod",
                    duration: 224,
                    image: "https://picsum.photos/seed/raabta/300/300",
                    genre: "bollywood"
                },
                {
                    id: 19,
                    name: "Mast Magan",
                    artist: "Arijit Singh & Chinmayi",
                    album: "2 States",
                    duration: 278,
                    image: "https://picsum.photos/seed/mastmagan/300/300",
                    genre: "bollywood"
                },
                {
                    id: 20,
                    name: "Sooraj Dooba Hai",
                    artist: "Arijit Singh & Aditi Singh Sharma",
                    album: "Roy",
                    duration: 196,
                    image: "https://picsum.photos/seed/sooraj/300/300",
                    genre: "bollywood"
                }
            ],
            albums: [
                {
                    id: 1,
                    name: "After Hours",
                    artist: "The Weeknd",
                    image: "https://picsum.photos/seed/afterhours/300/300",
                    year: 2020,
                    tracks: [1, 6, 9]
                },
                {
                    id: 2,
                    name: "Future Nostalgia",
                    artist: "Dua Lipa",
                    image: "https://picsum.photos/seed/future/300/300",
                    year: 2020,
                    tracks: [3, 7, 10]
                },
                {
                    id: 3,
                    name: "SOUR",
                    artist: "Olivia Rodrigo",
                    image: "https://picsum.photos/seed/sour/300/300",
                    year: 2021,
                    tracks: [4, 8]
                },
                // Indian Albums
                {
                    id: 4,
                    name: "Aashiqui 2",
                    artist: "Various Artists",
                    image: "https://picsum.photos/seed/aashiqui2/300/300",
                    year: 2013,
                    tracks: [11, 19]
                },
                {
                    id: 5,
                    name: "Dilwale",
                    artist: "Various Artists",
                    image: "https://picsum.photos/seed/dilwale/300/300",
                    year: 2015,
                    tracks: [12]
                },
                {
                    id: 6,
                    name: "Rockstar",
                    artist: "A.R. Rahman",
                    image: "https://picsum.photos/seed/rockstar/300/300",
                    year: 2011,
                    tracks: [13, 14]
                }
            ],
            artists: [
                {
                    id: 1,
                    name: "The Weeknd",
                    image: "https://picsum.photos/seed/weeknd/300/300",
                    followers: "92M"
                },
                {
                    id: 2,
                    name: "Dua Lipa",
                    image: "https://picsum.photos/seed/dualipa/300/300",
                    followers: "65M"
                },
                {
                    id: 3,
                    name: "Harry Styles",
                    image: "https://picsum.photos/seed/harry/300/300",
                    followers: "78M"
                },
                // Indian Artists
                {
                    id: 4,
                    name: "Arijit Singh",
                    image: "https://picsum.photos/seed/arijit/300/300",
                    followers: "45M"
                },
                {
                    id: 5,
                    name: "A.R. Rahman",
                    image: "https://picsum.photos/seed/rahman/300/300",
                    followers: "38M"
                },
                {
                    id: 6,
                    name: "Atif Aslam",
                    image: "https://picsum.photos/seed/atif/300/300",
                    followers: "32M"
                }
            ]
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadSampleData();
        this.renderHomePage();
        this.setupAudio();
        this.updateVolumeDisplay();
        this.setupSmoothScrolling();
    }
    
    setupAudio() {
        // Create audio element for simulation
        this.audio = new Audio();
        this.audio.volume = this.volume;
        
        // Simulate audio events
        this.audio.addEventListener('timeupdate', () => {
            if (this.isPlaying) {
                this.currentTime = this.audio.currentTime;
                this.updateProgress();
            }
        });
        
        this.audio.addEventListener('loadedmetadata', () => {
            this.duration = this.audio.duration;
            this.updateTimeDisplay();
        });
        
        this.audio.addEventListener('ended', () => {
            this.handleTrackEnd();
        });
    }
    
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.currentTarget.dataset.page;
                this.switchPage(page);
            });
        });
        
        // Player controls
        document.getElementById('playPauseBtn').addEventListener('click', () => {
            this.togglePlayPause();
        });
        
        document.getElementById('prevBtn').addEventListener('click', () => {
            this.playPrevious();
        });
        
        document.getElementById('nextBtn').addEventListener('click', () => {
            this.playNext();
        });
        
        document.getElementById('shuffleBtn').addEventListener('click', () => {
            this.toggleShuffle();
        });
        
        document.getElementById('repeatBtn').addEventListener('click', () => {
            this.toggleRepeat();
        });
        
        // Progress bar
        document.getElementById('progressSlider').addEventListener('input', (e) => {
            this.seekTo(e.target.value);
        });
        
        // Volume
        document.getElementById('volumeSlider').addEventListener('input', (e) => {
            this.setVolume(e.target.value / 100);
        });
        
        // Like button
        document.getElementById('likeBtn').addEventListener('click', () => {
            this.toggleLike();
        });
        
        // Queue
        document.getElementById('queueBtn').addEventListener('click', () => {
            this.showQueue();
        });
        
        document.getElementById('closeQueueBtn').addEventListener('click', () => {
            this.hideQueue();
        });
        
        // Create playlist
        document.getElementById('createPlaylistBtn').addEventListener('click', () => {
            this.showCreatePlaylistModal();
        });
        
        document.getElementById('closePlaylistModalBtn').addEventListener('click', () => {
            this.hideCreatePlaylistModal();
        });
        
        document.getElementById('cancelPlaylistBtn').addEventListener('click', () => {
            this.hideCreatePlaylistModal();
        });
        
        document.getElementById('createPlaylistConfirmBtn').addEventListener('click', () => {
            this.createPlaylist();
        });
        
        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });
        
        // Quick access items
        document.querySelectorAll('.quick-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const playlist = e.currentTarget.dataset.playlist;
                this.playPlaylist(playlist);
            });
        });
        
        // Modal close on outside click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });
        
        // Library filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.target.dataset.filter;
                this.filterLibrary(filter);
            });
        });
    }
    
    loadSampleData() {
        // Add sample tracks to playlists
        this.playlists.liked.tracks = [1, 2, 3, 4, 5];
        this.playlists.chill.tracks = [2, 6, 7];
        this.playlists.workout.tracks = [3, 8, 10];
        this.playlists.focus.tracks = [1, 4, 9];
        this.playlists.bollywood.tracks = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
        
        // Set initial queue
        this.queue = [...this.playlists.liked.tracks];
        this.currentQueueIndex = 0;
    }
    
    switchPage(pageName) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-page="${pageName}"]`).parentElement.classList.add('active');
        
        // Update content
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(`${pageName}Page`).classList.add('active');
        
        // Render page-specific content
        switch (pageName) {
            case 'home':
                this.renderHomePage();
                break;
            case 'search':
                this.renderSearchPage();
                break;
            case 'library':
                this.renderLibraryPage();
                break;
        }
    }
    
    renderHomePage() {
        this.renderRecentlyPlayed();
        this.renderMadeForYou();
        this.renderBollywoodHits();
        this.renderIndianArtists();
    }
    
    renderRecentlyPlayed() {
        const container = document.getElementById('recentlyPlayed');
        const recentTracks = this.musicData.tracks.slice(0, 6);
        
        container.innerHTML = recentTracks.map(track => `
            <div class="card" onclick="spotify.playTrack(${track.id})">
                <img src="${track.image}" alt="${track.name}" class="card-image">
                <div class="card-title">${track.name}</div>
                <div class="card-artist">${track.artist}</div>
            </div>
        `).join('');
    }
    
    renderMadeForYou() {
        const container = document.getElementById('madeForYou');
        const albums = this.musicData.albums.slice(0, 6);
        
        container.innerHTML = albums.map(album => `
            <div class="card" onclick="spotify.playAlbum(${album.id})">
                <img src="${album.image}" alt="${album.name}" class="card-image">
                <div class="card-title">${album.name}</div>
                <div class="card-artist">${album.artist}</div>
            </div>
        `).join('');
    }
    
    renderBollywoodHits() {
        const container = document.getElementById('bollywoodHits');
        const bollywoodTracks = this.musicData.tracks.filter(track => track.genre === 'bollywood').slice(0, 6);
        
        container.innerHTML = bollywoodTracks.map(track => `
            <div class="card" onclick="spotify.playTrack(${track.id})">
                <img src="${track.image}" alt="${track.name}" class="card-image">
                <div class="card-title">${track.name}</div>
                <div class="card-artist">${track.artist}</div>
            </div>
        `).join('');
    }
    
    renderIndianArtists() {
        const container = document.getElementById('indianArtists');
        const indianArtists = this.musicData.artists.filter(artist => 
            ['Arijit Singh', 'A.R. Rahman', 'Atif Aslam'].includes(artist.name)
        );
        
        container.innerHTML = indianArtists.map(artist => `
            <div class="card" onclick="spotify.playArtist(${artist.id})">
                <img src="${artist.image}" alt="${artist.name}" class="card-image" style="border-radius: 50%;">
                <div class="card-title">${artist.name}</div>
                <div class="card-artist">${artist.followers} followers</div>
            </div>
        `).join('');
    }
    
    renderSearchPage() {
        // Search page is mostly static HTML with categories
        // Search functionality is handled by handleSearch()
    }
    
    renderLibraryPage() {
        this.filterLibrary('all');
    }
    
    filterLibrary(filter) {
        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        
        const container = document.getElementById('libraryContent');
        let content = '';
        
        switch (filter) {
            case 'all':
            case 'playlists':
                content += this.renderLibraryPlaylists();
                break;
            case 'albums':
                content += this.renderLibraryAlbums();
                break;
            case 'artists':
                content += this.renderLibraryArtists();
                break;
        }
        
        container.innerHTML = content;
    }
    
    renderLibraryPlaylists() {
        const playlists = [...Object.values(this.playlists), ...this.userPlaylists];
        return playlists.map(playlist => `
            <div class="card" onclick="spotify.playPlaylist('${playlist.name.toLowerCase().replace(/\s+/g, '')}')">
                <div style="width: 100%; aspect-ratio: 1; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
                    <i class="${playlist.icon || 'fas fa-music'}" style="font-size: 48px; color: white;"></i>
                </div>
                <div class="card-title">${playlist.name}</div>
                <div class="card-artist">${playlist.tracks.length} songs</div>
            </div>
        `).join('');
    }
    
    renderLibraryAlbums() {
        return this.musicData.albums.map(album => `
            <div class="card" onclick="spotify.playAlbum(${album.id})">
                <img src="${album.image}" alt="${album.name}" class="card-image">
                <div class="card-title">${album.name}</div>
                <div class="card-artist">${album.artist}</div>
            </div>
        `).join('');
    }
    
    renderLibraryArtists() {
        return this.musicData.artists.map(artist => `
            <div class="card" onclick="spotify.playArtist(${artist.id})">
                <img src="${artist.image}" alt="${artist.name}" class="card-image" style="border-radius: 50%;">
                <div class="card-title">${artist.name}</div>
                <div class="card-artist">${artist.followers} followers</div>
            </div>
        `).join('');
    }
    
    handleSearch(query) {
        const resultsContainer = document.getElementById('searchResults');
        
        if (!query.trim()) {
            resultsContainer.innerHTML = '';
            return;
        }
        
        const results = this.musicData.tracks.filter(track => 
            track.name.toLowerCase().includes(query.toLowerCase()) ||
            track.artist.toLowerCase().includes(query.toLowerCase())
        );
        
        if (results.length === 0) {
            resultsContainer.innerHTML = '<p style="text-align: center; color: #b3b3b3; padding: 48px;">No results found</p>';
            return;
        }
        
        resultsContainer.innerHTML = `
            <h2 style="margin: 24px 0;">Search Results</h2>
            <div class="cards-container">
                ${results.map(track => `
                    <div class="card" onclick="spotify.playTrack(${track.id})">
                        <img src="${track.image}" alt="${track.name}" class="card-image">
                        <div class="card-title">${track.name}</div>
                        <div class="card-artist">${track.artist}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    playTrack(trackId) {
        const track = this.musicData.tracks.find(t => t.id === trackId);
        if (!track) return;
        
        this.currentTrack = track;
        this.currentTime = 0;
        this.duration = track.duration;
        
        // Update UI
        this.updateNowPlaying();
        this.updateTimeDisplay();
        this.updateProgress();
        
        // Start playing
        this.play();
        
        // Add to recently played
        this.addToRecentlyPlayed(trackId);
    }
    
    playAlbum(albumId) {
        const album = this.musicData.albums.find(a => a.id === albumId);
        if (!album) return;
        
        this.queue = [...album.tracks];
        this.currentQueueIndex = 0;
        this.playTrack(this.queue[0]);
    }
    
    playArtist(artistId) {
        const artist = this.musicData.artists.find(a => a.id === artistId);
        if (!artist) return;
        
        const artistTracks = this.musicData.tracks.filter(track => 
            track.artist.includes(artist.name)
        ).map(track => track.id);
        
        this.queue = artistTracks;
        this.currentQueueIndex = 0;
        this.playTrack(this.queue[0]);
    }
    
    playPlaylist(playlistKey) {
        const playlist = this.playlists[playlistKey] || 
                        this.userPlaylists.find(p => p.name.toLowerCase().replace(/\s+/g, '') === playlistKey);
        
        if (!playlist || !playlist.tracks.length) return;
        
        this.queue = [...playlist.tracks];
        this.currentQueueIndex = 0;
        this.playTrack(this.queue[0]);
    }
    
    play() {
        this.isPlaying = true;
        this.updatePlayPauseButton();
        
        // Simulate audio playback
        if (this.currentTrack) {
            this.audio.src = this.getTrackUrl(this.currentTrack.id);
            this.audio.currentTime = this.currentTime;
            this.audio.play().catch(() => {
                // Handle autoplay restrictions
                this.isPlaying = false;
                this.updatePlayPauseButton();
            });
        }
        
        // Start progress simulation
        this.startProgressSimulation();
    }
    
    pause() {
        this.isPlaying = false;
        this.updatePlayPauseButton();
        this.audio.pause();
    }
    
    togglePlayPause() {
        if (this.isPlaying) {
            this.pause();
        } else {
            if (this.currentTrack) {
                this.play();
            } else {
                // Play first track in queue if nothing is playing
                if (this.queue.length > 0) {
                    this.playTrack(this.queue[0]);
                }
            }
        }
    }
    
    playNext() {
        if (this.queue.length === 0) return;
        
        if (this.shuffle) {
            const randomIndex = Math.floor(Math.random() * this.queue.length);
            this.currentQueueIndex = randomIndex;
        } else {
            this.currentQueueIndex = (this.currentQueueIndex + 1) % this.queue.length;
        }
        
        this.playTrack(this.queue[this.currentQueueIndex]);
    }
    
    playPrevious() {
        if (this.queue.length === 0) return;
        
        if (this.currentTime > 3) {
            // Restart current track if more than 3 seconds played
            this.currentTime = 0;
            this.updateProgress();
            this.audio.currentTime = 0;
        } else {
            // Play previous track
            this.currentQueueIndex = this.currentQueueIndex === 0 ? 
                this.queue.length - 1 : this.currentQueueIndex - 1;
            this.playTrack(this.queue[this.currentQueueIndex]);
        }
    }
    
    toggleShuffle() {
        this.shuffle = !this.shuffle;
        this.updateShuffleButton();
    }
    
    toggleRepeat() {
        this.repeat = !this.repeat;
        this.updateRepeatButton();
    }
    
    seekTo(percentage) {
        if (!this.currentTrack) return;
        
        this.currentTime = (percentage / 100) * this.duration;
        this.audio.currentTime = this.currentTime;
        this.updateProgress();
    }
    
    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        this.audio.volume = this.volume;
        this.updateVolumeDisplay();
    }
    
    toggleLike() {
        if (!this.currentTrack) return;
        
        const trackId = this.currentTrack.id;
        const likeBtn = document.getElementById('likeBtn');
        const isLiked = this.likedTracks.includes(trackId);
        
        if (isLiked) {
            this.likedTracks = this.likedTracks.filter(id => id !== trackId);
            this.playlists.liked.tracks = this.playlists.liked.tracks.filter(id => id !== trackId);
            likeBtn.innerHTML = '<i class="far fa-heart"></i>';
            likeBtn.classList.remove('liked');
        } else {
            this.likedTracks.push(trackId);
            this.playlists.liked.tracks.push(trackId);
            likeBtn.innerHTML = '<i class="fas fa-heart"></i>';
            likeBtn.classList.add('liked');
        }
    }
    
    showQueue() {
        this.renderQueue();
        document.getElementById('queueModal').classList.add('active');
    }
    
    hideQueue() {
        document.getElementById('queueModal').classList.remove('active');
    }
    
    renderQueue() {
        const queueList = document.getElementById('queueList');
        
        if (this.queue.length === 0) {
            queueList.innerHTML = '<p style="text-align: center; color: #b3b3b3; padding: 48px;">Queue is empty</p>';
            return;
        }
        
        queueList.innerHTML = this.queue.map((trackId, index) => {
            const track = this.musicData.tracks.find(t => t.id === trackId);
            const isCurrent = index === this.currentQueueIndex;
            
            return `
                <div class="queue-item ${isCurrent ? 'current' : ''}" onclick="spotify.playQueueItem(${index})">
                    <img src="${track.image}" alt="${track.name}">
                    <div class="queue-item-info">
                        <div class="queue-item-name">${track.name}</div>
                        <div class="queue-item-artist">${track.artist}</div>
                    </div>
                    ${isCurrent ? '<i class="fas fa-volume-up" style="color: #1db954;"></i>' : ''}
                </div>
            `;
        }).join('');
    }
    
    playQueueItem(index) {
        this.currentQueueIndex = index;
        this.playTrack(this.queue[index]);
        this.hideQueue();
    }
    
    showCreatePlaylistModal() {
        document.getElementById('createPlaylistModal').classList.add('active');
        document.getElementById('playlistNameInput').value = '';
        document.getElementById('playlistDescriptionInput').value = '';
    }
    
    hideCreatePlaylistModal() {
        document.getElementById('createPlaylistModal').classList.remove('active');
    }
    
    createPlaylist() {
        const name = document.getElementById('playlistNameInput').value.trim();
        const description = document.getElementById('playlistDescriptionInput').value.trim();
        
        if (!name) {
            alert('Please enter a playlist name');
            return;
        }
        
        const newPlaylist = {
            name: name,
            description: description,
            tracks: [],
            icon: 'fas fa-music',
            created: new Date()
        };
        
        this.userPlaylists.push(newPlaylist);
        this.updatePlaylistList();
        this.hideCreatePlaylistModal();
        
        // Show success message
        this.showNotification(`Playlist "${name}" created successfully!`);
    }
    
    updatePlaylistList() {
        const playlistList = document.getElementById('playlistList');
        const existingPlaylists = playlistList.querySelectorAll('.playlist-item:not([data-playlist="liked"])');
        existingPlaylists.forEach(item => item.remove());
        
        this.userPlaylists.forEach(playlist => {
            const playlistItem = document.createElement('div');
            playlistItem.className = 'playlist-item';
            playlistItem.dataset.playlist = playlist.name.toLowerCase().replace(/\s+/g, '');
            playlistItem.innerHTML = `
                <i class="${playlist.icon}"></i>
                <span>${playlist.name}</span>
            `;
            playlistItem.addEventListener('click', () => {
                this.playPlaylist(playlist.name.toLowerCase().replace(/\s+/g, ''));
            });
            
            playlistList.appendChild(playlistItem);
        });
    }
    
    addToRecentlyPlayed(trackId) {
        // Simple implementation - in a real app, this would be stored in localStorage/database
        console.log(`Added track ${trackId} to recently played`);
    }
    
    handleTrackEnd() {
        if (this.repeat) {
            this.currentTime = 0;
            this.play();
        } else {
            this.playNext();
        }
    }
    
    startProgressSimulation() {
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
        }
        
        this.progressInterval = setInterval(() => {
            if (this.isPlaying && this.currentTrack) {
                this.currentTime += 0.1;
                if (this.currentTime >= this.duration) {
                    this.currentTime = this.duration;
                    this.handleTrackEnd();
                }
                this.updateProgress();
                this.updateTimeDisplay();
            }
        }, 100);
    }
    
    updateNowPlaying() {
        if (!this.currentTrack) return;
        
        document.getElementById('currentTrackImage').src = this.currentTrack.image;
        document.getElementById('currentTrackName').textContent = this.currentTrack.name;
        document.getElementById('currentArtistName').textContent = this.currentTrack.artist;
        
        // Update like button state
        const likeBtn = document.getElementById('likeBtn');
        if (this.likedTracks.includes(this.currentTrack.id)) {
            likeBtn.innerHTML = '<i class="fas fa-heart"></i>';
            likeBtn.classList.add('liked');
        } else {
            likeBtn.innerHTML = '<i class="far fa-heart"></i>';
            likeBtn.classList.remove('liked');
        }
    }
    
    updatePlayPauseButton() {
        const btn = document.getElementById('playPauseBtn');
        const icon = btn.querySelector('i');
        
        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
        } else {
            icon.className = 'fas fa-play';
        }
    }
    
    updateShuffleButton() {
        const btn = document.getElementById('shuffleBtn');
        if (this.shuffle) {
            btn.style.color = '#1db954';
        } else {
            btn.style.color = '#b3b3b3';
        }
    }
    
    updateRepeatButton() {
        const btn = document.getElementById('repeatBtn');
        if (this.repeat) {
            btn.style.color = '#1db954';
        } else {
            btn.style.color = '#b3b3b3';
        }
    }
    
    updateProgress() {
        if (!this.currentTrack) return;
        
        const percentage = (this.currentTime / this.duration) * 100;
        document.getElementById('progressBar').style.width = `${percentage}%`;
        document.getElementById('progressSlider').value = percentage;
    }
    
    updateTimeDisplay() {
        if (!this.currentTrack) return;
        
        const current = this.formatTime(this.currentTime);
        const total = this.formatTime(this.duration);
        
        document.getElementById('currentTime').textContent = current;
        document.getElementById('totalTime').textContent = total;
    }
    
    updateVolumeDisplay() {
        const percentage = this.volume * 100;
        document.getElementById('volumeLevel').style.width = `${percentage}%`;
        document.getElementById('volumeSlider').value = percentage;
        
        // Update volume icon
        const volumeBtn = document.getElementById('volumeBtn');
        const icon = volumeBtn.querySelector('i');
        
        if (this.volume === 0) {
            icon.className = 'fas fa-volume-mute';
        } else if (this.volume < 0.5) {
            icon.className = 'fas fa-volume-down';
        } else {
            icon.className = 'fas fa-volume-up';
        }
    }
    
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    getTrackUrl(trackId) {
        // In a real app, this would return the actual audio URL
        // For demo purposes, we'll return a placeholder
        return `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${trackId}.mp3`;
    }
    
    showNotification(message) {
        // Simple notification implementation
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #1db954;
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            font-weight: 600;
            z-index: 3000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    setupSmoothScrolling() {
        // Add smooth scrolling behavior to all scrollable containers
        const scrollableElements = document.querySelectorAll('.content-area, .sidebar, .library-content, .section, .quick-access, .search-categories, .queue-list, .modal-body');
        
        scrollableElements.forEach(element => {
            element.style.scrollBehavior = 'smooth';
        });
        
        // Add smooth scrolling for navigation between sections
        document.querySelectorAll('.nav-item a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
        
        // Setup scroll-to-top button
        this.setupScrollToTop();
        
        // Setup infinite scroll
        this.setupInfiniteScroll();
    }
    
    setupScrollToTop() {
        const scrollToTopBtn = document.getElementById('scrollToTopBtn');
        const contentArea = document.getElementById('contentArea');
        
        contentArea.addEventListener('scroll', () => {
            if (contentArea.scrollTop > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
        
        scrollToTopBtn.addEventListener('click', () => {
            contentArea.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    setupInfiniteScroll() {
        const contentArea = document.getElementById('contentArea');
        let isLoading = false;
        let currentPage = 1;
        
        contentArea.addEventListener('scroll', () => {
            if (isLoading) return;
            
            const scrollHeight = contentArea.scrollHeight;
            const scrollTop = contentArea.scrollTop;
            const clientHeight = contentArea.clientHeight;
            
            if (scrollTop + clientHeight >= scrollHeight - 100) {
                this.loadMoreContent(currentPage);
                currentPage++;
            }
        });
    }
    
    loadMoreContent(page) {
        const loadingSpinner = document.getElementById('loadingSpinner');
        loadingSpinner.classList.add('active');
        
        // Simulate loading more content
        setTimeout(() => {
            this.generateMoreContent(page);
            loadingSpinner.classList.remove('active');
        }, 1000);
    }
    
    generateMoreContent(page) {
        const sections = document.querySelectorAll('.section .cards-container');
        
        sections.forEach(container => {
            if (container.children.length < 20) { // Limit content to prevent overload
                for (let i = 0; i < 4; i++) {
                    const card = this.createMoreCard(page, i);
                    card.classList.add('fade-in');
                    container.appendChild(card);
                }
            }
        });
    }
    
    createMoreCard(page, index) {
        const card = document.createElement('div');
        card.className = 'card';
        
        const seed = `more${page}${index}`;
        const titles = ['Discover Weekly', 'Release Radar', 'Daily Mix', 'Your Top Songs'];
        const title = titles[index % titles.length] + ` ${page}`;
        
        card.innerHTML = `
            <div class="card-image">
                <img src="https://picsum.photos/seed/${seed}/200/200" alt="${title}">
                <button class="play-btn-overlay">
                    <i class="fas fa-play"></i>
                </button>
            </div>
            <div class="card-info">
                <h3 class="card-name">${title}</h3>
                <p class="card-artist">Made for you</p>
            </div>
        `;
        
        card.addEventListener('click', () => {
            this.playPlaylist(seed);
        });
        
        return card;
    }
}

// Initialize the app
const spotify = new SpotifyClone();

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);