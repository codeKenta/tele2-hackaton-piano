import { useState, useEffect, useRef } from 'react';
import './Piano.css';

const Piano = () => {
  const [pressedKeys, setPressedKeys] = useState(new Set());
  const audioContextRef = useRef(null);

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

  // Play a note using Web Audio API
  const playNote = (frequency) => {
    if (!audioContextRef.current) return;

    const context = audioContextRef.current;
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 1);

    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + 1);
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

  return (
    <div className="piano-container">
      <h1>Virtual Piano</h1>
      <p className="instructions">
        Click the keys or use your keyboard to play!
      </p>
      <div className="keyboard-hint">
        <span>Keys: A S D F G H J K L ; (white) | W E T Y U O P (black)</span>
      </div>
      
      <div className="piano">
        {keys.map((key, index) => (
          <div
            key={index}
            className={`key ${key.type} ${pressedKeys.has(key.note) ? 'pressed' : ''}`}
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
