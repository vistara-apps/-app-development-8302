import { create } from 'zustand'

export const useGameStore = create((set, get) => ({
  // Game state
  isGameActive: false,
  currentSong: null,
  score: 0,
  combo: 0,
  accuracy: 0,
  gameStartTime: null,
  gameProgress: 0,
  
  // Tiles
  tiles: [],
  nextTileId: 0,
  
  // Audio
  audioContext: null,
  audioBuffer: null,
  audioSource: null,
  
  // User data
  user: {
    userId: 'user_1',
    username: 'Player',
    highScore: 0,
  },
  
  // Leaderboards
  leaderboards: [],
  
  // Songs library
  songs: [
    {
      songId: 'demo_1',
      title: 'Electric Dreams',
      artist: 'Synthwave Studios',
      difficulty: 'easy',
      bpm: 120,
      duration: 180,
      audioUrl: null, // Will use generated audio
      beatmapData: null, // Will be generated
      highScore: 0
    },
    {
      songId: 'demo_2',
      title: 'Neon Nights',
      artist: 'Retro Collective',
      difficulty: 'medium',
      bpm: 140,
      duration: 200,
      audioUrl: null,
      beatmapData: null,
      highScore: 0
    },
    {
      songId: 'demo_3',
      title: 'Cyber Rush',
      artist: 'Digital Phoenix',
      difficulty: 'hard',
      bpm: 160,
      duration: 220,
      audioUrl: null,
      beatmapData: null,
      highScore: 0
    }
  ],
  
  // Actions
  setGameActive: (active) => set({ isGameActive: active }),
  
  setCurrentSong: (song) => set({ currentSong: song }),
  
  updateScore: (points) => set((state) => ({
    score: state.score + points,
    combo: state.combo + 1
  })),
  
  resetCombo: () => set({ combo: 0 }),
  
  updateAccuracy: (accuracy) => set({ accuracy }),
  
  updateGameProgress: (progress) => set({ gameProgress: progress }),
  
  addTile: (tile) => set((state) => ({
    tiles: [...state.tiles, { ...tile, id: state.nextTileId }],
    nextTileId: state.nextTileId + 1
  })),
  
  removeTile: (tileId) => set((state) => ({
    tiles: state.tiles.filter(tile => tile.id !== tileId)
  })),
  
  updateTile: (tileId, updates) => set((state) => ({
    tiles: state.tiles.map(tile => 
      tile.id === tileId ? { ...tile, ...updates } : tile
    )
  })),
  
  clearTiles: () => set({ tiles: [] }),
  
  startGame: (song) => {
    const state = get()
    
    set({
      isGameActive: true,
      currentSong: song,
      score: 0,
      combo: 0,
      accuracy: 100,
      gameStartTime: Date.now(),
      gameProgress: 0,
      tiles: []
    })
  },
  
  endGame: () => {
    const state = get()
    const finalScore = state.score
    
    // Update high score if needed
    const updatedSongs = state.songs.map(song => 
      song.songId === state.currentSong?.songId
        ? { ...song, highScore: Math.max(song.highScore, finalScore) }
        : song
    )
    
    // Update user high score
    const newUserHighScore = Math.max(state.user.highScore, finalScore)
    
    set({
      isGameActive: false,
      currentSong: null,
      songs: updatedSongs,
      user: { ...state.user, highScore: newUserHighScore },
      tiles: []
    })
    
    return finalScore
  },
  
  updateSongHighScore: (songId, score) => set((state) => ({
    songs: state.songs.map(song => 
      song.songId === songId 
        ? { ...song, highScore: Math.max(song.highScore, score) }
        : song
    )
  })),
  
  getSongById: (songId) => {
    const state = get()
    return state.songs.find(song => song.songId === songId)
  },
  
  getLeaderboard: () => {
    const state = get()
    return state.songs
      .filter(song => song.highScore > 0)
      .sort((a, b) => b.highScore - a.highScore)
      .slice(0, 10)
  }
}))