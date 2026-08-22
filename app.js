/**
 * MAHFIL — Royal Late Night & Devotional Music Engine
 * Fully featured audio playback, dynamic dual themes, ambient sound generators,
 * real-time spectrum visualizer, PWA service worker, favorites & keyboard shortcuts.
 */

// App State
const state = {
  currentCategory: 'raat', // 'raat' | 'devotional'
  activeFilter: 'all',
  currentSongIndex: 0,
  isPlaying: false,
  isShuffled: false,
  repeatMode: 'all', // 'off' | 'all' | 'one'
  volume: 0.85,
  isMuted: false,
  searchQuery: '',
  likedSongIds: JSON.parse(localStorage.getItem('mahfil_liked_ids') || '[]'),
  customSongs: [],
  sleepTimerTimeout: null,
  sleepTimerMinutes: 0,
  activeAmbientSound: null
};

// DOM Elements Cache
const DOM = {
  audio: new Audio(),
  body: document.body,
  songGrid: document.getElementById('songGrid'),
  sectionTitle: document.getElementById('sectionTitle'),
  songCountBadge: document.getElementById('songCountBadge'),
  filterChips: document.getElementById('filterChips'),
  searchInput: document.getElementById('searchInput'),
  
  // Theme Buttons
  raatBtn: document.getElementById('themeRaatBtn'),
  devoBtn: document.getElementById('themeDevoBtn'),
  heroTitle: document.getElementById('heroTitle'),
  heroSubtitle: document.getElementById('heroSubtitle'),
  heroBadge: document.getElementById('heroBadge'),

  // Player Elements
  bottomPlayer: document.getElementById('bottomPlayer'),
  playerThumb: document.getElementById('playerThumb'),
  playerTitle: document.getElementById('playerTitle'),
  playerArtist: document.getElementById('playerArtist'),
  playerLikeBtn: document.getElementById('playerLikeBtn'),
  playPauseBtn: document.getElementById('playPauseBtn'),
  playPauseIcon: document.getElementById('playPauseIcon'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  shuffleBtn: document.getElementById('shuffleBtn'),
  repeatBtn: document.getElementById('repeatBtn'),
  seekSlider: document.getElementById('seekSlider'),
  currentTimeEl: document.getElementById('currentTime'),
  durationTimeEl: document.getElementById('durationTime'),
  volumeSlider: document.getElementById('volumeSlider'),
  volumeIcon: document.getElementById('volumeIcon'),
  
  // Modal / Visualizer
  playerModal: document.getElementById('playerModal'),
  modalCloseBtn: document.getElementById('modalCloseBtn'),
  modalArtwork: document.getElementById('modalArtwork'),
  modalTitle: document.getElementById('modalTitle'),
  modalArtist: document.getElementById('modalArtist'),
  modalLyrics: document.getElementById('modalLyrics'),
  visualizerCanvas: document.getElementById('visualizerCanvas'),
  openModalBtn: document.getElementById('openModalBtn'),

  // Ambient & Sleep Timer
  ambientBtns: document.querySelectorAll('.ambient-btn'),
  sleepTimerBtn: document.getElementById('sleepTimerBtn'),
  toast: document.getElementById('toast'),
  toastMsg: document.getElementById('toastMsg'),
  customFileInput: document.getElementById('customFileInput')
};

// Web Audio API Context & Nodes for Visualizer & Ambient Generator
let audioCtx = null;
let analyser = null;
let sourceNode = null;
let visualizerAnimationId = null;
let ambientNodes = { osc: null, gain: null, noiseNode: null };

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
function init() {
  DOM.audio.volume = state.volume;
  DOM.volumeSlider.value = state.volume * 100;
  
  // Register Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => console.log('SW offline'));
  }

  setupEventListeners();
  renderTheme();
  renderFilters();
  renderSongList();
  
  // Preload first song into player interface
  loadSong(getFilteredSongs()[0] || window.MAHFIL_SONGS[0], false);
}

/* ==========================================================================
   THEME SWITCHING & COPY
   ========================================================================== */
function setCategory(category) {
  state.currentCategory = category;
  state.activeFilter = 'all';
  state.searchQuery = '';
  DOM.searchInput.value = '';

  renderTheme();
  renderFilters();
  renderSongList();
}

function renderTheme() {
  if (state.currentCategory === 'devotional') {
    DOM.body.classList.add('theme-devotional');
    DOM.devoBtn.classList.add('active');
    DOM.raatBtn.classList.remove('active');
    
    DOM.heroBadge.innerHTML = '🪔 DIVINE SANCTUARY • सुकून और भक्ति';
    DOM.heroTitle.innerHTML = 'भक्ति <span>और ध्यान</span> की महफ़िल';
    DOM.heroSubtitle.textContent = 'दिव्य मंत्र, शांतिपूर्ण भजन, हनुमान चालीसा, शिव तांडव और ध्यान की मधुर ध्वनियां।';
    DOM.sectionTitle.innerHTML = '🪔 भक्ति और सुकून के स्वर';
  } else {
    DOM.body.classList.remove('theme-devotional');
    DOM.raatBtn.classList.add('active');
    DOM.devoBtn.classList.remove('active');
    
    DOM.heroBadge.innerHTML = '🌙 MIDNIGHT SANCTUARY • रात का सुकून';
    DOM.heroTitle.innerHTML = 'रात की <span>रूहानी महफ़िल</span>';
    DOM.heroSubtitle.textContent = 'देर रात के सुकून भरे गाने, दिल छू लेने वाली ग़ज़लें, लो-फ़ाई और चाय की चुस्की के साथ यादें।';
    DOM.sectionTitle.innerHTML = '🌙 रात की महफ़िल के चुनिंदा नग़मे';
  }
}

/* ==========================================================================
   FILTER CHIPS & DATA QUERY
   ========================================================================== */
function getCategoryFilters() {
  if (state.currentCategory === 'devotional') {
    return [
      { id: 'all', label: 'सभी भजन (All Devotional)' },
      { id: 'Hanuman Chalisa & Aartis', label: 'हनुमान चालीसा & आरती' },
      { id: 'Shiv Bhakti', label: 'शिव तांडव & भक्ति' },
      { id: 'Krishna Kripa', label: 'राधे कृष्ण' },
      { id: 'Mantras & Meditation', label: 'मंत्र & ध्यान' },
      { id: 'liked', label: '❤️ पसंदीदा (Liked)' }
    ];
  } else {
    return [
      { id: 'all', label: 'सभी नग़मे (All Songs)' },
      { id: 'Late Night Romance', label: 'रोमांटिक (Romance)' },
      { id: 'Soulful Ghazal', label: 'ग़ज़ल (Ghazals)' },
      { id: 'Sufi Night', label: 'सूफी (Sufi Nights)' },
      { id: 'Late Night Lo-Fi', label: 'लो-फ़ाई & चाय (Lo-Fi)' },
      { id: 'Romantic Melodies', label: 'क्लासिक मेलोडीज़' },
      { id: 'liked', label: '❤️ पसंदीदा (Liked)' }
    ];
  }
}

function renderFilters() {
  const filters = getCategoryFilters();
  DOM.filterChips.innerHTML = filters.map(f => `
    <button class="chip ${state.activeFilter === f.id ? 'active' : ''}" data-filter="${f.id}">
      ${f.label}
    </button>
  `).join('');

  DOM.filterChips.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeFilter = btn.dataset.filter;
      renderFilters();
      renderSongList();
    });
  });
}

function getFilteredSongs() {
  let list = [...window.MAHFIL_SONGS, ...state.customSongs];

  // Category filter
  list = list.filter(song => song.category === state.currentCategory || song.category === 'all');

  // Sub-mood or liked filter
  if (state.activeFilter === 'liked') {
    list = list.filter(song => state.likedSongIds.includes(song.id));
  } else if (state.activeFilter !== 'all') {
    list = list.filter(song => song.mood === state.activeFilter);
  }

  // Search filter
  if (state.query && state.query.trim()) {
    const q = state.query.toLowerCase().trim();
    list = list.filter(song => 
      song.title.toLowerCase().includes(q) ||
      song.artist.toLowerCase().includes(q) ||
      (song.album && song.album.toLowerCase().includes(q))
    );
  }

  return list;
}

/* ==========================================================================
   RENDER SONG CARDS
   ========================================================================== */
function renderSongList() {
  const songs = getFilteredSongs();
  DOM.songCountBadge.textContent = `${songs.length} Tracks`;

  if (songs.length === 0) {
    DOM.songGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M8 15h8M9 9h.01M15 9h.01"></path>
        </svg>
        <p>इस केटेगरी में कोई गाना नहीं मिला।</p>
        <button class="chip active" style="margin-top: 1rem;" onclick="setFilterAll()">सभी गाने देखें</button>
      </div>
    `;
    return;
  }

  const currentSong = getCurrentSong();

  DOM.songGrid.innerHTML = songs.map((song, index) => {
    const isPlayingThis = currentSong && currentSong.id === song.id && state.isPlaying;
    const isCurrent = currentSong && currentSong.id === song.id;
    const isLiked = state.likedSongIds.includes(song.id);

    return `
      <div class="song-card ${isCurrent ? 'playing' : ''}" data-song-id="${song.id}">
        <div class="card-artwork-wrapper">
          <img class="card-artwork" src="${song.cover}" alt="${song.title}" loading="lazy" onerror="this.src='icon.svg'">
          <span class="mood-tag">${song.mood || 'Mehfil'}</span>
          <button class="play-overlay-btn" title="${isPlayingThis ? 'Pause' : 'Play'}">
            ${isPlayingThis ? `
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
            ` : `
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
            `}
          </button>
        </div>
        <div class="card-content">
          <h4 class="card-title" title="${song.title}">${song.title}</h4>
          <p class="card-artist" title="${song.artist}">${song.artist}</p>
          <div class="card-footer">
            <span class="card-duration">${song.duration || '--:--'}</span>
            ${isPlayingThis ? `
              <div class="sound-wave-bars">
                <span></span><span></span><span></span><span></span>
              </div>
            ` : ''}
            <button class="like-btn ${isLiked ? 'liked' : ''}" data-id="${song.id}" title="${isLiked ? 'Unlike' : 'Like'}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Attach card click handlers
  DOM.songGrid.querySelectorAll('.song-card').forEach(card => {
    const songId = card.dataset.songId;
    const song = songs.find(s => s.id === songId);

    card.addEventListener('click', (e) => {
      if (e.target.closest('.like-btn')) return; // handled separately
      
      const current = getCurrentSong();
      if (current && current.id === song.id) {
        togglePlay();
      } else {
        playSong(song);
      }
    });

    const likeBtn = card.querySelector('.like-btn');
    if (likeBtn) {
      likeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleLikeSong(song.id);
      });
    }
  });
}

window.setFilterAll = () => {
  state.activeFilter = 'all';
  renderFilters();
  renderSongList();
};

/* ==========================================================================
   AUDIO PLAYER ENGINE
   ========================================================================== */
function getCurrentSong() {
  const songs = getFilteredSongs();
  return songs[state.currentSongIndex] || window.MAHFIL_SONGS[0];
}

function loadSong(song, autoPlay = true) {
  if (!song) return;

  const audioSrc = song.streamUrl || song.url;
  DOM.audio.src = audioSrc;
  
  DOM.playerThumb.src = song.cover || 'icon.svg';
  DOM.playerTitle.textContent = song.title;
  DOM.playerArtist.textContent = song.artist;
  DOM.durationTimeEl.textContent = song.duration || '--:--';
  DOM.currentTimeEl.textContent = '00:00';
  DOM.seekSlider.value = 0;

  // Modal Info
  DOM.modalArtwork.src = song.cover || 'icon.svg';
  DOM.modalTitle.textContent = song.title;
  DOM.modalArtist.textContent = song.artist;
  DOM.modalLyrics.textContent = song.lyrics || 'धुनों का आनंद लें... (Lyrics unavailable)';

  // Update like button state in player bar
  const isLiked = state.likedSongIds.includes(song.id);
  DOM.playerLikeBtn.classList.toggle('liked', isLiked);
  DOM.playerLikeBtn.querySelector('svg').setAttribute('fill', isLiked ? 'currentColor' : 'none');

  // Update MediaSession API for lockscreen controls
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title,
      artist: song.artist,
      album: song.album || 'Mahfil Sanctuary',
      artwork: [
        { src: song.cover, sizes: '512x512', type: 'image/jpeg' }
      ]
    });
  }

  if (autoPlay) {
    initAudioContext();
    DOM.audio.play()
      .then(() => {
        state.isPlaying = true;
        updatePlayState();
      })
      .catch(err => {
        console.warn('Auto-play blocked or audio load error:', err);
      });
  } else {
    state.isPlaying = false;
    updatePlayState();
  }
}

function playSong(song) {
  const songs = getFilteredSongs();
  const index = songs.findIndex(s => s.id === song.id);
  if (index !== -1) {
    state.currentSongIndex = index;
  }
  loadSong(song, true);
}

function togglePlay() {
  initAudioContext();
  if (DOM.audio.paused) {
    DOM.audio.play().then(() => {
      state.isPlaying = true;
      updatePlayState();
    }).catch(e => console.error(e));
  } else {
    DOM.audio.pause();
    state.isPlaying = false;
    updatePlayState();
  }
}

function updatePlayState() {
  if (state.isPlaying) {
    DOM.playPauseIcon.innerHTML = '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>';
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
  } else {
    DOM.playPauseIcon.innerHTML = '<polygon points="6 3 20 12 6 21 6 3"/>';
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
  }
  renderSongList();
}

function playNextSong() {
  const songs = getFilteredSongs();
  if (songs.length === 0) return;

  if (state.isShuffled) {
    state.currentSongIndex = Math.floor(Math.random() * songs.length);
  } else {
    state.currentSongIndex = (state.currentSongIndex + 1) % songs.length;
  }
  loadSong(songs[state.currentSongIndex], true);
}

function playPrevSong() {
  const songs = getFilteredSongs();
  if (songs.length === 0) return;

  if (DOM.audio.currentTime > 3) {
    DOM.audio.currentTime = 0;
    return;
  }

  state.currentSongIndex = (state.currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(songs[state.currentSongIndex], true);
}

/* ==========================================================================
   WEB AUDIO API & SPECTRUM VISUALIZER
   ========================================================================== */
function initAudioContext() {
  if (audioCtx) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return;
  }

  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;

    sourceNode = audioCtx.createMediaElementSource(DOM.audio);
    sourceNode.connect(analyser);
    analyser.connect(audioCtx.destination);

    startVisualizer();
  } catch (e) {
    console.log('Web Audio setup error or already hooked:', e);
  }
}

function startVisualizer() {
  if (!DOM.visualizerCanvas) return;
  const canvas = DOM.visualizerCanvas;
  const ctx = canvas.getContext('2d');

  function renderFrame() {
    visualizerAnimationId = requestAnimationFrame(renderFrame);
    if (!analyser) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyser.getByteFrequencyData(dataArray);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const barWidth = (canvas.width / bufferLength) * 2.2;
    let x = 0;

    for (let i = 0; i < bufferLength; i++) {
      const barHeight = (dataArray[i] / 255) * canvas.height * 0.9;
      
      const grad = ctx.createLinearGradient(0, canvas.height, 0, 0);
      if (state.currentCategory === 'devotional') {
        grad.addColorStop(0, 'rgba(255, 153, 51, 0.2)');
        grad.addColorStop(1, 'rgba(255, 215, 0, 0.9)');
      } else {
        grad.addColorStop(0, 'rgba(212, 175, 55, 0.2)');
        grad.addColorStop(1, 'rgba(232, 67, 147, 0.9)');
      }

      ctx.fillStyle = grad;
      ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

      x += barWidth + 3;
    }
  }

  renderFrame();
}

/* ==========================================================================
   AMBIENT SOUNDS GENERATOR (Offline Web Audio Synthesizer)
   ========================================================================== */
function toggleAmbientSound(type) {
  initAudioContext();
  if (state.activeAmbientSound === type) {
    stopAmbientSound();
    return;
  }

  stopAmbientSound();
  state.activeAmbientSound = type;
  updateAmbientButtons();

  if (!audioCtx) return;

  if (type === 'rain') {
    // Generative Pink Noise Rain
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }
    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1000;

    const gain = audioCtx.createGain();
    gain.gain.value = 0.3;

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    whiteNoise.start();

    ambientNodes = { noiseNode: whiteNoise, gain: gain };
    showToast('🌧️ Night Rain Ambient Active');

  } else if (type === 'fire') {
    // Generative Crackling Fireplace
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(45, audioCtx.currentTime);
    gain.gain.value = 0.15;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    ambientNodes = { osc: osc, gain: gain };
    showToast('🔥 Cozy Campfire Active');

  } else if (type === 'bell') {
    // Resonant Temple Bell Chime
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 3);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 3.5);
    showToast('🔔 Temple Bell Chime Played');
    setTimeout(() => stopAmbientSound(), 3500);

  } else if (type === 'om') {
    // 108Hz Sacred Om Tanpura Drone
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc1.type = 'sine';
    osc1.frequency.value = 108; // Sacred frequency
    osc2.type = 'sine';
    osc2.frequency.value = 216;

    gain.gain.value = 0.25;

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);
    osc1.start();
    osc2.start();

    ambientNodes = { osc: osc1, osc2: osc2, gain: gain };
    showToast('🕉️ Sacred 108Hz Om Drone Active');
  }
}

function stopAmbientSound() {
  if (ambientNodes.noiseNode) {
    try { ambientNodes.noiseNode.stop(); } catch(e){}
  }
  if (ambientNodes.osc) {
    try { ambientNodes.osc.stop(); } catch(e){}
  }
  if (ambientNodes.osc2) {
    try { ambientNodes.osc2.stop(); } catch(e){}
  }
  ambientNodes = {};
  state.activeAmbientSound = null;
  updateAmbientButtons();
}

function updateAmbientButtons() {
  DOM.ambientBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sound === state.activeAmbientSound);
  });
}

/* ==========================================================================
   SLEEP TIMER
   ========================================================================== */
function setSleepTimer(minutes) {
  if (state.sleepTimerTimeout) {
    clearTimeout(state.sleepTimerTimeout);
    state.sleepTimerTimeout = null;
  }

  if (!minutes || minutes <= 0) {
    state.sleepTimerMinutes = 0;
    DOM.sleepTimerBtn.classList.remove('active');
    showToast('⏳ Sleep Timer Off');
    return;
  }

  state.sleepTimerMinutes = minutes;
  DOM.sleepTimerBtn.classList.add('active');
  showToast(`⏳ Sleep Timer set for ${minutes} mins`);

  state.sleepTimerTimeout = setTimeout(() => {
    // Fade out audio gracefully
    let vol = DOM.audio.volume;
    const fadeInterval = setInterval(() => {
      if (vol > 0.05) {
        vol -= 0.05;
        DOM.audio.volume = Math.max(0, vol);
      } else {
        clearInterval(fadeInterval);
        DOM.audio.pause();
        state.isPlaying = false;
        updatePlayState();
        stopAmbientSound();
        showToast('💤 Shh... Sleep Timer Ended. Goodnight!');
      }
    }, 200);
  }, minutes * 60 * 1000);
}

/* ==========================================================================
   FAVORITES / LIKES
   ========================================================================== */
function toggleLikeSong(songId) {
  const index = state.likedSongIds.indexOf(songId);
  if (index === -1) {
    state.likedSongIds.push(songId);
    showToast('❤️ Added to "Dil Se" Liked Playlist');
  } else {
    state.likedSongIds.splice(index, 1);
    showToast('Removed from Liked Playlist');
  }

  localStorage.setItem('mahfil_liked_ids', JSON.stringify(state.likedSongIds));
  
  const current = getCurrentSong();
  if (current && current.id === songId) {
    const isLiked = state.likedSongIds.includes(songId);
    DOM.playerLikeBtn.classList.toggle('liked', isLiked);
    DOM.playerLikeBtn.querySelector('svg').setAttribute('fill', isLiked ? 'currentColor' : 'none');
  }

  renderSongList();
}

/* ==========================================================================
   TOAST NOTIFICATION
   ========================================================================== */
let toastTimeout = null;
function showToast(message) {
  DOM.toastMsg.textContent = message;
  DOM.toast.classList.add('show');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    DOM.toast.classList.remove('show');
  }, 2800);
}

/* ==========================================================================
   EVENT LISTENERS & BINDINGS
   ========================================================================== */
function setupEventListeners() {
  // Theme Tabs
  DOM.raatBtn.addEventListener('click', () => setCategory('raat'));
  DOM.devoBtn.addEventListener('click', () => setCategory('devotional'));

  // Player Controls
  DOM.playPauseBtn.addEventListener('click', togglePlay);
  DOM.nextBtn.addEventListener('click', playNextSong);
  DOM.prevBtn.addEventListener('click', playPrevSong);

  DOM.shuffleBtn.addEventListener('click', () => {
    state.isShuffled = !state.isShuffled;
    DOM.shuffleBtn.classList.toggle('active', state.isShuffled);
    showToast(state.isShuffled ? '🔀 Shuffle On' : 'Shuffle Off');
  });

  DOM.repeatBtn.addEventListener('click', () => {
    if (state.repeatMode === 'off') {
      state.repeatMode = 'all';
      DOM.repeatBtn.classList.add('active');
      DOM.repeatBtn.title = 'Repeat All';
      showToast('🔁 Repeat All');
    } else if (state.repeatMode === 'all') {
      state.repeatMode = 'one';
      DOM.repeatBtn.classList.add('active');
      DOM.repeatBtn.title = 'Repeat One';
      showToast('🔂 Repeat Current Song');
    } else {
      state.repeatMode = 'off';
      DOM.repeatBtn.classList.remove('active');
      DOM.repeatBtn.title = 'Repeat Off';
      showToast('Repeat Off');
    }
  });

  DOM.playerLikeBtn.addEventListener('click', () => {
    const current = getCurrentSong();
    if (current) toggleLikeSong(current.id);
  });

  // Time & Seek Slider
  DOM.audio.addEventListener('timeupdate', () => {
    if (!isNaN(DOM.audio.duration)) {
      const progress = (DOM.audio.currentTime / DOM.audio.duration) * 100;
      DOM.seekSlider.value = progress || 0;
      DOM.currentTimeEl.textContent = formatTime(DOM.audio.currentTime);
      DOM.durationTimeEl.textContent = formatTime(DOM.audio.duration);
    }
  });

  DOM.audio.addEventListener('ended', () => {
    if (state.repeatMode === 'one') {
      DOM.audio.currentTime = 0;
      DOM.audio.play();
    } else {
      playNextSong();
    }
  });

  DOM.seekSlider.addEventListener('input', (e) => {
    if (!isNaN(DOM.audio.duration)) {
      const time = (e.target.value / 100) * DOM.audio.duration;
      DOM.audio.currentTime = time;
    }
  });

  // Volume Slider & Mute
  DOM.volumeSlider.addEventListener('input', (e) => {
    const val = e.target.value / 100;
    DOM.audio.volume = val;
    state.volume = val;
    state.isMuted = (val === 0);
  });

  DOM.volumeIcon.addEventListener('click', () => {
    state.isMuted = !state.isMuted;
    DOM.audio.muted = state.isMuted;
    if (state.isMuted) {
      DOM.volumeSlider.value = 0;
    } else {
      DOM.volumeSlider.value = state.volume * 100;
    }
  });

  // Search Input
  DOM.searchInput.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderSongList();
  });

  // Ambient sound buttons
  DOM.ambientBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleAmbientSound(btn.dataset.sound);
    });
  });

  // Sleep Timer cycling (0 -> 15 -> 30 -> 45 -> 60 -> 0)
  DOM.sleepTimerBtn.addEventListener('click', () => {
    const nextSteps = [0, 15, 30, 45, 60];
    const currentIndex = nextSteps.indexOf(state.sleepTimerMinutes);
    const next = nextSteps[(currentIndex + 1) % nextSteps.length];
    setSleepTimer(next);
  });

  // Custom Local MP3 Upload Handler
  DOM.customFileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    files.forEach((file, i) => {
      const url = URL.createObjectURL(file);
      const name = file.name.replace(/\.[^/.]+$/, "");
      const newSong = {
        id: `custom-${Date.now()}-${i}`,
        title: name,
        artist: 'My Offline Audio',
        album: 'Local Upload',
        category: state.currentCategory,
        mood: state.currentCategory === 'devotional' ? 'Bhakti & Dhyaan' : 'Late Night Lo-Fi',
        duration: 'Custom',
        streamUrl: url,
        cover: 'icon.svg',
        lyrics: 'Local audio file.'
      };
      state.customSongs.unshift(newSong);
    });

    showToast(`🎵 Added ${files.length} custom song(s)!`);
    renderSongList();
    playSong(state.customSongs[0]);
  });

  // Fullscreen Modal Controls
  DOM.openModalBtn.addEventListener('click', () => {
    DOM.playerModal.classList.add('active');
    initAudioContext();
  });
  DOM.modalCloseBtn.addEventListener('click', () => {
    DOM.playerModal.classList.remove('active');
  });

  // MediaSession Action Handlers
  if ('mediaSession' in navigator) {
    navigator.mediaSession.setActionHandler('play', togglePlay);
    navigator.mediaSession.setActionHandler('pause', togglePlay);
    navigator.mediaSession.setActionHandler('previoustrack', playPrevSong);
    navigator.mediaSession.setActionHandler('nexttrack', playNextSong);
    navigator.mediaSession.setActionHandler('seekto', (details) => {
      if (details.seekTime && !isNaN(details.seekTime)) {
        DOM.audio.currentTime = details.seekTime;
      }
    });
  }

  // Global Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    if (['input', 'textarea'].includes(document.activeElement.tagName.toLowerCase())) return;

    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    } else if (e.code === 'ArrowRight') {
      DOM.audio.currentTime = Math.min(DOM.audio.duration || 0, DOM.audio.currentTime + 5);
    } else if (e.code === 'ArrowLeft') {
      DOM.audio.currentTime = Math.max(0, DOM.audio.currentTime - 5);
    } else if (e.code === 'KeyM') {
      DOM.volumeIcon.click();
    } else if (e.code === 'KeyL') {
      DOM.playerModal.classList.toggle('active');
    }
  });
}

function formatTime(seconds) {
  if (isNaN(seconds)) return '00:00';
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
