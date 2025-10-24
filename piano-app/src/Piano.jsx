import { useState, useEffect, useRef } from 'react';
import './Piano.css';

const Piano = () => {
  const [pressedKeys, setPressedKeys] = useState(new Set());
  const [highlightedKey, setHighlightedKey] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Simple');
  const [selectedSong, setSelectedSong] = useState(null);
  const [selectedSound, setSelectedSound] = useState('Classic');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentNoteIndex, setCurrentNoteIndex] = useState(0);
  const audioContextRef = useRef(null);
  const timeoutRef = useRef(null);

  // Initialize Audio Context
  useEffect(() => {
    audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Piano keys configuration (two octaves)
  const keys = [
    // First octave
    { note: 'C', frequency: 261.63, type: 'white', key: 'A' },
    { note: 'C#', frequency: 277.18, type: 'black', key: 'W' },
    { note: 'D', frequency: 293.66, type: 'white', key: 'S' },
    { note: 'D#', frequency: 311.13, type: 'black', key: 'E' },
    { note: 'E', frequency: 329.63, type: 'white', key: 'D' },
    { note: 'F', frequency: 349.23, type: 'white', key: 'F' },
    { note: 'F#', frequency: 369.99, type: 'black', key: 'T' },
    { note: 'G', frequency: 392.00, type: 'white', key: 'G' },
    { note: 'G#', frequency: 415.30, type: 'black', key: 'Y' },
    { note: 'A', frequency: 440.00, type: 'white', key: 'H' },
    { note: 'A#', frequency: 466.16, type: 'black', key: 'U' },
    { note: 'B', frequency: 493.88, type: 'white', key: 'J' },
    // Second octave
    { note: 'C2', frequency: 523.25, type: 'white', key: 'K' },
    { note: 'C#2', frequency: 554.37, type: 'black', key: 'O' },
    { note: 'D2', frequency: 587.33, type: 'white', key: 'L' },
    { note: 'D#2', frequency: 622.25, type: 'black', key: 'P' },
    { note: 'E2', frequency: 659.25, type: 'white', key: ';' },
  ];

  // Song library organized by categories
  const songCategories = {
    'Simple': {
      'jingle-bells': {
        name: 'Jingle Bells',
        notes: [
          { note: 'E', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'E', duration: 800 },
        { note: 'E', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'E', duration: 800 },
        { note: 'E', duration: 400 },
        { note: 'G', duration: 400 },
        { note: 'C', duration: 400 },
        { note: 'D', duration: 400 },
        { note: 'E', duration: 1200 },
        { note: 'F', duration: 400 },
        { note: 'F', duration: 400 },
        { note: 'F', duration: 400 },
        { note: 'F', duration: 400 },
        { note: 'F', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'D', duration: 400 },
        { note: 'D', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'D', duration: 800 },
          { note: 'G', duration: 800 },
        ]
      },
      'mary-had-a-little-lamb': {
        name: 'Mary Had a Little Lamb',
        notes: [
          { note: 'E', duration: 400 },
        { note: 'D', duration: 400 },
        { note: 'C', duration: 400 },
        { note: 'D', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'E', duration: 800 },
        { note: 'D', duration: 400 },
        { note: 'D', duration: 400 },
        { note: 'D', duration: 800 },
        { note: 'E', duration: 400 },
        { note: 'G', duration: 400 },
          { note: 'G', duration: 800 },
        ]
      },
      'twinkle-twinkle': {
        name: 'Twinkle Twinkle Little Star',
        notes: [
          { note: 'C', duration: 400 },
        { note: 'C', duration: 400 },
        { note: 'G', duration: 400 },
        { note: 'G', duration: 400 },
        { note: 'A', duration: 400 },
        { note: 'A', duration: 400 },
        { note: 'G', duration: 800 },
        { note: 'F', duration: 400 },
        { note: 'F', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'E', duration: 400 },
        { note: 'D', duration: 400 },
        { note: 'D', duration: 400 },
          { note: 'C', duration: 800 },
        ]
      }
    },
    'Classic': {
      'fur-elise': {
        name: 'Für Elise',
        notes: [
          // Opening theme of Für Elise
          { note: 'E', duration: 300 },
          { note: 'D#', duration: 300 },
          { note: 'E', duration: 300 },
          { note: 'D#', duration: 300 },
          { note: 'E', duration: 300 },
          { note: 'B', duration: 300 },
          { note: 'D', duration: 300 },
          { note: 'C', duration: 300 },
          { note: 'A', duration: 600 },
          { note: 'C', duration: 300 },
          { note: 'E', duration: 300 },
          { note: 'A', duration: 300 },
          { note: 'B', duration: 600 },
          { note: 'E', duration: 300 },
          { note: 'G#', duration: 300 },
          { note: 'B', duration: 300 },
          { note: 'C2', duration: 600 },
          { note: 'E', duration: 300 },
          { note: 'E', duration: 300 },
          { note: 'D#', duration: 300 },
          { note: 'E', duration: 300 },
          { note: 'D#', duration: 300 },
          { note: 'E', duration: 300 },
          { note: 'B', duration: 300 },
          { note: 'D', duration: 300 },
          { note: 'C', duration: 300 },
          { note: 'A', duration: 600 },
        ]
      }
    }
  };

  // Sound profiles for different instruments
  const soundProfiles = {
    'Classic': {
      type: 'sine',
      gain: 0.3,
      attack: 0.01,
      decay: 0.1,
      sustain: 0.3,
      release: 0.3
    },
    'Power Metal': {
      type: 'square',
      gain: 0.2,
      attack: 0.005,
      decay: 0.05,
      sustain: 0.4,
      release: 0.1
    },
    'Ambient Dream': {
      type: 'triangle',
      gain: 0.25,
      attack: 0.3,
      decay: 0.2,
      sustain: 0.6,
      release: 0.8
    },
    'Bluegrass Organ': {
      type: 'sawtooth',
      gain: 0.2,
      attack: 0.01,
      decay: 0.05,
      sustain: 0.7,
      release: 0.2
    },
    'Kraftwerk Synth': {
      type: 'square',
      gain: 0.25,
      attack: 0.02,
      decay: 0.1,
      sustain: 0.5,
      release: 0.15
    }
  };

  // Play a note using Web Audio API with different sound profiles
  const playNote = (frequency, duration = 1) => {
    if (!audioContextRef.current) return;

    const context = audioContextRef.current;
    const profile = soundProfiles[selectedSound];
    
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = profile.type;

    // ADSR envelope
    const now = context.currentTime;
    const attackTime = now + profile.attack;
    const decayTime = attackTime + profile.decay;
    const releaseTime = now + duration - profile.release;
    
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(profile.gain, attackTime);
    gainNode.gain.linearRampToValueAtTime(profile.gain * profile.sustain, decayTime);
    gainNode.gain.setValueAtTime(profile.gain * profile.sustain, releaseTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, releaseTime + profile.release);

    oscillator.start(now);
    oscillator.stop(releaseTime + profile.release);
  };

  // Handle mouse/touch press
  const handleKeyPress = (frequency, note) => {
    playNote(frequency);
    setPressedKeys(prev => new Set([...prev, note]));
  };

  // Handle mouse/touch release
  const handleKeyRelease = (note) => {
    setPressedKeys(prev => {
      const newSet = new Set(prev);
      newSet.delete(note);
      return newSet;
    });
  };

  // Keyboard event handlers
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = keys.find(k => k.key.toLowerCase() === e.key.toLowerCase());
      if (key && !pressedKeys.has(key.note)) {
        playNote(key.frequency);
        setPressedKeys(prev => new Set([...prev, key.note]));
      }
    };

    const handleKeyUp = (e) => {
      const key = keys.find(k => k.key.toLowerCase() === e.key.toLowerCase());
      if (key) {
        setPressedKeys(prev => {
          const newSet = new Set(prev);
          newSet.delete(key.note);
          return newSet;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [pressedKeys]);

  // Play song track
  const playSongNote = (noteIndex) => {
    if (!selectedSong || !selectedCategory) {
      setIsPlaying(false);
      setHighlightedKey(null);
      setCurrentNoteIndex(0);
      return;
    }

    const currentSong = songCategories[selectedCategory][selectedSong];
    if (!currentSong || noteIndex >= currentSong.notes.length) {
      setIsPlaying(false);
      setHighlightedKey(null);
      setCurrentNoteIndex(0);
      return;
    }

    const songNote = currentSong.notes[noteIndex];
    const keyData = keys.find(k => k.note === songNote.note);
    
    if (keyData) {
      setHighlightedKey(songNote.note);
      playNote(keyData.frequency, songNote.duration / 1000);
      
      timeoutRef.current = setTimeout(() => {
        setHighlightedKey(null);
        const nextIndex = noteIndex + 1;
        setCurrentNoteIndex(nextIndex);
        
        // Short pause between notes
        setTimeout(() => {
          playSongNote(nextIndex);
        }, 100);
      }, songNote.duration);
    }
  };

  // Start playing the selected song
  const handlePlaySong = () => {
    if (!selectedSong) return;
    setIsPlaying(true);
    setCurrentNoteIndex(0);
    playSongNote(0);
  };

  // Stop playing
  const handleStopSong = () => {
    setIsPlaying(false);
    setHighlightedKey(null);
    setCurrentNoteIndex(0);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="piano-container">
      <h1>Virtual Piano</h1>
      <p className="instructions">
        Click the keys or use your keyboard to play!
      </p>
      
      {/* Sound Selection */}
      <div className="sound-selector">
        <h2>Piano Sound</h2>
        <div className="sound-buttons">
          {Object.keys(soundProfiles).map((sound) => (
            <button
              key={sound}
              className={`sound-button ${selectedSound === sound ? 'selected' : ''}`}
              onClick={() => setSelectedSound(sound)}
            >
              {sound}
            </button>
          ))}
        </div>
      </div>

      {/* Song Selection */}
      <div className="song-selector">
        <h2>Learn to Play</h2>
        
        {/* Category Tabs */}
        <div className="category-tabs">
          {Object.keys(songCategories).map((category) => (
            <button
              key={category}
              className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => {
                handleStopSong();
                setSelectedCategory(category);
                setSelectedSong(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Song List */}
        <div className="song-list">
          {selectedCategory && Object.entries(songCategories[selectedCategory]).map(([key, song]) => (
            <button
              key={key}
              className={`song-button ${selectedSong === key ? 'selected' : ''}`}
              onClick={() => {
                handleStopSong();
                setSelectedSong(key);
              }}
            >
              {song.name}
            </button>
          ))}
        </div>
        
        {selectedSong && (
          <div className="song-controls">
            <button
              className="control-button play"
              onClick={handlePlaySong}
              disabled={isPlaying}
            >
              ▶ Play
            </button>
            <button
              className="control-button stop"
              onClick={handleStopSong}
              disabled={!isPlaying}
            >
              ■ Stop
            </button>
            {isPlaying && selectedCategory && selectedSong && (
              <span className="progress">
                Note {currentNoteIndex + 1} / {songCategories[selectedCategory][selectedSong].notes.length}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="keyboard-hint">
        <span>Keys: A S D F G H J K L ; (white) | W E T Y U O P (black)</span>
      </div>
      
      <div className="piano">
        {keys.map((key, index) => (
          <div
            key={index}
            className={`key ${key.type} ${
              pressedKeys.has(key.note) ? 'pressed' : ''
            } ${highlightedKey === key.note ? 'highlighted' : ''}`}
            onMouseDown={() => handleKeyPress(key.frequency, key.note)}
            onMouseUp={() => handleKeyRelease(key.note)}
            onMouseLeave={() => handleKeyRelease(key.note)}
            onTouchStart={(e) => {
              e.preventDefault();
              handleKeyPress(key.frequency, key.note);
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
              handleKeyRelease(key.note);
            }}
          >
            <div className="key-label">
              <span className="note">{key.note}</span>
              <span className="keyboard-key">{key.key}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Piano;
