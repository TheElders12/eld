"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Trophy, Shuffle, Calendar, Target, Crown, Sparkles } from "lucide-react"

interface Card {
  id: string
  name: string
  emoji: string
  baseProfit: number
  baseCost: number
  level: number
  maxLevel: number
  category: string
  unlockRequirement?: {
    cardId: string
    level: number
  }
  description: string
  rarity: "Common" | "Rare" | "Epic" | "Legendary" | "Mythic"
  abilities?: {
    passive?: string
    active?: string
    triggered?: string
  }
  experience?: number
  powerLevel?: number
  cooldown?: number
  lastUsed?: number
}

interface Collection {
  name: string
  cards: string[]
  bonus: string
  completed: boolean
  reward: number
}

interface FusionRecipe {
  id: string
  name: string
  emoji: string
  ingredients: string[]
  cost: number
  successRate: number
  rarity: "Epic" | "Legendary" | "Mythic"
  description: string
  resultCard?: Card
  cooldown?: number
  maxAttempts?: number
}

interface FusionAttempt {
  id: string
  recipeId: string
  timestamp: number
  success: boolean
  cost: number
  resultCard?: string
}

interface FusionStats {
  totalAttempts: number
  successfulFusions: number
  totalSpent: number
  cardsCreated: string[]
  lastAttempt?: number
}

interface CardsPageProps {
  coins: number
  cards: Card[]
  onPurchaseCard: (cardId: string) => void
  onUpgradeCard: (cardId: string) => void
}

const CardsPage: React.FC<CardsPageProps> = ({ coins, cards, onPurchaseCard, onUpgradeCard }) => {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [userCards, setUserCards] = useState<Card[]>([])
  const [currentView, setCurrentView] = useState<"cards" | "collections" | "fusion" | "market" | "events">("cards")
  const [dailyFusions, setDailyFusions] = useState<FusionRecipe[]>([])
  const [selectedCard, setSelectedCard] = useState<Card | null>(null)
  const [showCardModal, setShowCardModal] = useState(false)
  const [collections, setCollections] = useState<Collection[]>([])
  const [fusionHistory, setFusionHistory] = useState<FusionAttempt[]>([])
  const [fusionStats, setFusionStats] = useState<FusionStats>({
    totalAttempts: 0,
    successfulFusions: 0,
    totalSpent: 0,
    cardsCreated: [],
  })
  const [fusionInProgress, setFusionInProgress] = useState<string | null>(null)
  const [fusionResult, setFusionResult] = useState<{ success: boolean; card?: Card; message: string } | null>(null)

  const [activeAbilities, setActiveAbilities] = useState<{ [key: string]: { endTime: number; multiplier: number } }>({})
  const [abilityEffects, setAbilityEffects] = useState<{ [key: string]: any }>({})

  const [abilityStatus, setAbilityStatus] = useState<{
    [key: string]: { status: string; timeLeft?: number; multiplier?: number }
  }>({})

  const categories = [
    { id: "all", name: "All", emoji: "🃏", color: "from-purple-500 to-pink-500" },
    { id: "business", name: "Business", emoji: "💼", color: "from-blue-500 to-cyan-500" },
    { id: "tech", name: "Tech", emoji: "💻", color: "from-green-500 to-emerald-500" },
    { id: "entertainment", name: "Fun", emoji: "🎬", color: "from-red-500 to-orange-500" },
    { id: "food", name: "Food", emoji: "🍕", color: "from-yellow-500 to-amber-500" },
    { id: "transport", name: "Transport", emoji: "🚗", color: "from-indigo-500 to-purple-500" },
    { id: "special", name: "Special", emoji: "⭐", color: "from-pink-500 to-rose-500" },
  ]

  // Hamster Kombat inspired card data
  const allCards: Card[] = [
    // Business Empire Cards (Common - Rare)
    {
      id: "coffee-shop",
      name: "Coffee Shop",
      emoji: "☕",
      baseProfit: 126,
      baseCost: 1000,
      level: 0,
      maxLevel: 25,
      category: "business",
      description: "Cozy neighborhood coffee shop",
      rarity: "Common",
      abilities: { passive: "Morning Rush: +20% profit 6-10 AM" },
      experience: 0,
      powerLevel: 1,
    },
    {
      id: "pizza-delivery",
      name: "Pizza Delivery",
      emoji: "🍕",
      baseProfit: 234,
      baseCost: 2500,
      level: 0,
      maxLevel: 25,
      category: "food",
      description: "Fast pizza delivery service",
      rarity: "Common",
      abilities: { passive: "Lunch Rush: +15% profit every 4 hours" },
      experience: 0,
      powerLevel: 2,
    },
    {
      id: "taxi-service",
      name: "City Taxi",
      emoji: "🚕",
      baseProfit: 468,
      baseCost: 5000,
      level: 0,
      maxLevel: 25,
      category: "transport",
      description: "Urban taxi service network",
      rarity: "Common",
      abilities: { active: "Rush Hour: 2x profit for 10 min (1h cooldown)" },
      experience: 0,
      powerLevel: 3,
      cooldown: 3600000,
    },
    {
      id: "flower-shop",
      name: "Flower Shop",
      emoji: "🌸",
      baseProfit: 312,
      baseCost: 3500,
      level: 0,
      maxLevel: 25,
      category: "business",
      description: "Beautiful flower boutique",
      rarity: "Common",
      abilities: { passive: "Valentine Boost: +50% profit on special days" },
      experience: 0,
      powerLevel: 2,
    },
    {
      id: "bakery",
      name: "Artisan Bakery",
      emoji: "🥖",
      baseProfit: 567,
      baseCost: 7500,
      level: 0,
      maxLevel: 25,
      category: "food",
      description: "Fresh bread and pastries daily",
      rarity: "Rare",
      abilities: { passive: "Fresh Daily: +10% profit per food card owned" },
      experience: 0,
      powerLevel: 4,
    },
    {
      id: "bookstore",
      name: "Bookstore",
      emoji: "📚",
      baseProfit: 189,
      baseCost: 1800,
      level: 0,
      maxLevel: 25,
      category: "business",
      description: "Cozy independent bookstore",
      rarity: "Common",
      abilities: { passive: "Knowledge Bonus: +5% profit per business card" },
      experience: 0,
      powerLevel: 1,
    },
    {
      id: "ice-cream-truck",
      name: "Ice Cream Truck",
      emoji: "🍦",
      baseProfit: 298,
      baseCost: 2800,
      level: 0,
      maxLevel: 25,
      category: "food",
      description: "Mobile ice cream vendor",
      rarity: "Common",
      abilities: { passive: "Summer Boost: +30% profit in hot weather" },
      experience: 0,
      powerLevel: 2,
    },
    {
      id: "laundromat",
      name: "Laundromat",
      emoji: "🧺",
      baseProfit: 156,
      baseCost: 1500,
      level: 0,
      maxLevel: 25,
      category: "business",
      description: "Self-service laundry facility",
      rarity: "Common",
      abilities: { passive: "Steady Income: +10% profit every hour" },
      experience: 0,
      powerLevel: 1,
    },
    {
      id: "pet-grooming",
      name: "Pet Grooming",
      emoji: "🐕",
      baseProfit: 345,
      baseCost: 4000,
      level: 0,
      maxLevel: 25,
      category: "business",
      description: "Professional pet grooming salon",
      rarity: "Common",
      abilities: { passive: "Pet Love: +25% profit on weekends" },
      experience: 0,
      powerLevel: 3,
    },
    {
      id: "food-truck",
      name: "Gourmet Food Truck",
      emoji: "🚚",
      baseProfit: 423,
      baseCost: 4500,
      level: 0,
      maxLevel: 25,
      category: "food",
      description: "Mobile gourmet kitchen",
      rarity: "Common",
      abilities: { active: "Festival Rush: 3x profit for 15 min (2h cooldown)" },
      experience: 0,
      powerLevel: 3,
      cooldown: 7200000,
    },
    {
      id: "bike-shop",
      name: "Bike Shop",
      emoji: "🚴",
      baseProfit: 267,
      baseCost: 3200,
      level: 0,
      maxLevel: 25,
      category: "transport",
      description: "Bicycle sales and repair shop",
      rarity: "Common",
      abilities: { passive: "Eco Friendly: +15% profit per transport card" },
      experience: 0,
      powerLevel: 2,
    },
    {
      id: "barbershop",
      name: "Classic Barbershop",
      emoji: "💈",
      baseProfit: 234,
      baseCost: 2200,
      level: 0,
      maxLevel: 25,
      category: "business",
      description: "Traditional barbershop experience",
      rarity: "Common",
      abilities: { passive: "Regular Customers: +20% profit consistency" },
      experience: 0,
      powerLevel: 2,
    },
    {
      id: "juice-bar",
      name: "Fresh Juice Bar",
      emoji: "🥤",
      baseProfit: 312,
      baseCost: 3800,
      level: 0,
      maxLevel: 25,
      category: "food",
      description: "Healthy fresh juice and smoothies",
      rarity: "Common",
      abilities: { passive: "Health Trend: +35% profit in morning hours" },
      experience: 0,
      powerLevel: 2,
    },
    {
      id: "car-wash",
      name: "Auto Car Wash",
      emoji: "🚿",
      baseProfit: 389,
      baseCost: 4200,
      level: 0,
      maxLevel: 25,
      category: "transport",
      description: "Automated car washing service",
      rarity: "Common",
      abilities: { active: "Shine Time: 2.5x profit for 20 min (90min cooldown)" },
      experience: 0,
      powerLevel: 3,
      cooldown: 5400000,
    },
    {
      id: "yoga-studio",
      name: "Zen Yoga Studio",
      emoji: "🧘",
      baseProfit: 445,
      baseCost: 5200,
      level: 0,
      maxLevel: 25,
      category: "business",
      description: "Peaceful yoga and meditation center",
      rarity: "Common",
      abilities: { passive: "Inner Peace: +40% profit during calm hours" },
      experience: 0,
      powerLevel: 3,
    },
    {
      id: "donut-shop",
      name: "Donut Paradise",
      emoji: "🍩",
      baseProfit: 278,
      baseCost: 2900,
      level: 0,
      maxLevel: 25,
      category: "food",
      description: "Artisanal donut shop",
      rarity: "Common",
      abilities: { passive: "Sweet Tooth: +25% profit from food cards" },
      experience: 0,
      powerLevel: 2,
    },
    {
      id: "scooter-rental",
      name: "E-Scooter Rental",
      emoji: "🛴",
      baseProfit: 356,
      baseCost: 3900,
      level: 0,
      maxLevel: 25,
      category: "transport",
      description: "Electric scooter sharing service",
      rarity: "Common",
      abilities: { passive: "Urban Mobility: +20% profit in city areas" },
      experience: 0,
      powerLevel: 3,
    },
    {
      id: "art-gallery",
      name: "Local Art Gallery",
      emoji: "🎨",
      baseProfit: 467,
      baseCost: 5800,
      level: 0,
      maxLevel: 25,
      category: "entertainment",
      description: "Contemporary art exhibition space",
      rarity: "Common",
      abilities: { passive: "Cultural Value: +30% profit from creative cards" },
      experience: 0,
      powerLevel: 3,
    },
    {
      id: "music-store",
      name: "Music Instrument Store",
      emoji: "🎸",
      baseProfit: 389,
      baseCost: 4600,
      level: 0,
      maxLevel: 25,
      category: "entertainment",
      description: "Musical instruments and accessories",
      rarity: "Common",
      abilities: { passive: "Harmony: +15% profit per entertainment card" },
      experience: 0,
      powerLevel: 3,
    },
    {
      id: "board-game-cafe",
      name: "Board Game Café",
      emoji: "🎲",
      baseProfit: 423,
      baseCost: 4800,
      level: 0,
      maxLevel: 25,
      category: "entertainment",
      description: "Gaming café with premium coffee",
      rarity: "Common",
      abilities: { active: "Game Night: 4x profit for 45 min (3h cooldown)" },
      experience: 0,
      powerLevel: 3,
      cooldown: 10800000,
    },

    // Tech Revolution Cards (Rare - Epic)
    {
      id: "smartphone-factory",
      name: "Smartphone Factory",
      emoji: "📱",
      baseProfit: 1250,
      baseCost: 15000,
      level: 0,
      maxLevel: 25,
      category: "tech",
      description: "Cutting-edge smartphone manufacturing",
      rarity: "Rare",
      unlockRequirement: { cardId: "coffee-shop", level: 5 },
      abilities: { passive: "Innovation: +5% profit per tech card owned" },
      experience: 0,
      powerLevel: 8,
    },
    {
      id: "gaming-pc",
      name: "Gaming PC Store",
      emoji: "🖥️",
      baseProfit: 2340,
      baseCost: 25000,
      level: 0,
      maxLevel: 25,
      category: "tech",
      description: "High-performance gaming computers",
      rarity: "Rare",
      unlockRequirement: { cardId: "smartphone-factory", level: 3 },
      abilities: { triggered: "Gaming Synergy: +25% when 3+ tech cards owned" },
      experience: 0,
      powerLevel: 12,
    },
    {
      id: "ai-datacenter",
      name: "AI Data Center",
      emoji: "🤖",
      baseProfit: 4680,
      baseCost: 50000,
      level: 0,
      maxLevel: 20,
      category: "tech",
      description: "Advanced AI processing facility",
      rarity: "Epic",
      unlockRequirement: { cardId: "gaming-pc", level: 10 },
      abilities: {
        passive: "Machine Learning: +100% profit from all tech cards",
        active: "AI Boost: 5x profit for 30 min (4h cooldown)",
      },
      experience: 0,
      powerLevel: 25,
      cooldown: 14400000,
    },
    {
      id: "drone-delivery",
      name: "Drone Delivery Network",
      emoji: "🚁",
      baseProfit: 1890,
      baseCost: 18000,
      level: 0,
      maxLevel: 25,
      category: "tech",
      description: "Automated drone delivery service",
      rarity: "Rare",
      unlockRequirement: { cardId: "smartphone-factory", level: 8 },
      abilities: { passive: "Sky Network: +50% profit from transport cards" },
      experience: 0,
      powerLevel: 10,
    },
    {
      id: "vr-arcade",
      name: "VR Gaming Center",
      emoji: "🥽",
      baseProfit: 2780,
      baseCost: 32000,
      level: 0,
      maxLevel: 25,
      category: "tech",
      description: "Virtual reality gaming experience",
      rarity: "Rare",
      unlockRequirement: { cardId: "gaming-pc", level: 5 },
      abilities: { active: "Virtual Rush: 6x profit for 25 min (2.5h cooldown)" },
      experience: 0,
      powerLevel: 15,
      cooldown: 9000000,
    },
    {
      id: "crypto-mining",
      name: "Crypto Mining Farm",
      emoji: "⛏️",
      baseProfit: 3450,
      baseCost: 45000,
      level: 0,
      maxLevel: 20,
      category: "tech",
      description: "Cryptocurrency mining operation",
      rarity: "Rare",
      unlockRequirement: { cardId: "ai-datacenter", level: 3 },
      abilities: { passive: "Digital Gold: +75% profit during market peaks" },
      experience: 0,
      powerLevel: 18,
    },
    {
      id: "smart-home",
      name: "Smart Home Systems",
      emoji: "🏠",
      baseProfit: 1567,
      baseCost: 16500,
      level: 0,
      maxLevel: 25,
      category: "tech",
      description: "IoT home automation solutions",
      rarity: "Rare",
      unlockRequirement: { cardId: "smartphone-factory", level: 12 },
      abilities: { passive: "Connected Living: +30% profit per tech card" },
      experience: 0,
      powerLevel: 9,
    },
    {
      id: "solar-farm",
      name: "Solar Energy Farm",
      emoji: "☀️",
      baseProfit: 2890,
      baseCost: 38000,
      level: 0,
      maxLevel: 20,
      category: "tech",
      description: "Renewable solar power generation",
      rarity: "Rare",
      unlockRequirement: { cardId: "smart-home", level: 8 },
      abilities: { passive: "Green Energy: +100% profit during daylight hours" },
      experience: 0,
      powerLevel: 16,
    },
    {
      id: "robotics-lab",
      name: "Robotics Laboratory",
      emoji: "🦾",
      baseProfit: 4120,
      baseCost: 52000,
      level: 0,
      maxLevel: 20,
      category: "tech",
      description: "Advanced robotics research facility",
      rarity: "Rare",
      unlockRequirement: { cardId: "ai-datacenter", level: 5 },
      abilities: { active: "Robot Army: 8x profit for 40 min (5h cooldown)" },
      experience: 0,
      powerLevel: 22,
      cooldown: 18000000,
    },
    {
      id: "satellite-network",
      name: "Satellite Internet",
      emoji: "🛰️",
      baseProfit: 5670,
      baseCost: 68000,
      level: 0,
      maxLevel: 15,
      category: "tech",
      description: "Global satellite internet constellation",
      rarity: "Epic",
      unlockRequirement: { cardId: "drone-delivery", level: 10 },
      abilities: { passive: "Global Coverage: +200% profit from all tech cards" },
      experience: 0,
      powerLevel: 35,
    },
    {
      id: "quantum-computer",
      name: "Quantum Computing",
      emoji: "⚛️",
      baseProfit: 8900,
      baseCost: 95000,
      level: 0,
      maxLevel: 15,
      category: "tech",
      description: "Next-generation quantum processor",
      rarity: "Epic",
      unlockRequirement: { cardId: "robotics-lab", level: 8 },
      abilities: {
        passive: "Quantum Leap: +300% profit from all cards",
        active: "Superposition: 15x profit for 1 hour (8h cooldown)",
      },
      experience: 0,
      powerLevel: 50,
      cooldown: 28800000,
    },
    {
      id: "biotech-lab",
      name: "Biotech Research",
      emoji: "🧬",
      baseProfit: 6780,
      baseCost: 78000,
      level: 0,
      maxLevel: 18,
      category: "tech",
      description: "Cutting-edge biotechnology research",
      rarity: "Epic",
      unlockRequirement: { cardId: "quantum-computer", level: 5 },
      abilities: { passive: "Life Sciences: +250% profit from all business cards" },
      experience: 0,
      powerLevel: 40,
    },
    {
      id: "space-elevator",
      name: "Space Elevator",
      emoji: "🏗️",
      baseProfit: 12500,
      baseCost: 150000,
      level: 0,
      maxLevel: 12,
      category: "tech",
      description: "Revolutionary space transportation",
      rarity: "Epic",
      unlockRequirement: { cardId: "satellite-network", level: 8 },
      abilities: {
        passive: "Sky Bridge: +400% profit from transport cards",
        triggered: "Space Access: Unlock exclusive space-themed cards",
      },
      experience: 0,
      powerLevel: 80,
    },

    // Entertainment Empire Cards (Rare - Epic)
    {
      id: "movie-theater",
      name: "Mega Cinema",
      emoji: "🎬",
      baseProfit: 1875,
      baseCost: 20000,
      level: 0,
      maxLevel: 25,
      category: "entertainment",
      description: "Premium movie theater complex",
      rarity: "Rare",
      abilities: { active: "Blockbuster: 3x profit for 30 min (2h cooldown)" },
      experience: 0,
      powerLevel: 10,
      cooldown: 7200000,
    },
    {
      id: "gaming-arcade",
      name: "Retro Arcade",
      emoji: "🎮",
      baseProfit: 3125,
      baseCost: 35000,
      level: 0,
      maxLevel: 25,
      category: "entertainment",
      description: "Nostalgic gaming arcade",
      rarity: "Epic",
      unlockRequirement: { cardId: "movie-theater", level: 5 },
      abilities: { passive: "Gamer Magnet: +15% profit per entertainment card" },
      experience: 0,
      powerLevel: 18,
    },
    {
      id: "concert-hall",
      name: "Concert Hall",
      emoji: "🎵",
      baseProfit: 5625,
      baseCost: 75000,
      level: 0,
      maxLevel: 20,
      category: "entertainment",
      description: "World-class music venue",
      rarity: "Epic",
      unlockRequirement: { cardId: "gaming-arcade", level: 8 },
      abilities: {
        active: "Sold Out Show: 10x profit for 1 hour (6h cooldown)",
        triggered: "Star Power: Chance for celebrity appearance bonus",
      },
      experience: 0,
      powerLevel: 30,
      cooldown: 21600000,
    },
    {
      id: "escape-room",
      name: "Escape Room Complex",
      emoji: "🔐",
      baseProfit: 2340,
      baseCost: 28000,
      level: 0,
      maxLevel: 25,
      category: "entertainment",
      description: "Immersive puzzle adventure rooms",
      rarity: "Rare",
      unlockRequirement: { cardId: "board-game-cafe", level: 10 },
      abilities: { active: "Mystery Solved: 4x profit for 35 min (2.5h cooldown)" },
      experience: 0,
      powerLevel: 14,
      cooldown: 9000000,
    },
    {
      id: "theme-park",
      name: "Adventure Theme Park",
      emoji: "🎢",
      baseProfit: 7890,
      baseCost: 95000,
      level: 0,
      maxLevel: 15,
      category: "entertainment",
      description: "Thrilling amusement park",
      rarity: "Epic",
      unlockRequirement: { cardId: "concert-hall", level: 5 },
      abilities: {
        passive: "Family Fun: +300% profit on weekends",
        active: "Grand Opening: 20x profit for 2 hours (12h cooldown)",
      },
      experience: 0,
      powerLevel: 45,
      cooldown: 43200000,
    },
    {
      id: "esports-arena",
      name: "eSports Arena",
      emoji: "🏆",
      baseProfit: 4560,
      baseCost: 58000,
      level: 0,
      maxLevel: 20,
      category: "entertainment",
      description: "Professional gaming tournament venue",
      rarity: "Epic",
      unlockRequirement: { cardId: "vr-arcade", level: 8 },
      abilities: {
        passive: "Champion League: +150% profit from tech cards",
        triggered: "Tournament Mode: Massive profit during gaming events",
      },
      experience: 0,
      powerLevel: 28,
    },
    {
      id: "casino",
      name: "Luxury Casino",
      emoji: "🎰",
      baseProfit: 9870,
      baseCost: 125000,
      level: 0,
      maxLevel: 12,
      category: "entertainment",
      description: "High-stakes gambling destination",
      rarity: "Epic",
      unlockRequirement: { cardId: "theme-park", level: 8 },
      abilities: {
        passive: "House Edge: +500% profit at night",
        active: "Jackpot Night: 25x profit for 3 hours (24h cooldown)",
      },
      experience: 0,
      powerLevel: 60,
      cooldown: 86400000,
    },
    {
      id: "streaming-studio",
      name: "Content Studio",
      emoji: "📹",
      baseProfit: 3890,
      baseCost: 42000,
      level: 0,
      maxLevel: 22,
      category: "entertainment",
      description: "Professional streaming and content creation",
      rarity: "Rare",
      unlockRequirement: { cardId: "esports-arena", level: 5 },
      abilities: { passive: "Viral Content: +100% profit from entertainment cards" },
      experience: 0,
      powerLevel: 20,
    },

    // Transport Network Cards (Common - Legendary)
    {
      id: "bike-rental",
      name: "Bike Sharing",
      emoji: "🚲",
      baseProfit: 156,
      baseCost: 1500,
      level: 0,
      maxLevel: 25,
      category: "transport",
      description: "Eco-friendly bike rental network",
      rarity: "Common",
      abilities: { passive: "Green Bonus: +5% profit per transport card" },
      experience: 0,
      powerLevel: 1,
    },
    {
      id: "helicopter-tours",
      name: "Sky Tours",
      emoji: "🚁",
      baseProfit: 7500,
      baseCost: 100000,
      level: 0,
      maxLevel: 15,
      category: "transport",
      description: "Luxury helicopter tour service",
      rarity: "Legendary",
      unlockRequirement: { cardId: "taxi-service", level: 15 },
      abilities: {
        passive: "Sky High: +200% profit from all transport cards",
        active: "VIP Tour: 20x profit for 2 hours (12h cooldown)",
      },
      experience: 0,
      powerLevel: 75,
      cooldown: 43200000,
    },
    {
      id: "subway-system",
      name: "Metro Transit",
      emoji: "🚇",
      baseProfit: 3450,
      baseCost: 45000,
      level: 0,
      maxLevel: 20,
      category: "transport",
      description: "Underground rapid transit system",
      rarity: "Rare",
      unlockRequirement: { cardId: "taxi-service", level: 12 },
      abilities: { passive: "Mass Transit: +80% profit from all transport cards" },
      experience: 0,
      powerLevel: 20,
    },
    {
      id: "cruise-ship",
      name: "Luxury Cruise Line",
      emoji: "🚢",
      baseProfit: 8900,
      baseCost: 110000,
      level: 0,
      maxLevel: 12,
      category: "transport",
      description: "Ocean cruise vacation experience",
      rarity: "Legendary",
      unlockRequirement: { cardId: "helicopter-tours", level: 8 },
      abilities: {
        passive: "Ocean Voyage: +400% profit from entertainment cards",
        active: "Bon Voyage: 30x profit for 4 hours (18h cooldown)",
      },
      experience: 0,
      powerLevel: 85,
      cooldown: 64800000,
    },
    {
      id: "hyperloop",
      name: "Hyperloop Network",
      emoji: "🚄",
      baseProfit: 15600,
      baseCost: 200000,
      level: 0,
      maxLevel: 10,
      category: "transport",
      description: "Ultra-high-speed transportation tubes",
      rarity: "Legendary",
      unlockRequirement: { cardId: "space-elevator", level: 5 },
      abilities: {
        passive: "Speed of Light: +600% profit from all cards",
        active: "Hyperspeed: 50x profit for 5 hours (36h cooldown)",
        triggered: "Future Transport: Unlock next-gen transport cards",
      },
      experience: 0,
      powerLevel: 120,
      cooldown: 129600000,
    },

    // Special Legendary Cards
    {
      id: "space-program",
      name: "Space Program",
      emoji: "🚀",
      baseProfit: 15000,
      baseCost: 250000,
      level: 0,
      maxLevel: 10,
      category: "special",
      description: "Elite space exploration program",
      rarity: "Legendary",
      unlockRequirement: { cardId: "ai-datacenter", level: 10 },
      abilities: {
        passive: "Stellar Income: +300% profit from all cards",
        active: "Launch Sequence: 50x profit for 3 hours (24h cooldown)",
        triggered: "Space Race: Unlock exclusive fusion recipes",
      },
      experience: 0,
      powerLevel: 150,
      cooldown: 86400000,
    },
    {
      id: "diamond-mine",
      name: "Diamond Empire",
      emoji: "💎",
      baseProfit: 37500,
      baseCost: 500000,
      level: 0,
      maxLevel: 10,
      category: "special",
      description: "Exclusive diamond mining operation",
      rarity: "Legendary",
      unlockRequirement: { cardId: "space-program", level: 5 },
      abilities: {
        passive: "Precious Gems: +500% profit from all cards",
        active: "Diamond Rush: All cards 100x profit for 1 hour (48h cooldown)",
        triggered: "Midas Touch: 10% chance for 10x profit on any card",
      },
      experience: 0,
      powerLevel: 300,
      cooldown: 172800000,
    },
    {
      id: "oil-empire",
      name: "Oil Empire",
      emoji: "🛢️",
      baseProfit: 25000,
      baseCost: 350000,
      level: 0,
      maxLevel: 8,
      category: "special",
      description: "Global petroleum conglomerate",
      rarity: "Legendary",
      unlockRequirement: { cardId: "diamond-mine", level: 3 },
      abilities: {
        passive: "Black Gold: +400% profit from all business cards",
        active: "Oil Boom: 75x profit for 2 hours (30h cooldown)",
      },
      experience: 0,
      powerLevel: 200,
      cooldown: 108000000,
    },
    {
      id: "tech-conglomerate",
      name: "Tech Conglomerate",
      emoji: "🏢",
      baseProfit: 45000,
      baseCost: 650000,
      level: 0,
      maxLevel: 8,
      category: "special",
      description: "Multinational technology corporation",
      rarity: "Legendary",
      unlockRequirement: { cardId: "quantum-computer", level: 8 },
      abilities: {
        passive: "Innovation Empire: +800% profit from all tech cards",
        active: "Market Domination: 150x profit for 6 hours (48h cooldown)",
        triggered: "Tech Monopoly: Control global technology markets",
      },
      experience: 0,
      powerLevel: 400,
      cooldown: 172800000,
    },
    {
      id: "media-empire",
      name: "Media Empire",
      emoji: "📺",
      baseProfit: 32000,
      baseCost: 480000,
      level: 0,
      maxLevel: 8,
      category: "special",
      description: "Global entertainment and media network",
      rarity: "Legendary",
      unlockRequirement: { cardId: "casino", level: 8 },
      abilities: {
        passive: "Media Control: +700% profit from entertainment cards",
        active: "Prime Time: 120x profit for 4 hours (36h cooldown)",
      },
      experience: 0,
      powerLevel: 350,
      cooldown: 129600000,
    },
    {
      id: "banking-empire",
      name: "Global Bank",
      emoji: "🏦",
      baseProfit: 55000,
      baseCost: 750000,
      level: 0,
      maxLevel: 6,
      category: "special",
      description: "International banking and finance empire",
      rarity: "Legendary",
      unlockRequirement: { cardId: "tech-conglomerate", level: 5 },
      abilities: {
        passive: "Financial Control: +1000% profit from all cards",
        active: "Market Crash: 200x profit for 8 hours (72h cooldown)",
        triggered: "Economic Dominance: Control global financial markets",
      },
      experience: 0,
      powerLevel: 500,
      cooldown: 259200000,
    },
    {
      id: "time-machine",
      name: "Time Machine",
      emoji: "⏰",
      baseProfit: 100000,
      baseCost: 1500000,
      level: 0,
      maxLevel: 5,
      category: "special",
      description: "Legendary time manipulation device",
      rarity: "Mythic",
      unlockRequirement: { cardId: "banking-empire", level: 4 },
      abilities: {
        passive: "Temporal Profit: +2000% profit from all cards",
        active: "Time Loop: 500x profit for 12 hours (168h cooldown)",
        triggered: "Paradox Power: Rewrite history for ultimate profit",
      },
      experience: 0,
      powerLevel: 800,
      cooldown: 604800000,
    },

    // Ultimate Mythic Card
    {
      id: "golden-palace",
      name: "Golden Palace",
      emoji: "🏰",
      baseProfit: 75000,
      baseCost: 1000000,
      level: 0,
      maxLevel: 5,
      category: "special",
      description: "Ultimate luxury palace empire",
      rarity: "Mythic",
      unlockRequirement: { cardId: "diamond-mine", level: 5 },
      abilities: {
        passive: "Royal Treasury: +1000% profit from all cards",
        active: "Golden Age: All cards 500x profit for 6 hours (72h cooldown)",
        triggered: "Palace Collection: Unlock mythic fusion recipes and exclusive content",
      },
      experience: 0,
      powerLevel: 1000,
      cooldown: 259200000,
    },
    {
      id: "multiverse-portal",
      name: "Multiverse Portal",
      emoji: "🌌",
      baseProfit: 200000,
      baseCost: 2500000,
      level: 0,
      maxLevel: 3,
      category: "special",
      description: "Gateway to infinite parallel universes",
      rarity: "Mythic",
      unlockRequirement: { cardId: "time-machine", level: 3 },
      abilities: {
        passive: "Infinite Realities: +5000% profit from all cards",
        active: "Multiverse Merge: 1000x profit for 24 hours (336h cooldown)",
        triggered: "Reality Control: Access to all possible profit outcomes",
      },
      experience: 0,
      powerLevel: 2000,
      cooldown: 1209600000,
    },
  ]

  useEffect(() => {
    initializeCards()
    initializeCollections()
    generateDailyFusions()
  }, [])

  useEffect(() => {
    localStorage.setItem("emoji_kombat_cards", JSON.stringify(userCards))
  }, [userCards])

  const initializeCards = () => {
    const savedCards = localStorage.getItem("emoji_kombat_cards")
    if (savedCards) {
      try {
        const parsed = JSON.parse(savedCards)
        setUserCards(
          parsed.map((card: any) => ({
            ...card,
            abilities: allCards.find((c) => c.id === card.id)?.abilities || {},
            cooldown: allCards.find((c) => c.id === card.id)?.cooldown || 0,
          })),
        )
      } catch {
        setUserCards(allCards)
      }
    } else {
      setUserCards(allCards)
    }
  }

  const initializeCollections = () => {
    const collectionsData: Collection[] = [
      {
        name: "Business Starter Pack",
        cards: ["coffee-shop", "pizza-delivery", "flower-shop"],
        bonus: "+50% profit from business cards",
        completed: false,
        reward: 10000,
      },
      {
        name: "Tech Innovator",
        cards: ["smartphone-factory", "gaming-pc", "ai-datacenter"],
        bonus: "+100% profit from tech cards",
        completed: false,
        reward: 25000,
      },
      {
        name: "Entertainment Mogul",
        cards: ["movie-theater", "gaming-arcade", "concert-hall"],
        bonus: "+150% profit from entertainment cards",
        completed: false,
        reward: 50000,
      },
      {
        name: "Transport Tycoon",
        cards: ["taxi-service", "bike-rental", "helicopter-tours"],
        bonus: "+200% profit from transport cards",
        completed: false,
        reward: 75000,
      },
      {
        name: "Ultimate Empire",
        cards: ["space-program", "diamond-mine", "golden-palace"],
        bonus: "+1000% profit from all cards",
        completed: false,
        reward: 1000000,
      },
    ]
    setCollections(collectionsData)
  }

  const generateDailyFusions = () => {
    const today = new Date().toDateString()
    const savedFusions = localStorage.getItem("daily_fusions")
    const savedDate = localStorage.getItem("fusion_date")

    if (savedFusions && savedDate === today) {
      setDailyFusions(JSON.parse(savedFusions))
      return
    }

    // Create fusion-exclusive cards
    const fusionCards: Card[] = [
      {
        id: "tech-empire-fusion",
        name: "Tech Empire",
        emoji: "🏢",
        baseProfit: 8500,
        baseCost: 0, // Fusion-only card
        level: 1,
        maxLevel: 15,
        category: "tech",
        description: "Fusion-created technology conglomerate",
        rarity: "Epic",
        abilities: {
          passive: "Tech Synergy: +200% profit from all tech cards",
          active: "Innovation Wave: 12x profit for 45 min (3h cooldown)",
        },
        experience: 0,
        powerLevel: 45,
        cooldown: 10800000,
      },
      {
        id: "entertainment-complex-fusion",
        name: "Entertainment Complex",
        emoji: "🎪",
        baseProfit: 9200,
        baseCost: 0,
        level: 1,
        maxLevel: 15,
        category: "entertainment",
        description: "Ultimate entertainment destination",
        rarity: "Epic",
        abilities: {
          passive: "Show Business: +250% profit from entertainment cards",
          active: "Grand Spectacle: 15x profit for 1 hour (4h cooldown)",
        },
        experience: 0,
        powerLevel: 50,
        cooldown: 14400000,
      },
      {
        id: "business-mogul-fusion",
        name: "Business Empire",
        emoji: "👔",
        baseProfit: 6800,
        baseCost: 0,
        level: 1,
        maxLevel: 20,
        category: "business",
        description: "Diversified business portfolio",
        rarity: "Rare",
        abilities: {
          passive: "Business Network: +150% profit from business cards",
          triggered: "Market Dominance: Unlock exclusive business opportunities",
        },
        experience: 0,
        powerLevel: 35,
      },
      {
        id: "cosmic-diamond-fusion",
        name: "Cosmic Diamond",
        emoji: "💫",
        baseProfit: 45000,
        baseCost: 0,
        level: 1,
        maxLevel: 8,
        category: "special",
        description: "Legendary space-age diamond operation",
        rarity: "Mythic",
        abilities: {
          passive: "Stellar Wealth: +800% profit from all cards",
          active: "Diamond Storm: 100x profit for 3 hours (24h cooldown)",
          triggered: "Cosmic Power: Unlock mythic fusion recipes",
        },
        experience: 0,
        powerLevel: 400,
        cooldown: 86400000,
      },
      {
        id: "galactic-empire-fusion",
        name: "Galactic Empire",
        emoji: "🌌",
        baseProfit: 150000,
        baseCost: 0,
        level: 1,
        maxLevel: 5,
        category: "special",
        description: "Ultimate cosmic empire spanning galaxies",
        rarity: "Mythic",
        abilities: {
          passive: "Universal Dominion: +2000% profit from all cards",
          active: "Big Bang: 1000x profit for 6 hours (72h cooldown)",
          triggered: "Reality Shaper: Control the fundamental forces of profit",
        },
        experience: 0,
        powerLevel: 1500,
        cooldown: 259200000,
      },
      {
        id: "quantum-fusion-core",
        name: "Quantum Fusion Core",
        emoji: "⚛️",
        baseProfit: 25000,
        baseCost: 0,
        level: 1,
        maxLevel: 10,
        category: "tech",
        description: "Advanced quantum energy fusion reactor",
        rarity: "Legendary",
        abilities: {
          passive: "Quantum Energy: +500% profit from tech cards",
          active: "Fusion Reaction: 50x profit for 2 hours (12h cooldown)",
        },
        experience: 0,
        powerLevel: 200,
        cooldown: 43200000,
      },
      {
        id: "media-entertainment-fusion",
        name: "Media Entertainment Hub",
        emoji: "📺",
        baseProfit: 18000,
        baseCost: 0,
        level: 1,
        maxLevel: 12,
        category: "entertainment",
        description: "Global media and entertainment network",
        rarity: "Legendary",
        abilities: {
          passive: "Media Control: +400% profit from entertainment cards",
          active: "Viral Sensation: 35x profit for 90 min (6h cooldown)",
        },
        experience: 0,
        powerLevel: 150,
        cooldown: 21600000,
      },
      {
        id: "transport-network-fusion",
        name: "Global Transport Network",
        emoji: "🌐",
        baseProfit: 22000,
        baseCost: 0,
        level: 1,
        maxLevel: 10,
        category: "transport",
        description: "Worldwide transportation and logistics empire",
        rarity: "Legendary",
        abilities: {
          passive: "Global Reach: +600% profit from transport cards",
          active: "Express Delivery: 40x profit for 2 hours (8h cooldown)",
        },
        experience: 0,
        powerLevel: 180,
        cooldown: 28800000,
      },
    ]

    const recipes: FusionRecipe[] = [
      {
        id: "tech-empire",
        name: "Tech Empire",
        emoji: "🏢",
        ingredients: ["smartphone-factory", "gaming-pc"],
        cost: 50000,
        successRate: 85,
        rarity: "Epic",
        description: "Fusion of technology powerhouses",
        resultCard: fusionCards.find((c) => c.id === "tech-empire-fusion"),
        cooldown: 3600000, // 1 hour cooldown
        maxAttempts: 5,
      },
      {
        id: "entertainment-complex",
        name: "Entertainment Complex",
        emoji: "🎪",
        ingredients: ["movie-theater", "gaming-arcade"],
        cost: 75000,
        successRate: 70,
        rarity: "Epic",
        description: "Ultimate entertainment destination",
        resultCard: fusionCards.find((c) => c.id === "entertainment-complex-fusion"),
        cooldown: 3600000,
        maxAttempts: 5,
      },
      {
        id: "business-mogul",
        name: "Business Empire",
        emoji: "👔",
        ingredients: ["coffee-shop", "pizza-delivery", "flower-shop"],
        cost: 25000,
        successRate: 90,
        rarity: "Rare",
        description: "Diversified business portfolio",
        resultCard: fusionCards.find((c) => c.id === "business-mogul-fusion"),
        cooldown: 1800000, // 30 min cooldown
        maxAttempts: 8,
      },
      {
        id: "quantum-fusion",
        name: "Quantum Fusion Core",
        emoji: "⚛️",
        ingredients: ["ai-datacenter", "quantum-computer", "solar-farm"],
        cost: 200000,
        successRate: 60,
        rarity: "Legendary",
        description: "Advanced quantum energy fusion reactor",
        resultCard: fusionCards.find((c) => c.id === "quantum-fusion-core"),
        cooldown: 7200000, // 2 hour cooldown
        maxAttempts: 3,
      },
      {
        id: "media-entertainment",
        name: "Media Entertainment Hub",
        emoji: "📺",
        ingredients: ["concert-hall", "streaming-studio", "esports-arena"],
        cost: 150000,
        successRate: 65,
        rarity: "Legendary",
        description: "Global media and entertainment network",
        resultCard: fusionCards.find((c) => c.id === "media-entertainment-fusion"),
        cooldown: 7200000,
        maxAttempts: 3,
      },
      {
        id: "transport-network",
        name: "Global Transport Network",
        emoji: "🌐",
        ingredients: ["hyperloop", "helicopter-tours", "cruise-ship"],
        cost: 300000,
        successRate: 55,
        rarity: "Legendary",
        description: "Worldwide transportation and logistics empire",
        resultCard: fusionCards.find((c) => c.id === "transport-network-fusion"),
        cooldown: 7200000,
        maxAttempts: 3,
      },
      {
        id: "space-diamond",
        name: "Cosmic Diamond",
        emoji: "💫",
        ingredients: ["space-program", "diamond-mine"],
        cost: 1000000,
        successRate: 50,
        rarity: "Mythic",
        description: "Legendary space-age diamond operation",
        resultCard: fusionCards.find((c) => c.id === "cosmic-diamond-fusion"),
        cooldown: 14400000, // 4 hour cooldown
        maxAttempts: 2,
      },
      {
        id: "ultimate-empire",
        name: "Galactic Empire",
        emoji: "🌌",
        ingredients: ["golden-palace", "cosmic-diamond-fusion"],
        cost: 5000000,
        successRate: 25,
        rarity: "Mythic",
        description: "Ultimate cosmic empire spanning galaxies",
        resultCard: fusionCards.find((c) => c.id === "galactic-empire-fusion"),
        cooldown: 28800000, // 8 hour cooldown
        maxAttempts: 1,
      },
    ]

    setDailyFusions(recipes)
    localStorage.setItem("daily_fusions", JSON.stringify(recipes))
    localStorage.setItem("fusion_date", today)
  }

  const attemptFusion = async (recipe: FusionRecipe) => {
    if (!recipe.resultCard || fusionInProgress) return

    const hasIngredients = recipe.ingredients.every((ingredientId) =>
      userCards.find((c) => c.id === ingredientId && c.level > 0),
    )

    if (!hasIngredients || coins < recipe.cost) return

    setFusionInProgress(recipe.id)

    // Simulate fusion process with animation delay
    setTimeout(() => {
      const success = Math.random() * 100 < recipe.successRate

      const attempt: FusionAttempt = {
        id: Date.now().toString(),
        recipeId: recipe.id,
        timestamp: Date.now(),
        success,
        cost: recipe.cost,
        resultCard: success ? recipe.resultCard?.id : undefined,
      }

      setFusionHistory((prev) => [attempt, ...prev.slice(0, 49)]) // Keep last 50 attempts

      setFusionStats((prev) => ({
        totalAttempts: prev.totalAttempts + 1,
        successfulFusions: prev.successfulFusions + (success ? 1 : 0),
        totalSpent: prev.totalSpent + recipe.cost,
        cardsCreated: success && recipe.resultCard ? [...prev.cardsCreated, recipe.resultCard.id] : prev.cardsCreated,
        lastAttempt: Date.now(),
      }))

      // Deduct cost regardless of success
      onPurchaseCard("fusion-cost") // This will deduct coins

      if (success && recipe.resultCard) {
        // Add the new fusion card to user's collection
        setUserCards((prev) => {
          const existingCard = prev.find((c) => c.id === recipe.resultCard!.id)
          if (existingCard) {
            // Upgrade existing fusion card
            return prev.map((c) =>
              c.id === recipe.resultCard!.id ? { ...c, level: c.level + 1, powerLevel: (c.powerLevel || 1) + 10 } : c,
            )
          } else {
            // Add new fusion card
            return [...prev, { ...recipe.resultCard! }]
          }
        })

        setFusionResult({
          success: true,
          card: recipe.resultCard,
          message: `Fusion successful! You created ${recipe.resultCard.name}!`,
        })
      } else {
        setFusionResult({
          success: false,
          message: `Fusion failed! Better luck next time. You lost ${formatNumber(recipe.cost)} coins.`,
        })
      }

      setFusionInProgress(null)

      // Auto-hide result after 3 seconds
      setTimeout(() => setFusionResult(null), 3000)
    }, 2000) // 2 second fusion animation
  }

  const getFusionCooldownRemaining = (recipeId: string) => {
    const lastAttempt = fusionHistory.find((h) => h.recipeId === recipeId)
    if (!lastAttempt) return 0

    const recipe = dailyFusions.find((r) => r.id === recipeId)
    if (!recipe?.cooldown) return 0

    const timeSinceLastAttempt = Date.now() - lastAttempt.timestamp
    return Math.max(0, recipe.cooldown - timeSinceLastAttempt)
  }

  const getFusionAttemptsToday = (recipeId: string) => {
    const today = new Date().toDateString()
    return fusionHistory.filter((h) => h.recipeId === recipeId && new Date(h.timestamp).toDateString() === today).length
  }

  const filteredCards =
    selectedCategory === "all" ? userCards : userCards.filter((card) => card.category === selectedCategory)

  const isCardUnlocked = (card: Card) => {
    if (!card.unlockRequirement) return true
    const requiredCard = userCards.find((c) => c.id === card.unlockRequirement!.cardId)
    return requiredCard && requiredCard.level >= card.unlockRequirement.level
  }

  const getCardCost = (card: Card) => {
    return Math.floor(card.baseCost * Math.pow(1.15, card.level))
  }

  const getCardProfit = (card: Card) => {
    let baseProfit = Math.floor(card.baseProfit * Math.pow(1.1, card.level))

    // Apply collection bonuses
    collections.forEach((collection) => {
      if (collection.completed && collection.cards.includes(card.id)) {
        if (collection.name.includes("Business")) baseProfit *= 1.5
        if (collection.name.includes("Tech")) baseProfit *= 2
        if (collection.name.includes("Entertainment")) baseProfit *= 2.5
        if (collection.name.includes("Transport")) baseProfit *= 3
        if (collection.name.includes("Ultimate")) baseProfit *= 11
      }
    })

    return baseProfit
  }

  const handlePurchaseCard = (cardId: string) => {
    const card = userCards.find((c) => c.id === cardId)
    if (!card || !isCardUnlocked(card)) return

    const cost = getCardCost(card)
    if (coins >= cost) {
      setUserCards((prev) =>
        prev.map((c) =>
          c.id === cardId
            ? {
                ...c,
                level: c.level + 1,
                experience: (c.experience || 0) + 10,
                powerLevel: (c.powerLevel || 1) + Math.floor(c.level / 5),
              }
            : c,
        ),
      )
      onPurchaseCard(cardId)

      // Check for collection completion
      checkCollectionCompletion()
    }
  }

  const checkCollectionCompletion = () => {
    setCollections((prev) =>
      prev.map((collection) => {
        const isCompleted = collection.cards.every((cardId) => userCards.find((c) => c.id === cardId && c.level > 0))
        return { ...collection, completed: isCompleted }
      }),
    )
  }

  const useCardAbility = (cardId: string) => {
    const card = userCards.find((c) => c.id === cardId)
    if (!card || !card.abilities?.active || !card.cooldown) return

    const now = Date.now()
    const lastUsed = card.lastUsed || 0

    if (now - lastUsed >= card.cooldown) {
      setUserCards((prev) => prev.map((c) => (c.id === cardId ? { ...c, lastUsed: now } : c)))
      // Ability effect would be applied here
    }
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Common":
        return "from-gray-400 to-gray-600"
      case "Rare":
        return "from-blue-400 to-blue-600"
      case "Epic":
        return "from-purple-400 to-purple-600"
      case "Legendary":
        return "from-yellow-400 to-orange-500"
      case "Mythic":
        return "from-pink-400 to-purple-600"
      default:
        return "from-gray-400 to-gray-600"
    }
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B"
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M"
    if (num >= 1000) return (num / 1000).toFixed(1) + "K"
    return num.toString()
  }

  const totalHourlyProfit = userCards.filter((c) => c.level > 0).reduce((sum, c) => sum + getCardProfit(c), 0)

  const ownedCards = userCards.filter((c) => c.level > 0).length
  const totalPowerLevel = userCards.filter((c) => c.level > 0).reduce((sum, c) => sum + (c.powerLevel || 1), 0)

  const activateAbility = (card: Card) => {
    if (!card.abilities?.active || !card.cooldown) return

    const now = Date.now()
    const lastUsed = card.lastUsed || 0

    if (now - lastUsed < card.cooldown) {
      alert(`Ability on cooldown! ${Math.ceil((card.cooldown - (now - lastUsed)) / 60000)} minutes remaining`)
      return
    }

    // Update last used time
    const updatedCards = cards.map((c) => (c.id === card.id ? { ...c, lastUsed: now } : c))
    setCards(updatedCards)

    // Apply ability effects based on card type
    switch (card.id) {
      case "taxi-service":
        setActiveAbilities((prev) => ({
          ...prev,
          [card.id]: { endTime: now + 600000, multiplier: 2 }, // 10 min, 2x multiplier
        }))
        break
      case "ai-datacenter":
        setActiveAbilities((prev) => ({
          ...prev,
          [card.id]: { endTime: now + 1800000, multiplier: 5 }, // 30 min, 5x multiplier
        }))
        break
      case "quantum-processor":
        setActiveAbilities((prev) => ({
          ...prev,
          [card.id]: { endTime: now + 3600000, multiplier: 15 }, // 1 hour, 15x multiplier
        }))
        break
      case "space-station":
        setActiveAbilities((prev) => ({
          ...prev,
          [card.id]: { endTime: now + 7200000, multiplier: 50 }, // 2 hours, 50x multiplier
        }))
        break
    }

    alert(`${card.name} ability activated!`)
  }

  const calculatePassiveBonus = (card: Card): number => {
    let bonus = 1

    if (card.abilities?.passive) {
      switch (card.id) {
        case "ai-datacenter":
          // +100% profit from all tech cards
          const techCards = cards.filter((c) => c.category === "tech" && c.level > 0).length
          bonus += techCards * 1.0
          break
        case "quantum-processor":
          // +300% profit from all cards
          bonus += 3.0
          break
        case "space-station":
          // +1000% profit from all cards
          bonus += 10.0
          break
      }
    }

    if (card.abilities?.triggered) {
      switch (card.id) {
        case "gaming-pc":
          // +25% when 3+ tech cards owned
          const ownedTechCards = cards.filter((c) => c.category === "tech" && c.level > 0).length
          if (ownedTechCards >= 3) bonus += 0.25
          break
        case "social-media":
          // +50% when 5+ cards owned
          const ownedCards = cards.filter((c) => c.level > 0).length
          if (ownedCards >= 5) bonus += 0.5
          break
      }
    }

    return bonus
  }

  const getAbilityStatus = (card: Card) => {
    const now = Date.now()
    const lastUsed = card.lastUsed || 0
    const cooldownRemaining = card.cooldown ? Math.max(0, card.cooldown - (now - lastUsed)) : 0

    if (activeAbilities[card.id] && now < activeAbilities[card.id].endTime) {
      const timeLeft = Math.ceil((activeAbilities[card.id].endTime - now) / 60000)
      return { status: "active", timeLeft, multiplier: activeAbilities[card.id].multiplier }
    }

    if (cooldownRemaining > 0) {
      const minutesLeft = Math.ceil(cooldownRemaining / 60000)
      return { status: "cooldown", timeLeft: minutesLeft }
    }

    return { status: "ready" }
  }

  const renderCardsView = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
        <div className="grid grid-cols-3 md:grid-cols-7 gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 ${
                selectedCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg scale-105`
                  : "bg-white/10 text-white/60 hover:bg-white/20 hover:scale-105"
              }`}
            >
              <span className="text-2xl">{category.emoji}</span>
              <span className="text-xs font-bold">{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCards.map((card) => {
          const isOwned = card.level > 0
          const canAfford = coins >= card.baseCost * Math.pow(1.15, card.level)
          const isUnlocked =
            !card.unlockRequirement ||
            cards.find((c) => c.id === card.unlockRequirement?.cardId)?.level >= (card.unlockRequirement?.level || 0)

          const abilityStatus = getAbilityStatus(card)
          const passiveBonus = calculatePassiveBonus(card)

          return (
            <div
              key={card.id}
              className={`p-4 rounded-lg border-2 transition-all ${
                isOwned
                  ? "border-green-500 bg-green-50"
                  : isUnlocked
                    ? "border-gray-300 bg-white hover:border-blue-400"
                    : "border-gray-200 bg-gray-50 opacity-60"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{card.emoji}</span>
                  <div>
                    <h3 className="font-semibold text-sm">{card.name}</h3>
                    <p className="text-xs text-gray-600">{card.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      card.rarity === "Mythic"
                        ? "bg-purple-100 text-purple-800"
                        : card.rarity === "Legendary"
                          ? "bg-yellow-100 text-yellow-800"
                          : card.rarity === "Epic"
                            ? "bg-orange-100 text-orange-800"
                            : card.rarity === "Rare"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {card.rarity}
                  </div>
                </div>
              </div>

              {card.abilities && (
                <div className="mb-3 p-2 bg-gray-50 rounded">
                  <h4 className="text-xs font-semibold mb-1">Abilities:</h4>
                  {card.abilities.passive && (
                    <div className="text-xs text-green-600 mb-1">
                      🔄 {card.abilities.passive} {passiveBonus > 1 && `(+${Math.round((passiveBonus - 1) * 100)}%)`}
                    </div>
                  )}
                  {card.abilities.active && (
                    <div className="text-xs text-blue-600 mb-1 flex items-center justify-between">
                      <span>⚡ {card.abilities.active}</span>
                      {isOwned && (
                        <button
                          onClick={() => activateAbility(card)}
                          disabled={abilityStatus.status !== "ready"}
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            abilityStatus.status === "ready"
                              ? "bg-blue-500 text-white hover:bg-blue-600"
                              : abilityStatus.status === "active"
                                ? "bg-green-500 text-white"
                                : "bg-gray-300 text-gray-600 cursor-not-allowed"
                          }`}
                        >
                          {abilityStatus.status === "ready"
                            ? "Activate"
                            : abilityStatus.status === "active"
                              ? `Active (${abilityStatus.timeLeft}m)`
                              : `Cooldown (${abilityStatus.timeLeft}m)`}
                        </button>
                      )}
                    </div>
                  )}
                  {card.abilities.triggered && (
                    <div className="text-xs text-purple-600">⭐ {card.abilities.triggered}</div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium">Profit:</h4>
                  <p className="text-xs text-gray-600">Base: ${card.baseProfit}</p>
                </div>
                <div className="text-right">
                  <h4 className="text-sm font-medium">Cost:</h4>
                  <p className="text-xs text-gray-600">${card.baseCost}</p>
                </div>
              </div>

              <div className="mt-3">
                {isOwned ? (
                  <button className="w-full py-2 px-4 bg-green-500 text-white rounded font-medium">Level Up</button>
                ) : isUnlocked ? (
                  <button className="w-full py-2 px-4 bg-blue-500 text-white rounded font-medium">Buy Card</button>
                ) : (
                  <button className="w-full py-2 px-4 bg-gray-300 text-gray-600 rounded font-medium cursor-not-allowed">
                    Locked
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )

  const renderCollectionsView = () => (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Target className="w-6 h-6 text-green-400" />
          Card Collections
        </h2>
        <p className="text-white/60 mb-6">Complete collections to unlock massive bonuses!</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {collections.map((collection, index) => {
            const ownedInCollection = collection.cards.filter((cardId) =>
              userCards.find((c) => c.id === cardId && c.level > 0),
            ).length
            const isCompleted = ownedInCollection === collection.cards.length

            return (
              <div
                key={index}
                className={`p-4 rounded-xl border transition-all duration-300 ${
                  isCompleted
                    ? "bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500 shadow-lg"
                    : "bg-white/10 border-white/20 hover:bg-white/15"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-white">{collection.name}</h3>
                  {isCompleted && <Trophy className="w-5 h-5 text-yellow-400" />}
                </div>

                <div className="text-sm text-green-400 mb-3 font-bold">{collection.bonus}</div>
                <div className="text-sm text-yellow-400 mb-3">Reward: +{formatNumber(collection.reward)} coins</div>

                <div className="flex items-center gap-2 mb-3">
                  {collection.cards.map((cardId) => {
                    const card = allCards.find((c) => c.id === cardId)
                    const owned = userCards.find((c) => c.id === cardId && c.level > 0)
                    return (
                      <div
                        key={cardId}
                        className={`text-2xl p-2 rounded-lg transition-all ${
                          owned ? "bg-green-500/30 scale-110" : "bg-white/10 opacity-50"
                        }`}
                      >
                        {card?.emoji}
                      </div>
                    )
                  })}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-white/60">
                    Progress: {ownedInCollection}/{collection.cards.length}
                  </div>
                  <div className="w-20 bg-white/20 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(ownedInCollection / collection.cards.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )

  const renderFusionView = () => (
    <div className="space-y-6">
      {/* Fusion Statistics */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-2xl p-6 border border-white/20 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Shuffle className="w-6 h-6 text-purple-300" />
          Fusion Laboratory Statistics
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-purple-400">{fusionStats.totalAttempts}</div>
            <div className="text-xs text-white/60">Total Attempts</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-green-400">{fusionStats.successfulFusions}</div>
            <div className="text-xs text-white/60">Successful</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-yellow-400">
              {fusionStats.totalAttempts > 0
                ? Math.round((fusionStats.successfulFusions / fusionStats.totalAttempts) * 100)
                : 0}
              %
            </div>
            <div className="text-xs text-white/60">Success Rate</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-red-400">{formatNumber(fusionStats.totalSpent)}</div>
            <div className="text-xs text-white/60">Coins Spent</div>
          </div>
        </div>
      </div>

      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <div className="flex items-center gap-3 mb-4">
          <Shuffle className="w-6 h-6 text-purple-400" />
          <div>
            <h2 className="text-2xl font-bold text-white">Fusion Laboratory</h2>
            <p className="text-white/60">Combine cards to create legendary new ones!</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6 text-blue-400">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">Daily recipes reset at midnight UTC</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {dailyFusions.map((recipe) => {
            const hasIngredients = recipe.ingredients.every((ingredientId) =>
              userCards.find((c) => c.id === ingredientId && c.level > 0),
            )
            const canAfford = coins >= recipe.cost
            const cooldownRemaining = getFusionCooldownRemaining(recipe.id)
            const attemptsToday = getFusionAttemptsToday(recipe.id)
            const maxAttemptsReached = recipe.maxAttempts && attemptsToday >= recipe.maxAttempts
            const canAttempt =
              hasIngredients && canAfford && cooldownRemaining === 0 && !maxAttemptsReached && !fusionInProgress

            return (
              <div
                key={recipe.id}
                className={`p-4 rounded-xl border transition-all duration-300 ${
                  canAttempt
                    ? "bg-white/10 border-white/20 hover:bg-white/20 hover:scale-105"
                    : "bg-white/5 border-white/10 opacity-60"
                } ${fusionInProgress === recipe.id ? "animate-pulse bg-purple-500/20" : ""}`}
              >
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">{recipe.emoji}</div>
                  <h3 className="font-bold text-white mb-1">{recipe.name}</h3>
                  <span
                    className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${getRarityColor(recipe.rarity)} text-white`}
                  >
                    {recipe.rarity}
                  </span>
                  <p className="text-xs text-white/60 mt-2">{recipe.description}</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-white/60 text-sm mb-2">Ingredients:</div>
                    <div className="flex gap-2 justify-center flex-wrap">
                      {recipe.ingredients.map((ingredientId) => {
                        const card =
                          allCards.find((c) => c.id === ingredientId) || userCards.find((c) => c.id === ingredientId)
                        const owned = userCards.find((c) => c.id === ingredientId && c.level > 0)
                        return (
                          <div
                            key={ingredientId}
                            className={`text-lg p-2 rounded-lg transition-all ${
                              owned ? "bg-green-500/30 scale-110" : "bg-red-500/30"
                            }`}
                            title={card?.name || ingredientId}
                          >
                            {card?.emoji || "❓"}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">Cost:</span>
                    <span className="text-yellow-400 font-bold">{formatNumber(recipe.cost)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">Success:</span>
                    <span className="text-green-400 font-bold">{recipe.successRate}%</span>
                  </div>

                  {recipe.maxAttempts && (
                    <div className="flex items-center justify-between">
                      <span className="text-white/60 text-sm">Attempts:</span>
                      <span className="text-blue-400 font-bold">
                        {attemptsToday}/{recipe.maxAttempts}
                      </span>
                    </div>
                  )}

                  {cooldownRemaining > 0 && (
                    <div className="bg-orange-500/20 border border-orange-500/30 rounded p-2 text-center">
                      <div className="text-orange-400 text-xs">
                        Cooldown: {Math.ceil(cooldownRemaining / 60000)}m remaining
                      </div>
                    </div>
                  )}

                  {maxAttemptsReached && (
                    <div className="bg-red-500/20 border border-red-500/30 rounded p-2 text-center">
                      <div className="text-red-400 text-xs">Daily limit reached</div>
                    </div>
                  )}

                  <button
                    onClick={() => attemptFusion(recipe)}
                    disabled={!canAttempt}
                    className={`w-full py-2 rounded-lg font-bold transition-all ${
                      canAttempt
                        ? "bg-purple-500 hover:bg-purple-600 text-white hover:scale-105"
                        : "bg-gray-600 text-gray-400 cursor-not-allowed"
                    } ${fusionInProgress === recipe.id ? "animate-pulse" : ""}`}
                  >
                    {fusionInProgress === recipe.id ? "Fusing..." : "Fuse Cards"}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Fusion History */}
        {fusionHistory.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Recent Fusion Attempts</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {fusionHistory.slice(0, 10).map((attempt) => {
                const recipe = dailyFusions.find((r) => r.id === attempt.recipeId)
                return (
                  <div
                    key={attempt.id}
                    className={`p-3 rounded-lg border ${
                      attempt.success ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{recipe?.emoji || "❓"}</span>
                        <span className="text-white text-sm">{recipe?.name || "Unknown Recipe"}</span>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            attempt.success ? "bg-green-500 text-white" : "bg-red-500 text-white"
                          }`}
                        >
                          {attempt.success ? "Success" : "Failed"}
                        </span>
                      </div>
                      <div className="text-white/60 text-xs">{new Date(attempt.timestamp).toLocaleTimeString()}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Fusion Result Modal */}
      {fusionResult && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div
            className={`rounded-2xl p-1 max-w-md w-full ${
              fusionResult.success
                ? "bg-gradient-to-br from-green-500 to-emerald-600"
                : "bg-gradient-to-br from-red-500 to-red-600"
            }`}
          >
            <div className="bg-black/60 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-6xl mb-4">{fusionResult.success ? "🎉" : "💥"}</div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {fusionResult.success ? "Fusion Successful!" : "Fusion Failed!"}
              </h3>
              {fusionResult.card && (
                <div className="mb-4">
                  <div className="text-4xl mb-2">{fusionResult.card.emoji}</div>
                  <div className="text-xl text-white font-bold">{fusionResult.card.name}</div>
                  <div className="text-green-400">+{formatNumber(fusionResult.card.baseProfit)} profit/hr</div>
                </div>
              )}
              <p className="text-white/80 mb-4">{fusionResult.message}</p>
              <button
                onClick={() => setFusionResult(null)}
                className="bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-6 rounded-lg transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  const renderEventsView = () => (
    <div className="space-y-6">
      {/* Current Season Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-2xl p-6 border border-white/20 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">Winter Wonderland Season</h2>
            <p className="text-white/80">Special holiday events and exclusive rewards!</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-blue-400">❄️</div>
            <div className="text-lg font-bold text-white">12</div>
            <div className="text-xs text-white/60">Days Left</div>
          </div>

          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-yellow-400">🎁</div>
            <div className="text-lg font-bold text-white">5</div>
            <div className="text-xs text-white/60">Rewards Claimed</div>
          </div>

          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-green-400">⭐</div>
            <div className="text-lg font-bold text-white">2,450</div>
            <div className="text-xs text-white/60">Event Points</div>
          </div>

          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-purple-400">🏆</div>
            <div className="text-lg font-bold text-white">Gold</div>
            <div className="text-xs text-white/60">Tier Reached</div>
          </div>
        </div>
      </div>

      {/* Active Events */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-yellow-400" />
          Active Events
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              id: "daily-challenge",
              name: "Daily Challenge",
              description: "Complete daily tasks for bonus rewards",
              timeLeft: "18h 42m",
              progress: 3,
              total: 5,
              reward: "25,000 coins + Rare Card",
              difficulty: "Medium",
              icon: "🎯",
              color: "from-blue-500 to-cyan-500",
            },
            {
              id: "fusion-frenzy",
              name: "Fusion Frenzy",
              description: "Double fusion success rates this weekend!",
              timeLeft: "2d 6h",
              progress: 8,
              total: 10,
              reward: "Legendary Fusion Card",
              difficulty: "Hard",
              icon: "🧪",
              color: "from-purple-500 to-pink-500",
            },
            {
              id: "tap-marathon",
              name: "Tap Marathon",
              description: "Reach 10,000 taps for exclusive rewards",
              timeLeft: "5d 12h",
              progress: 7234,
              total: 10000,
              reward: "Epic Tapper Card + 100K coins",
              difficulty: "Easy",
              icon: "👆",
              color: "from-green-500 to-emerald-500",
            },
            {
              id: "winter-collection",
              name: "Winter Collection",
              description: "Collect all winter-themed cards",
              timeLeft: "12d 8h",
              progress: 4,
              total: 8,
              reward: "Mythic Snow Palace Card",
              difficulty: "Expert",
              icon: "❄️",
              color: "from-cyan-500 to-blue-600",
            },
          ].map((event) => (
            <div
              key={event.id}
              className={`bg-gradient-to-r ${event.color} rounded-xl p-6 border border-white/20 hover:scale-105 transition-all duration-300 shadow-xl`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-4xl">{event.icon}</div>
                <div className="text-right">
                  <div className="text-white/80 text-sm">⏰ {event.timeLeft}</div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      event.difficulty === "Easy"
                        ? "bg-green-400/20 text-green-300"
                        : event.difficulty === "Medium"
                          ? "bg-yellow-400/20 text-yellow-300"
                          : event.difficulty === "Hard"
                            ? "bg-orange-400/20 text-orange-300"
                            : "bg-red-400/20 text-red-300"
                    }`}
                  >
                    {event.difficulty}
                  </span>
                </div>
              </div>

              <h3 className="font-bold text-white text-xl mb-2">{event.name}</h3>
              <p className="text-sm text-white/90 mb-4">{event.description}</p>

              <div className="bg-black/20 rounded-lg p-3 mb-4">
                <div className="text-sm text-white/70 mb-1">Progress</div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-bold">
                    {formatNumber(event.progress)}/{formatNumber(event.total)}
                  </span>
                  <span className="text-white/60">{Math.round((event.progress / event.total) * 100)}%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div
                    className="bg-white h-2 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (event.progress / event.total) * 100)}%` }}
                  />
                </div>
              </div>

              <div className="bg-black/20 rounded-lg p-3">
                <div className="text-sm text-white/70 mb-1">Reward</div>
                <div className="text-yellow-200 font-bold">{event.reward}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Seasonal Cards */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Crown className="w-6 h-6 text-purple-400" />
          Limited Edition Seasonal Cards
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              id: "snow-palace",
              name: "Snow Palace",
              emoji: "🏰",
              rarity: "Mythic",
              description: "Legendary winter fortress with magical powers",
              baseProfit: 50000,
              abilities: "Winter Magic: +500% profit during winter events",
              timeLeft: "11d 23h",
              cost: 500000,
              available: true,
            },
            {
              id: "ice-dragon",
              name: "Ice Dragon",
              emoji: "🐉",
              rarity: "Legendary",
              description: "Majestic ice dragon from the frozen realms",
              baseProfit: 25000,
              abilities: "Frost Breath: Freeze time for 2x profit (1h)",
              timeLeft: "11d 23h",
              cost: 250000,
              available: true,
            },
            {
              id: "winter-wonderland",
              name: "Winter Wonderland",
              emoji: "❄️",
              rarity: "Epic",
              description: "Magical winter theme park",
              baseProfit: 12000,
              abilities: "Holiday Spirit: +200% profit on weekends",
              timeLeft: "11d 23h",
              cost: 100000,
              available: false,
            },
          ].map((card) => (
            <div
              key={card.id}
              className={`p-4 rounded-xl border transition-all duration-300 ${
                card.available
                  ? "bg-white/10 border-white/20 hover:bg-white/20 hover:scale-105"
                  : "bg-white/5 border-white/10 opacity-60"
              }`}
            >
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{card.emoji}</div>
                <h3 className="font-bold text-white mb-1">{card.name}</h3>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    card.rarity === "Mythic"
                      ? "bg-pink-500/30 text-pink-300"
                      : card.rarity === "Legendary"
                        ? "bg-yellow-500/30 text-yellow-300"
                        : "bg-purple-500/30 text-purple-300"
                  }`}
                >
                  {card.rarity}
                </span>
                <p className="text-xs text-white/60 mt-2">{card.description}</p>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">Profit/hr:</span>
                  <span className="text-green-400 font-bold">{formatNumber(card.baseProfit)}</span>
                </div>

                <div className="bg-white/10 rounded p-2">
                  <div className="text-white/60 text-xs mb-1">Special Ability:</div>
                  <div className="text-blue-400 text-xs">{card.abilities}</div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">Available:</span>
                  <span className="text-orange-400 text-sm">{card.timeLeft}</span>
                </div>
              </div>

              <button
                disabled={!card.available}
                className={`w-full py-2 rounded-lg font-bold transition-all ${
                  card.available
                    ? "bg-purple-500 hover:bg-purple-600 text-white hover:scale-105"
                    : "bg-gray-600 text-gray-400 cursor-not-allowed"
                }`}
              >
                {card.available ? `Buy - ${formatNumber(card.cost)}` : "Locked"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Event Leaderboard */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-400" />
          Event Leaderboard
        </h3>

        <div className="space-y-3">
          {[
            { rank: 1, name: "WinterKing", points: 4850, reward: "Mythic Card + 1M coins", emoji: "👑" },
            { rank: 2, name: "SnowQueen", points: 4720, reward: "Legendary Card + 500K coins", emoji: "❄️" },
            { rank: 3, name: "IceMaster", points: 4590, reward: "Epic Card + 250K coins", emoji: "🧊" },
            { rank: 4, name: "FrostBite", points: 4340, reward: "Rare Card + 100K coins", emoji: "🌨️" },
            { rank: 5, name: "You", points: 2450, reward: "Common Card + 50K coins", emoji: "🎯" },
          ].map((player) => (
            <div
              key={player.rank}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                player.name === "You"
                  ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/50 shadow-lg"
                  : "bg-white/10 border-white/20 hover:bg-white/15"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                  player.rank === 1
                    ? "bg-gradient-to-r from-yellow-400 to-orange-500"
                    : player.rank === 2
                      ? "bg-gradient-to-r from-gray-300 to-gray-500"
                      : player.rank === 3
                        ? "bg-gradient-to-r from-amber-600 to-yellow-700"
                        : "bg-gradient-to-r from-blue-500 to-purple-600"
                }`}
              >
                {player.rank}
              </div>

              <div className="text-3xl">{player.emoji}</div>

              <div className="flex-1">
                <div className={`font-bold text-lg ${player.name === "You" ? "text-purple-300" : "text-white"}`}>
                  {player.name}
                </div>
                <div className="text-sm text-white/60">{player.reward}</div>
              </div>

              <div className="text-right">
                <div className="font-bold text-yellow-400 text-lg">{formatNumber(player.points)}</div>
                <div className="text-xs text-white/60">Points</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
  currentView === "cards" && renderCardsView()
  currentView === "collections" && renderCollectionsView()
  currentView === "fusion" && renderFusionView()
  currentView === "events" && renderEventsView()
  currentView === "market" && (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 border border-white/20 text-center">
      <div className="text-6xl mb-4">🚧</div>
      <h2 className="text-2xl font-bold text-white mb-4">Coming Soon!</h2>
      <p className="text-white/60">Trade cards with other players in the global marketplace</p>
    </div>
  )
}

export default CardsPage
