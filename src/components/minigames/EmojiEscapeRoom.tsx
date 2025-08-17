import React, { useState, useEffect } from 'react';
import { Lock, Key, Clock, Star, Lightbulb, CheckCircle, X } from 'lucide-react';

interface Puzzle {
  id: number;
  type: 'cipher' | 'math' | 'logic' | 'pattern';
  question: string;
  emojis: string;
  answer: string;
  hint: string;
  solved: boolean;
}

interface EmojiEscapeRoomProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

const EmojiEscapeRoom: React.FC<EmojiEscapeRoomProps> = ({ onComplete, onClose }) => {
  const [currentRoom, setCurrentRoom] = useState(1);
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);
  const [solvedPuzzles, setSolvedPuzzles] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(600);
  const [gameComplete, setGameComplete] = useState(false);
  const [showHint, setShowHint] = useState<number | null>(null);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [activePuzzle, setActivePuzzle] = useState<number | null>(null);

  const rooms = [
    {
      id: 1,
      name: 'The Cipher Chamber',
      description: 'Decode the ancient emoji messages',
      emoji: '🔐',
      puzzles: [
        {
          id: 1,
          type: 'cipher' as const,
          question: 'Decode this message to find the first key:',
          emojis: '🦁🍎🌙🐘',
          answer: 'LOVE',
          hint: '🦁=L, 🍎=O, 🌙=V, 🐘=E',
          solved: false
        },
        {
          id: 2,
          type: 'cipher' as const,
          question: 'What does this spell?',
          emojis: '🔥🍎🌙🐘',
          answer: 'FAME',
          hint: '🔥=F, 🍎=A, 🌙=M, 🐘=E',
          solved: false
        }
      ]
    },
    {
      id: 2,
      name: 'The Logic Laboratory',
      description: 'Solve mathematical emoji equations',
      emoji: '🧮',
      puzzles: [
        {
          id: 3,
          type: 'math' as const,
          question: 'Solve for the missing value:',
          emojis: '🍌 + 🍌 = 8, 🍎 + 🍎 = 6, 🍌 - 🍎 = ?',
          answer: '1',
          hint: '🍌 = 4, 🍎 = 3',
          solved: false
        },
        {
          id: 4,
          type: 'logic' as const,
          question: 'Who lives where?',
          emojis: '🏠🔴 has 🐕, 🏠🔵 has 🐱, 🏠🟡 has ?',
          answer: '🐦',
          hint: 'Pattern: pets get smaller',
          solved: false
        }
      ]
    },
    {
      id: 3,
      name: 'The Pattern Prison',
      description: 'Identify the hidden patterns',
      emoji: '🧩',
      puzzles: [
        {
          id: 5,
          type: 'pattern' as const,
          question: 'Complete the sequence:',
          emojis: '🌑 🌒 🌓 🌔 ?',
          answer: '🌕',
          hint: 'Moon phases progression',
          solved: false
        },
        {
          id: 6,
          type: 'pattern' as const,
          question: 'What comes next?',
          emojis: '🔴 🟠 🟡 🟢 ?',
          answer: '🔵',
          hint: 'Rainbow color order',
          solved: false
        }
      ]
    }
  ];

  useEffect(() => {
    const allPuzzles = rooms.flatMap(room => room.puzzles);
    setPuzzles(allPuzzles);
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !gameComplete) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setGameComplete(true);
    }
  }, [timeLeft, gameComplete]);

  useEffect(() => {
    if (solvedPuzzles.length === puzzles.length && puzzles.length > 0) {
      setGameComplete(true);
      setScore(score + 1000); // Escape bonus
    }
  }, [solvedPuzzles, puzzles]);

  const handlePuzzleSubmit = (puzzleId: number) => {
    const puzzle = puzzles.find(p => p.id === puzzleId);
    if (!puzzle) return;

    if (currentAnswer.toUpperCase() === puzzle.answer.toUpperCase()) {
      setSolvedPuzzles(prev => [...prev, puzzleId]);
      setScore(score + 500);
      setActivePuzzle(null);
      setCurrentAnswer('');
      setShowHint(null);
    } else {
      // Wrong answer feedback
      setTimeout(() => setCurrentAnswer(''), 1000);
    }
  };

  const getRoomProgress = (roomId: number) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) return 0;
    const roomPuzzleIds = room.puzzles.map(p => p.id);
    const solvedInRoom = solvedPuzzles.filter(id => roomPuzzleIds.includes(id)).length;
    return (solvedInRoom / room.puzzles.length) * 100;
  };

  if (gameComplete) {
    const escaped = solvedPuzzles.length === puzzles.length;
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 max-w-md w-full text-center">
          <div className="text-6xl mb-4">{escaped ? '🎉' : '⏰'}</div>
          <h2 className="text-2xl font-bold text-white mb-4">
            {escaped ? 'ESCAPED!' : 'Time\'s Up!'}
          </h2>
          <div className="text-4xl font-bold text-yellow-400 mb-4">{score} Points</div>
          <p className="text-white/60 mb-6">
            Puzzles solved: {solvedPuzzles.length}/{puzzles.length}
          </p>
          <button
            onClick={() => {
              onComplete(score);
              onClose();
            }}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors"
          >
            Claim Reward
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-6 border border-white/20 w-full h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
              <Lock className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Emoji Escape Room</h1>
              <p className="text-red-300">Solve all puzzles to escape!</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-red-500/20 hover:bg-red-500/30 rounded-xl flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6 text-red-400" />
          </button>
        </div>

        {/* Game Stats */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-bold">{score}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-400" />
              <span className="text-white">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
            </div>
          </div>
          <div className="text-white/60">Solved: {solvedPuzzles.length}/{puzzles.length}</div>
        </div>

        {/* Rooms */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div
                key={room.id}
                className={`bg-white/10 rounded-xl p-4 border transition-all ${
                  getRoomProgress(room.id) === 100
                    ? 'border-green-500 bg-green-500/10'
                    : 'border-white/20'
                }`}
              >
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">{room.emoji}</div>
                  <h3 className="font-bold text-white">{room.name}</h3>
                  <p className="text-xs text-white/60">{room.description}</p>
                </div>

                <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${getRoomProgress(room.id)}%` }}
                  />
                </div>

                <div className="space-y-2">
                  {room.puzzles.map((puzzle) => (
                    <button
                      key={puzzle.id}
                      onClick={() => setActivePuzzle(puzzle.id)}
                      disabled={solvedPuzzles.includes(puzzle.id)}
                      className={`w-full p-2 rounded-lg text-left transition-all ${
                        solvedPuzzles.includes(puzzle.id)
                          ? 'bg-green-500/20 text-green-400'
                          : activePuzzle === puzzle.id
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {solvedPuzzles.includes(puzzle.id) ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : (
                          <Lock className="w-4 h-4" />
                        )}
                        <span className="text-sm">Puzzle {puzzle.id}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Active Puzzle */}
          {activePuzzle && (
            <div className="mt-6 bg-black/30 rounded-2xl p-6">
              {(() => {
                const puzzle = puzzles.find(p => p.id === activePuzzle);
                if (!puzzle) return null;

                return (
                  <div>
                    <h3 className="text-xl text-white mb-4">{puzzle.question}</h3>
                    <div className="text-3xl text-center mb-4 bg-white/10 rounded-lg p-4">
                      {puzzle.emojis}
                    </div>
                    
                    {showHint === puzzle.id && (
                      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 mb-4">
                        <div className="text-yellow-400 text-sm">💡 {puzzle.hint}</div>
                      </div>
                    )}

                    <div className="flex gap-2 mb-4">
                      <input
                        type="text"
                        value={currentAnswer}
                        onChange={(e) => setCurrentAnswer(e.target.value)}
                        placeholder="Enter answer..."
                        className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40"
                      />
                      <button
                        onClick={() => handlePuzzleSubmit(puzzle.id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors"
                      >
                        Submit
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowHint(puzzle.id)}
                        disabled={showHint === puzzle.id}
                        className="flex-1 bg-yellow-500/20 hover:bg-yellow-500/30 disabled:opacity-50 text-yellow-400 py-2 rounded-lg transition-colors"
                      >
                        <Lightbulb className="w-4 h-4 inline mr-1" />
                        Hint
                      </button>
                      <button
                        onClick={() => setActivePuzzle(null)}
                        className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 py-2 rounded-lg transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmojiEscapeRoom;
