"use client"

import type React from "react"
import { useState } from "react"
import { Gamepad2, Star, Trophy, Brain, Zap, Target, Flame } from "lucide-react"
import EmojiCipher from "../components/minigames/EmojiCipher"
import EmojiEquationSolver from "../components/minigames/EmojiEquationSolver"
import EmojiLogicGrid from "../components/minigames/EmojiLogicGrid"
import EmojiSequencePuzzle from "../components/minigames/EmojiSequencePuzzle"
import EmojiMirrorFlip from "../components/minigames/EmojiMirrorFlip"
import EmojiChatDecryption from "../components/minigames/EmojiChatDecryption"
import EmojiMemoryGame from "../components/minigames/EmojiMemoryGame"
import EmojiRiddles from "../components/minigames/EmojiRiddles"
import EmojiAssociation from "../components/minigames/EmojiAssociation"
import EmojiPatternRecognition from "../components/minigames/EmojiPatternRecognition"
import EmojiTrivia from "../components/minigames/EmojiTrivia"
import EmojiBingo from "../components/minigames/EmojiBingo"
import EmojiPictionary from "../components/minigames/EmojiPictionary"
import EmojiCharades from "../components/minigames/EmojiCharades"
import EmojiStoryTelling from "../components/minigames/EmojiStoryTelling"
import EmojiWordChain from "../components/minigames/EmojiWordChain"
import EmojiScavengerHunt from "../components/minigames/EmojiScavengerHunt"
import EmojiCrossword from "../components/minigames/EmojiCrossword"
import EmojiCreativityChallenge from "../components/minigames/EmojiCreativityChallenge"
import EmojiEscapeRoom from "../components/minigames/EmojiEscapeRoom"
import EmojiLanguageTranslation from "../components/minigames/EmojiLanguageTranslation"

interface MiniGamesPageProps {
  onEarnCoins: (amount: number) => void
}

const MiniGamesPage: React.FC<MiniGamesPageProps> = ({ onEarnCoins }) => {
  const [activeGame, setActiveGame] = useState<string | null>(null)
  const [selectedDifficulty, setSelectedDifficulty] = useState<"all" | "Easy" | "Medium" | "Hard">("all")

  const games = [
    // Easy Games (200-260 points)
    {
      id: 1,
      title: "Emoji Memory Game",
      description: "Classic memory matching with emojis",
      icon: "🧠",
      difficulty: "Easy",
      reward: 200,
      component: "EmojiMemoryGame",
      status: "available",
      category: "Memory",
      estimatedTime: "2-3 min",
    },
    {
      id: 2,
      title: "Emoji Association",
      description: "Connect related emojis quickly",
      icon: "🔗",
      difficulty: "Easy",
      reward: 220,
      component: "EmojiAssociation",
      status: "available",
      category: "Logic",
      estimatedTime: "2-3 min",
    },
    {
      id: 3,
      title: "Emoji Trivia",
      description: "Answer questions with emoji responses",
      icon: "🧠",
      difficulty: "Easy",
      reward: 240,
      component: "EmojiTrivia",
      status: "available",
      category: "Knowledge",
      estimatedTime: "3-4 min",
    },
    {
      id: 4,
      title: "Emoji Bingo",
      description: "Mark off emojis as they're called",
      icon: "🎯",
      difficulty: "Easy",
      reward: 260,
      component: "EmojiBingo",
      status: "available",
      category: "Luck",
      estimatedTime: "4-5 min",
    },
    {
      id: 5,
      title: "Emoji Scavenger Hunt",
      description: "Find hidden emojis in the collection",
      icon: "🔍",
      difficulty: "Easy",
      reward: 250,
      component: "EmojiScavengerHunt",
      status: "available",
      category: "Search",
      estimatedTime: "3-4 min",
    },
    {
      id: 22,
      title: "Emoji Matching Pairs",
      description: "Quick match similar emoji categories",
      icon: "👯",
      difficulty: "Easy",
      reward: 210,
      component: "EmojiMatchingPairs",
      status: "available",
      category: "Speed",
      estimatedTime: "2-3 min",
    },
    {
      id: 23,
      title: "Emoji Color Sort",
      description: "Sort emojis by color themes",
      icon: "🌈",
      difficulty: "Easy",
      reward: 230,
      component: "EmojiColorSort",
      status: "available",
      category: "Sorting",
      estimatedTime: "3-4 min",
    },
    {
      id: 24,
      title: "Emoji Quick Tap",
      description: "Tap the correct emoji as fast as you can",
      icon: "⚡",
      difficulty: "Easy",
      reward: 200,
      component: "EmojiQuickTap",
      status: "available",
      category: "Reflex",
      estimatedTime: "2-3 min",
    },
    {
      id: 25,
      title: "Emoji Size Sort",
      description: "Arrange emojis from smallest to largest",
      icon: "📏",
      difficulty: "Easy",
      reward: 240,
      component: "EmojiSizeSort",
      status: "available",
      category: "Logic",
      estimatedTime: "3-4 min",
    },
    {
      id: 26,
      title: "Emoji Simple Math",
      description: "Basic addition and subtraction with emojis",
      icon: "➕",
      difficulty: "Easy",
      reward: 250,
      component: "EmojiSimpleMath",
      status: "available",
      category: "Math",
      estimatedTime: "3-4 min",
    },

    // Medium Games (280-380 points)
    {
      id: 6,
      title: "Emoji Cipher",
      description: "Decode secret messages using emoji alphabet",
      icon: "🔐",
      difficulty: "Medium",
      reward: 280,
      component: "EmojiCipher",
      status: "available",
      category: "Puzzle",
      estimatedTime: "4-6 min",
    },
    {
      id: 7,
      title: "Emoji Riddles",
      description: "Solve challenging emoji puzzles",
      icon: "🧩",
      difficulty: "Medium",
      reward: 300,
      component: "EmojiRiddles",
      status: "available",
      category: "Logic",
      estimatedTime: "5-7 min",
    },
    {
      id: 8,
      title: "Emoji Sequence Puzzle",
      description: "Find hidden patterns in emoji sequences",
      icon: "🔢",
      difficulty: "Medium",
      reward: 320,
      component: "EmojiSequencePuzzle",
      status: "available",
      category: "Pattern",
      estimatedTime: "4-6 min",
    },
    {
      id: 9,
      title: "Emoji Pattern Recognition",
      description: "Identify emoji sequences and patterns",
      icon: "🎲",
      difficulty: "Medium",
      reward: 340,
      component: "EmojiPatternRecognition",
      status: "available",
      category: "Pattern",
      estimatedTime: "5-7 min",
    },
    {
      id: 10,
      title: "Emoji Pictionary",
      description: "Draw with emojis to represent words",
      icon: "🎨",
      difficulty: "Medium",
      reward: 320,
      component: "EmojiPictionary",
      status: "available",
      category: "Creative",
      estimatedTime: "6-8 min",
    },
    {
      id: 11,
      title: "Emoji Charades",
      description: "Act out emoji words and phrases",
      icon: "🎭",
      difficulty: "Medium",
      reward: 300,
      component: "EmojiCharades",
      status: "available",
      category: "Performance",
      estimatedTime: "7-9 min",
    },
    {
      id: 12,
      title: "Emoji Word Chain",
      description: "Create chains of related words",
      icon: "⛓️",
      difficulty: "Medium",
      reward: 360,
      component: "EmojiWordChain",
      status: "available",
      category: "Word",
      estimatedTime: "5-7 min",
    },
    {
      id: 13,
      title: "Emoji Language Translation",
      description: "Understand cultural emoji meanings",
      icon: "🌍",
      difficulty: "Medium",
      reward: 380,
      component: "EmojiLanguageTranslation",
      status: "available",
      category: "Cultural",
      estimatedTime: "4-6 min",
    },
    {
      id: 27,
      title: "Emoji Story Builder",
      description: "Create coherent stories using emoji prompts",
      icon: "📖",
      difficulty: "Medium",
      reward: 350,
      component: "EmojiStoryBuilder",
      status: "available",
      category: "Creative",
      estimatedTime: "6-8 min",
    },
    {
      id: 28,
      title: "Emoji Maze Navigator",
      description: "Navigate through emoji-based mazes",
      icon: "🗺️",
      difficulty: "Medium",
      reward: 330,
      component: "EmojiMazeNavigator",
      status: "available",
      category: "Navigation",
      estimatedTime: "5-7 min",
    },

    // Hard Games (400-500 points)
    {
      id: 14,
      title: "Emoji Equation Solver",
      description: "Solve mathematical puzzles with emoji variables",
      icon: "🧮",
      difficulty: "Hard",
      reward: 400,
      component: "EmojiEquationSolver",
      status: "available",
      category: "Math",
      estimatedTime: "8-12 min",
    },
    {
      id: 15,
      title: "Emoji Logic Grid",
      description: "Use deductive reasoning to solve logic puzzles",
      icon: "🎯",
      difficulty: "Hard",
      reward: 420,
      component: "EmojiLogicGrid",
      status: "available",
      category: "Logic",
      estimatedTime: "10-15 min",
    },
    {
      id: 16,
      title: "Emoji Mirror Flip",
      description: "Rotate and flip emojis to match patterns",
      icon: "🪞",
      difficulty: "Hard",
      reward: 440,
      component: "EmojiMirrorFlip",
      status: "available",
      category: "Spatial",
      estimatedTime: "6-10 min",
    },
    {
      id: 17,
      title: "Emoji Chat Decryption",
      description: "Decode emoji conversations and idioms",
      icon: "💬",
      difficulty: "Hard",
      reward: 460,
      component: "EmojiChatDecryption",
      status: "available",
      category: "Language",
      estimatedTime: "8-12 min",
    },
    {
      id: 18,
      title: "Emoji Storytelling",
      description: "Create stories using emoji prompts",
      icon: "📚",
      difficulty: "Hard",
      reward: 420,
      component: "EmojiStoryTelling",
      status: "available",
      category: "Creative",
      estimatedTime: "10-15 min",
    },
    {
      id: 19,
      title: "Emoji Crossword",
      description: "Solve crossword puzzles with emoji clues",
      icon: "📝",
      difficulty: "Hard",
      reward: 440,
      component: "EmojiCrossword",
      status: "available",
      category: "Word",
      estimatedTime: "12-18 min",
    },
    {
      id: 20,
      title: "Emoji Creativity Challenge",
      description: "Express creativity through emoji art",
      icon: "✨",
      difficulty: "Hard",
      reward: 480,
      component: "EmojiCreativityChallenge",
      status: "available",
      category: "Creative",
      estimatedTime: "10-15 min",
    },
    {
      id: 21,
      title: "Emoji Escape Room",
      description: "Solve layered puzzles to escape emoji rooms",
      icon: "🔥",
      difficulty: "Hard",
      reward: 500,
      component: "EmojiEscapeRoom",
      status: "available",
      category: "Adventure",
      estimatedTime: "15-20 min",
    },
    {
      id: 29,
      title: "Emoji Master Cipher",
      description: "Decode complex multi-layer emoji encryption",
      icon: "🔒",
      difficulty: "Hard",
      reward: 490,
      component: "EmojiMasterCipher",
      status: "available",
      category: "Cryptography",
      estimatedTime: "12-18 min",
    },
    {
      id: 30,
      title: "Emoji Grand Strategy",
      description: "Plan and execute complex emoji battle tactics",
      icon: "⚔️",
      difficulty: "Hard",
      reward: 500,
      component: "EmojiGrandStrategy",
      status: "available",
      category: "Strategy",
      estimatedTime: "15-20 min",
    },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "from-green-400 to-green-600"
      case "Medium":
        return "from-yellow-400 to-orange-500"
      case "Hard":
        return "from-red-400 to-red-600"
      default:
        return "from-gray-400 to-gray-600"
    }
  }

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return <Zap className="w-4 h-4" />
      case "Medium":
        return <Target className="w-4 h-4" />
      case "Hard":
        return <Flame className="w-4 h-4" />
      default:
        return <Star className="w-4 h-4" />
    }
  }

  const handleGameSelect = (game: any) => {
    if (game.component && game.status === "available") {
      setActiveGame(game.component)
    } else {
      alert(`${game.title} is coming soon! This advanced puzzle game is currently in development.`)
    }
  }

  const handleGameComplete = (score: number) => {
    onEarnCoins(score)
    setActiveGame(null)
  }

  const handleGameClose = () => {
    setActiveGame(null)
  }

  const filteredGames =
    selectedDifficulty === "all" ? games : games.filter((game) => game.difficulty === selectedDifficulty)

  const availableGames = filteredGames.filter((game) => game.status === "available")
  const easyGames = games.filter((game) => game.difficulty === "Easy" && game.status === "available")
  const mediumGames = games.filter((game) => game.difficulty === "Medium" && game.status === "available")
  const hardGames = games.filter((game) => game.difficulty === "Hard" && game.status === "available")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-2xl p-6 border border-white/20 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Emoji Puzzle Arena</h1>
            <p className="text-white/80">Challenge your mind with 30 brain-bending emoji games!</p>
          </div>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-green-400">{easyGames.length}</div>
            <div className="text-xs text-white/60">Easy Games</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-yellow-400">{mediumGames.length}</div>
            <div className="text-xs text-white/60">Medium Games</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-red-400">{hardGames.length}</div>
            <div className="text-xs text-white/60">Hard Games</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-purple-400">{games.length}</div>
            <div className="text-xs text-white/60">Total Games</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-yellow-400">500</div>
            <div className="text-xs text-white/60">Max Reward</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-blue-400">Expert</div>
            <div className="text-xs text-white/60">Challenge</div>
          </div>
        </div>
      </div>

      {/* Difficulty Filter */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: "all", name: "All Games", emoji: "🎮", color: "from-purple-500 to-pink-500" },
            { id: "Easy", name: "Easy", emoji: "🟢", color: "from-green-500 to-emerald-500" },
            { id: "Medium", name: "Medium", emoji: "🟡", color: "from-yellow-500 to-orange-500" },
            { id: "Hard", name: "Hard", emoji: "🔴", color: "from-red-500 to-red-600" },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedDifficulty(filter.id as any)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 ${
                selectedDifficulty === filter.id
                  ? `bg-gradient-to-r ${filter.color} text-white shadow-lg scale-105`
                  : "bg-white/10 text-white/60 hover:bg-white/20 hover:scale-105"
              }`}
            >
              <span className="text-xl">{filter.emoji}</span>
              <span className="text-xs font-bold">{filter.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Games Grid */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-purple-400" />
            {selectedDifficulty === "all" ? "All Puzzle Games" : `${selectedDifficulty} Games`}
          </h2>
          <div className="text-white/60">{availableGames.length} games available</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {availableGames.map((game) => (
            <div
              key={game.id}
              className={`bg-gradient-to-br ${getDifficultyColor(game.difficulty)} rounded-xl p-1 border border-white/20 hover:scale-105 transition-all duration-300 cursor-pointer group shadow-xl`}
              onClick={() => handleGameSelect(game)}
            >
              <div className="bg-black/40 backdrop-blur-sm rounded-lg p-4 h-full">
                <div className="text-center mb-3">
                  <div className="text-4xl mb-2">{game.icon}</div>
                  <h3 className="font-bold text-white group-hover:text-yellow-300 transition-colors text-sm mb-1">
                    {game.title}
                  </h3>
                  <span className="text-xs text-white/60">{game.category}</span>
                </div>

                <p className="text-xs text-white/70 mb-3 text-center line-clamp-2">{game.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-gradient-to-r ${getDifficultyColor(game.difficulty)} text-white`}
                    >
                      {getDifficultyIcon(game.difficulty)}
                      <span>{game.difficulty}</span>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star className="w-3 h-3" />
                      <span className="text-xs font-bold">{game.reward}</span>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-xs text-white/60 mb-1">⏱️ {game.estimatedTime}</div>
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">Play Now</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Game Statistics */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-6 border border-white/20 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-400" />
          Puzzle Challenge Statistics
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-purple-400">{games.length}</div>
            <div className="text-xs text-white/60">Total Puzzles</div>
          </div>

          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-green-400">{availableGames.length}</div>
            <div className="text-xs text-white/60">Available Now</div>
          </div>

          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-red-400">Expert</div>
            <div className="text-xs text-white/60">Difficulty</div>
          </div>

          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-yellow-400">500</div>
            <div className="text-xs text-white/60">Max Reward</div>
          </div>
        </div>
      </div>

      {/* Active Game Components */}
      {activeGame === "EmojiCipher" && <EmojiCipher onComplete={handleGameComplete} onClose={handleGameClose} />}
      {activeGame === "EmojiEquationSolver" && (
        <EmojiEquationSolver onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiLogicGrid" && <EmojiLogicGrid onComplete={handleGameComplete} onClose={handleGameClose} />}
      {activeGame === "EmojiSequencePuzzle" && (
        <EmojiSequencePuzzle onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiMirrorFlip" && (
        <EmojiMirrorFlip onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiChatDecryption" && (
        <EmojiChatDecryption onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiMemoryGame" && (
        <EmojiMemoryGame onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiRiddles" && <EmojiRiddles onComplete={handleGameComplete} onClose={handleGameClose} />}
      {activeGame === "EmojiAssociation" && (
        <EmojiAssociation onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiPatternRecognition" && (
        <EmojiPatternRecognition onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiTrivia" && <EmojiTrivia onComplete={handleGameComplete} onClose={handleGameClose} />}
      {activeGame === "EmojiBingo" && <EmojiBingo onComplete={handleGameComplete} onClose={handleGameClose} />}
      {activeGame === "EmojiPictionary" && (
        <EmojiPictionary onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiCharades" && <EmojiCharades onComplete={handleGameComplete} onClose={handleGameClose} />}
      {activeGame === "EmojiStoryTelling" && (
        <EmojiStoryTelling onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiWordChain" && <EmojiWordChain onComplete={handleGameComplete} onClose={handleGameClose} />}
      {activeGame === "EmojiScavengerHunt" && (
        <EmojiScavengerHunt onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiCrossword" && <EmojiCrossword onComplete={handleGameComplete} onClose={handleGameClose} />}
      {activeGame === "EmojiCreativityChallenge" && (
        <EmojiCreativityChallenge onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiEscapeRoom" && (
        <EmojiEscapeRoom onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiLanguageTranslation" && (
        <EmojiLanguageTranslation onComplete={handleGameComplete} onClose={handleGameClose} />
      )}
      {activeGame === "EmojiMatchingPairs" && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md w-full text-center">
            <div className="text-6xl mb-4">👯</div>
            <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
            <p className="text-white/60 mb-6">Emoji Matching Pairs is being developed</p>
            <button
              onClick={handleGameClose}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {activeGame === "EmojiColorSort" && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md w-full text-center">
            <div className="text-6xl mb-4">🌈</div>
            <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
            <p className="text-white/60 mb-6">Emoji Color Sort is being developed</p>
            <button
              onClick={handleGameClose}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {activeGame === "EmojiQuickTap" && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md w-full text-center">
            <div className="text-6xl mb-4">⚡</div>
            <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
            <p className="text-white/60 mb-6">Emoji Quick Tap is being developed</p>
            <button
              onClick={handleGameClose}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {activeGame === "EmojiSizeSort" && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md w-full text-center">
            <div className="text-6xl mb-4">📏</div>
            <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
            <p className="text-white/60 mb-6">Emoji Size Sort is being developed</p>
            <button
              onClick={handleGameClose}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {activeGame === "EmojiSimpleMath" && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md w-full text-center">
            <div className="text-6xl mb-4">➕</div>
            <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
            <p className="text-white/60 mb-6">Emoji Simple Math is being developed</p>
            <button
              onClick={handleGameClose}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {activeGame === "EmojiStoryBuilder" && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md w-full text-center">
            <div className="text-6xl mb-4">📖</div>
            <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
            <p className="text-white/60 mb-6">Emoji Story Builder is being developed</p>
            <button
              onClick={handleGameClose}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {activeGame === "EmojiMazeNavigator" && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md w-full text-center">
            <div className="text-6xl mb-4">🗺️</div>
            <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
            <p className="text-white/60 mb-6">Emoji Maze Navigator is being developed</p>
            <button
              onClick={handleGameClose}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {activeGame === "EmojiMasterCipher" && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md w-full text-center">
            <div className="text-6xl mb-4">🔒</div>
            <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
            <p className="text-white/60 mb-6">Emoji Master Cipher is being developed</p>
            <button
              onClick={handleGameClose}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {activeGame === "EmojiGrandStrategy" && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 max-w-md w-full text-center">
            <div className="text-6xl mb-4">⚔️</div>
            <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
            <p className="text-white/60 mb-6">Emoji Grand Strategy is being developed</p>
            <button
              onClick={handleGameClose}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default MiniGamesPage
