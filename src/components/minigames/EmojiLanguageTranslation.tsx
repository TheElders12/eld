import React, { useState, useEffect } from 'react';
import { Globe, CheckCircle, XCircle, RotateCcw, Star, Languages } from 'lucide-react';

interface Translation {
  emoji: string;
  meaning: string;
  options: string[];
  language: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cultural: boolean;
}

interface EmojiLanguageTranslationProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

const EmojiLanguageTranslation: React.FC<EmojiLanguageTranslationProps> = ({ onComplete, onClose }) => {
  const [currentTranslation, setCurrentTranslation] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25);

  const translations: Translation[] = [
    {
      emoji: '🙏',
      meaning: 'Thank you',
      options: ['Thank you', 'Please help', 'I pray', 'High five'],
      language: 'Universal',
      difficulty: 'Easy',
      cultural: true
    },
    {
      emoji: '🤝',
      meaning: 'Agreement/Deal',
      options: ['Agreement/Deal', 'Handshake', 'Meeting', 'Friendship'],
      language: 'Business',
      difficulty: 'Easy',
      cultural: false
    },
    {
      emoji: '🎌',
      meaning: 'Japan/Japanese',
      options: ['Japan/Japanese', 'Festival', 'Flag', 'Celebration'],
      language: 'Cultural',
      difficulty: 'Medium',
      cultural: true
    },
    {
      emoji: '🧿',
      meaning: 'Evil eye protection',
      options: ['Evil eye protection', 'Blue eye', 'Jewelry', 'Magic'],
      language: 'Turkish/Greek',
      difficulty: 'Hard',
      cultural: true
    },
    {
      emoji: '🤌',
      meaning: 'What do you want?',
      options: ['What do you want?', 'Delicious food', 'Perfect', 'Italian gesture'],
      language: 'Italian',
      difficulty: 'Medium',
      cultural: true
    },
    {
      emoji: '🫰',
      meaning: 'Money/Expensive',
      options: ['Money/Expensive', 'Small amount', 'Pinch', 'Tiny'],
      language: 'Korean',
      difficulty: 'Hard',
      cultural: true
    },
    {
      emoji: '🤏',
      meaning: 'A little bit',
      options: ['A little bit', 'Small', 'Pinch', 'Tiny amount'],
      language: 'Universal',
      difficulty: 'Medium',
      cultural: false
    },
    {
      emoji: '🫵',
      meaning: 'You/Pointing at you',
      options: ['You/Pointing at you', 'Come here', 'Stop', 'Look'],
      language: 'Universal',
      difficulty: 'Easy',
      cultural: false
    },
    {
      emoji: '🫶',
      meaning: 'Love/Heart hands',
      options: ['Love/Heart hands', 'Hug', 'Care', 'Support'],
      language: 'Korean/Universal',
      difficulty: 'Medium',
      cultural: true
    },
    {
      emoji: '🤟',
      meaning: 'I love you (ASL)',
      options: ['I love you (ASL)', 'Rock on', 'Peace', 'Victory'],
      language: 'Sign Language',
      difficulty: 'Hard',
      cultural: true
    }
  ];

  useEffect(() => {
    if (timeLeft > 0 && !showResult && !gameComplete) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResult) {
      handleAnswer('');
    }
  }, [timeLeft, showResult, gameComplete]);

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    setShowResult(true);
    
    if (answer === translations[currentTranslation].meaning) {
      const basePoints = translations[currentTranslation].difficulty === 'Easy' ? 120 : 
                        translations[currentTranslation].difficulty === 'Medium' ? 180 : 240;
      const timeBonus = timeLeft * 6;
      const culturalBonus = translations[currentTranslation].cultural ? 50 : 0;
      const points = basePoints + timeBonus + culturalBonus;
      setScore(score + points);
    }

    setTimeout(() => {
      if (currentTranslation < translations.length - 1) {
        setCurrentTranslation(currentTranslation + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setTimeLeft(25);
      } else {
        setGameComplete(true);
      }
    }, 2500);
  };

  const resetGame = () => {
    setCurrentTranslation(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameComplete(false);
    setTimeLeft(25);
  };

  if (gameComplete) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md w-full text-center">
          <div className="text-6xl mb-4">🌍</div>
          <h2 className="text-2xl font-bold text-white mb-4">Translation Complete!</h2>
          <div className="text-4xl font-bold text-yellow-400 mb-4">{score} Points</div>
          <p className="text-white/60 mb-6">
            You mastered {translations.length} cultural emoji meanings!
          </p>
          <div className="flex gap-3">
            <button
              onClick={resetGame}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Play Again
            </button>
            <button
              onClick={() => {
                onComplete(score);
                onClose();
              }}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors"
            >
              Claim Reward
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentTranslationData = translations[currentTranslation];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-lg w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Language Translation</h2>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        <div className="text-center mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/60">Translation {currentTranslation + 1}/{translations.length}</span>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-bold">{score}</span>
            </div>
          </div>
          
          <div className="bg-white/10 rounded-lg p-6 mb-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Globe className="w-6 h-6 text-blue-400" />
              <span className="text-blue-400">{currentTranslationData.language}</span>
              {currentTranslationData.cultural && (
                <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-full">
                  Cultural
                </span>
              )}
            </div>
            <div className="text-6xl mb-4">{currentTranslationData.emoji}</div>
            <div className="text-white/60 text-sm">What does this emoji mean in this context?</div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <span className={`text-xs px-2 py-1 rounded-full ${
              currentTranslationData.difficulty === 'Easy' ? 'bg-green-400/20 text-green-400' :
              currentTranslationData.difficulty === 'Medium' ? 'bg-yellow-400/20 text-yellow-400' :
              'bg-red-400/20 text-red-400'
            }`}>
              {currentTranslationData.difficulty}
            </span>
            <div className="text-white/60">⏱️ {timeLeft}s</div>
          </div>

          <div className="w-full bg-white/20 rounded-full h-2 mb-6">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${(timeLeft / 25) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-3">
          {currentTranslationData.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !showResult && handleAnswer(option)}
              disabled={showResult}
              className={`w-full p-3 rounded-lg border transition-all duration-200 text-left ${
                showResult
                  ? option === currentTranslationData.meaning
                    ? 'bg-green-500/20 border-green-500 text-green-400'
                    : option === selectedAnswer
                    ? 'bg-red-500/20 border-red-500 text-red-400'
                    : 'bg-white/5 border-white/10 text-white/60'
                  : 'bg-white/10 border-white/20 hover:bg-white/20 text-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {showResult && option === currentTranslationData.meaning && (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                )}
                {showResult && option === selectedAnswer && option !== currentTranslationData.meaning && (
                  <XCircle className="w-5 h-5 text-red-400" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmojiLanguageTranslation;
