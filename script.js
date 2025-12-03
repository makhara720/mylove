document.addEventListener('DOMContentLoaded', function() {

    // Password check
    const passwordModal = document.getElementById('passwordModal');
    const welcomeScreen = document.getElementById('welcomeScreen');
    const mainContent = document.getElementById('mainContent');
    const passwordInput = document.getElementById('passwordInput');
    const submitPassword = document.getElementById('submitPassword');

    // Different hints for wrong passwords
    const hints = [
        "არასწორია სცადე ხელახლა... 😽",
        "ერთი პატარა და საყვარელ სიტყვას… 💕",
        "მოფერებითი... 🐾",
        "რას გეძახი ხოლმე კარგად უნდა გახსოვდეს 😘",
        "ჩვენი მოფერებითი კოდური სიტყვა 😻"
    ];

    let hintIndex = 0;

    submitPassword.addEventListener('click', function() {
        if (passwordInput.value.toLowerCase() === 'ფისუ') {
            
            // Correct password animations
            passwordModal.style.opacity = '0';
            setTimeout(() => {
                passwordModal.style.display = 'none';
                welcomeScreen.style.display = 'flex';

                setTimeout(() => {
                    welcomeScreen.style.opacity = '0';
                    setTimeout(() => {
                        welcomeScreen.style.display = 'none';
                        mainContent.style.display = 'block';
                    }, 800);
                }, 2500);
            }, 500);

        } else {
            // Wrong password — show different hint
            passwordInput.value = '';
            
            // Pick next hint
            passwordInput.placeholder = hints[hintIndex];

            // Cycle hints (when reaches last, starts from 0)
            hintIndex = (hintIndex + 1) % hints.length;

            passwordInput.style.borderColor = '#ff4d4d';
            setTimeout(() => {
                passwordInput.style.borderColor = '#ffb7c5';
            }, 1500);
        }
    });

    // Enter key to submit
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            submitPassword.click();
        }
    });

    // Tab switching
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === targetTab) {
                    content.classList.add('active');
                }
            });
        });
    });

    // Expandable love letter
    const loveLetter = document.getElementById('loveLetter');
    loveLetter.addEventListener('click', function() {
        this.classList.toggle('expanded');
    });

    // Music Player
    const audioPlayer = document.getElementById('audioPlayer');
    const songs = document.querySelectorAll('.song-item');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentSongTitle = document.getElementById('currentSongTitle');
    const currentArtist = document.getElementById('currentArtist');
    
    let currentSongIndex = 1; // Start with second song (თერაპია)
    let isPlaying = false;

    // Click on song to play
    songs.forEach((song, index) => {
        song.addEventListener('click', function() {
            playSong(index);
        });
    });

    // Play/Pause button
    playPauseBtn.addEventListener('click', function() {
        togglePlayPause();
    });

    // Previous button
    prevBtn.addEventListener('click', function() {
        if (currentSongIndex > 0) {
            playSong(currentSongIndex - 1);
        } else {
            playSong(songs.length - 1);
        }
    });

    // Next button
    nextBtn.addEventListener('click', function() {
        if (currentSongIndex < songs.length - 1) {
            playSong(currentSongIndex + 1);
        } else {
            playSong(0);
        }
    });

    // Auto-play next song when current ends
    audioPlayer.addEventListener('ended', function() {
        if (currentSongIndex < songs.length - 1) {
            playSong(currentSongIndex + 1);
        } else {
            playSong(0);
        }
    });

    function playSong(index) {
        currentSongIndex = index;
        const songSrc = songs[index].getAttribute('data-src');
        const songTitle = songs[index].querySelector('h4').textContent;
        const artist = songs[index].querySelector('p').textContent;

        audioPlayer.src = songSrc;
        audioPlayer.play();
        isPlaying = true;
        
        // Update big display with Font Awesome Pause icon
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        currentSongTitle.textContent = songTitle;
        currentArtist.textContent = artist;
        
        // Update song list styling
        songs.forEach(s => {
            s.classList.remove('active-song');
            // Remove pause button if exists
            const pauseBtn = s.querySelector('.song-pause-btn');
            if (pauseBtn) {
                pauseBtn.remove();
            }
        });
        
        // Add active styling to current song
        songs[index].classList.add('active-song');
        
        // Create song item structure if not exists
        if (!songs[index].querySelector('.song-item-left')) {
            const icon = songs[index].querySelector('.song-item-icon');
            const info = songs[index].querySelector('.song-item-info');
            const wrapper = document.createElement('div');
            wrapper.className = 'song-item-left';
            wrapper.appendChild(icon);
            wrapper.appendChild(info);
            songs[index].innerHTML = '';
            songs[index].appendChild(wrapper);
        }
        
        // Add pause button with Font Awesome Pause icon to active song
        const pauseBtn = document.createElement('button');
        pauseBtn.className = 'song-pause-btn';
        pauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        pauseBtn.onclick = function(e) {
            e.stopPropagation();
            togglePlayPause();
        };
        songs[index].appendChild(pauseBtn);
    }

    function togglePlayPause() {
        const pauseBtn = songs[currentSongIndex].querySelector('.song-pause-btn');

        if (isPlaying) {
            audioPlayer.pause();
            // Change to Play icon
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            if (pauseBtn) pauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            isPlaying = false;
        } else {
            audioPlayer.play();
            // Change to Pause icon
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            if (pauseBtn) pauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            isPlaying = true;
        }
    }

    // --- Image Modal Functionality (NEW) ---

    const imageModal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close-btn');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    // 1. Open the modal when a gallery image is clicked
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            imageModal.style.display = "block";
            // Set the clicked image's source to the modal image
            modalImage.src = this.src; 
        });
    });

    // 2. Close the modal when the close button (X) is clicked
    closeBtn.addEventListener('click', function() {
        imageModal.style.display = "none";
    });

    // 3. Close the modal if the user clicks anywhere outside the image
    imageModal.addEventListener('click', function(e) {
        // If the click target is the modal itself (not the image or the close button)
        if (e.target === imageModal) { 
            imageModal.style.display = "none";
        }
    });

    // --- End Image Modal Functionality ---


    // Floating decorations
    function addFloatingElements() {
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 5 + 's';
            document.body.appendChild(heart);
        }

        for (let i = 0; i < 5; i++) {
            const teddy = document.createElement('div');
            teddy.classList.add('teddy-bear');
            teddy.innerHTML = '🧸';
            teddy.style.left = Math.random() * 100 + '%';
            teddy.style.top = Math.random() * 100 + '%';
            teddy.style.animationDelay = Math.random() * 5 + 's';
            document.body.appendChild(teddy);
        }
    }

    addFloatingElements();
});