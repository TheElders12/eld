"use client"

import type React from "react"
import { useState, useEffect } from "react"
import CoinTapper from "../components/CoinTapper"
import UpgradeCard from "../components/UpgradeCard"
import StatsPanel from "../components/StatsPanel"
import { Zap, Trophy, Star } from "lucide-react"

interface TapPageProps {
  coins: number
  totalEarned: number
  totalTaps: number
  coinsPerTap: number
  coinsPerSecond: number
  upgrades: any[]
  onTap: () => void
  onUpgrade: (upgradeId: string) => void
}

interface Achievement {
  id: string
  name: string
  description: string
  target: number
  current: number
  reward: number
  completed: boolean
  emoji: string
}

interface Boost {
  id: string
  name: string
  description: string
  multiplier: number
  duration: number
  cost: number
  cooldown: number
  lastUsed: number
  emoji: string
}

const TapPage: React.FC<TapPageProps> = ({
  coins,
  totalEarned,
  totalTaps,
  coinsPerTap,
  coinsPerSecond,
  upgrades,
  onTap,
  onUpgrade,
}) => {
  const [currentView, setCurrentView] = useState<"main" | "upgrades" | "boosts" | "achievements">("main")
  const [energy, setEnergy] = useState(100)
  const [maxEnergy, setMaxEnergy] = useState(100)
  const [tapStreak, setTapStreak] = useState(0)
  const [lastTapTime, setLastTapTime] = useState(0)
  const [comboMultiplier, setComboMultiplier] = useState(1)
  const [activeBoosts, setActiveBoosts] = useState<string[]>([])
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [boosts, setBoosts] = useState<Boost[]>([])

  useEffect(() => {
    const achievementsList: Achievement[] = [
      {
        id: "first-tap",
        name: "First Tap",
        description: "Make your first tap",
        target: 1,
        current: totalTaps,
        reward: 100,
        completed: totalTaps >= 1,
        emoji: "👆",
      },
      {
        id: "tap-master",
        name: "Tap Master",
        description: "Reach 1,000 total taps",
        target: 1000,
        current: totalTaps,
        reward: 5000,
        completed: totalTaps >= 1000,
        emoji: "🏆",
      },
      {
        id: "millionaire",
        name: "Millionaire",
        description: "Earn 1,000,000 total coins",
        target: 1000000,
        current: totalEarned,
        reward: 50000,
        completed: totalEarned >= 1000000,
        emoji: "💰",
      },
      {
        id: "speed-demon",
        name: "Speed Demon",
        description: "Achieve 50 tap streak",
        target: 50,
        current: tapStreak,
        reward: 10000,
        completed: tapStreak >= 50,
        emoji: "⚡",
      },
      {
        id: "upgrade-collector",
        name: "Upgrade Collector",
        description: "Own 10 total upgrades",
        target: 10,
        current: upgrades.reduce((sum, u) => sum + u.owned, 0),
        reward: 25000,
        completed: upgrades.reduce((sum, u) => sum + u.owned, 0) >= 10,
        emoji: "🔧",
      },
      {
        id: "passive-income",
        name: "Passive Income",
        description: "Reach 100 coins per second",
        target: 100,
        current: coinsPerSecond,
        reward: 15000,
        completed: coinsPerSecond >= 100,
        emoji: "💸",
      },
    ]
    setAchievements(achievementsList)
  }, [totalTaps, totalEarned, tapStreak, upgrades, coinsPerSecond])

  useEffect(() => {
    const boostsList: Boost[] = [
      {
        id: "golden-touch",
        name: "Golden Touch",
        description: "5x tap multiplier for 30 seconds",
        multiplier: 5,
        duration: 30000,
        cost: 1000,
        cooldown: 300000, // 5 minutes
        lastUsed: 0,
        emoji: "✨",
      },
      {
        id: "energy-drink",
        name: "Energy Drink",
        description: "Restore full energy and +50% for 60 seconds",
        multiplier: 1.5,
        duration: 60000,
        cost: 500,
        cooldown: 180000, // 3 minutes
        lastUsed: 0,
        emoji: "⚡",
      },
      {
        id: "lucky-charm",
        name: "Lucky Charm",
        description: "10% chance for 10x coins per tap for 45 seconds",
        multiplier: 1,
        duration: 45000,
        cost: 2000,
        cooldown: 600000, // 10 minutes
        lastUsed: 0,
        emoji: "🍀",
      },
      {
        id: "time-warp",
        name: "Time Warp",
        description: "3x passive income for 2 minutes",
        multiplier: 3,
        duration: 120000,
        cost: 1500,
        cooldown: 480000, // 8 minutes
        lastUsed: 0,
        emoji: "⏰",
      },
    ]
    setBoosts(boostsList)
  }, [])

  const handleEnhancedTap = () => {
    if (energy <= 0) return

    const now = Date.now()
    const timeSinceLastTap = now - lastTapTime

    // Update energy (costs 1 energy per tap)
    setEnergy((prev) => Math.max(0, prev - 1))

    // Update tap streak and combo system
    if (timeSinceLastTap < 1000) {
      // Within 1 second
      setTapStreak((prev) => prev + 1)
      if (tapStreak >= 10) {
        setComboMultiplier(Math.min(5, 1 + Math.floor(tapStreak / 10) * 0.5))
      }
    } else {
      setTapStreak(1)
      setComboMultiplier(1)
    }

    setLastTapTime(now)
    onTap()
  }

  useEffect(() => {
    const energyTimer = setInterval(() => {
      setEnergy((prev) => Math.min(maxEnergy, prev + 1))
    }, 2000) // Regenerate 1 energy every 2 seconds

    return () => clearInterval(energyTimer)
  }, [maxEnergy])

  useEffect(() => {
    const comboTimer = setTimeout(() => {
      if (Date.now() - lastTapTime > 2000) {
        setTapStreak(0)
        setComboMultiplier(1)
      }
    }, 2000)

    return () => clearTimeout(comboTimer)
  }, [lastTapTime])

  const useBoost = (boostId: string) => {
    const boost = boosts.find((b) => b.id === boostId)
    if (!boost || coins < boost.cost) return

    const now = Date.now()
    if (now - boost.lastUsed < boost.cooldown) return

    // Apply boost effects
    setActiveBoosts((prev) => [...prev, boostId])
    setBoosts((prev) => prev.map((b) => (b.id === boostId ? { ...b, lastUsed: now } : b)))

    // Special boost effects
    if (boostId === "energy-drink") {
      setEnergy(maxEnergy)
    }

    // Remove boost after duration
    setTimeout(() => {
      setActiveBoosts((prev) => prev.filter((id) => id !== boostId))
    }, boost.duration)

    onUpgrade(`boost-${boostId}`) // Deduct cost
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B"
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M"
    if (num >= 1000) return (num / 1000).toFixed(1) + "K"
    return num.toString()
  }

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const renderMainView = () => (
    <div className="space-y-6">
      {/* Enhanced Tapping Area with Energy and Combo System */}
      <div className="space-y-4">
        <CoinTapper
          coins={coins}
          totalEarned={totalEarned}
          coinsPerTap={coinsPerTap * comboMultiplier}
          coinsPerSecond={coinsPerSecond}
          onTap={handleEnhancedTap}
        />

        {/* Energy and Combo Display */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">
                {energy}/{maxEnergy}
              </div>
              <div className="text-xs text-white/60">Energy</div>
              <div className="w-full bg-white/20 rounded-full h-2 mt-1">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(energy / maxEnergy) * 100}%` }}
                />
              </div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">{tapStreak}</div>
              <div className="text-xs text-white/60">Tap Streak</div>
              <div className="text-xs text-orange-300 mt-1">
                {tapStreak >= 10 ? `${comboMultiplier.toFixed(1)}x Combo!` : "Keep tapping!"}
              </div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">{activeBoosts.length}</div>
              <div className="text-xs text-white/60">Active Boosts</div>
              <div className="text-xs text-purple-300 mt-1">{activeBoosts.length > 0 ? "Boosted!" : "No boosts"}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Panel */}
      <StatsPanel
        totalTaps={totalTaps}
        totalEarned={totalEarned}
        coinsPerSecond={coinsPerSecond}
        level={Math.floor(totalEarned / 1000) + 1}
      />
    </div>
  )

  const renderUpgradesView = () => (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
          <Zap className="w-6 h-6 text-yellow-400" />
          Power Upgrades
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upgrades.map((upgrade) => (
            <UpgradeCard
              key={upgrade.id}
              upgrade={upgrade}
              canAfford={coins >= upgrade.cost}
              onUpgrade={() => onUpgrade(upgrade.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )

  const renderBoostsView = () => (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
          <Star className="w-6 h-6 text-purple-400" />
          Power Boosts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {boosts.map((boost) => {
            const now = Date.now()
            const cooldownRemaining = Math.max(0, boost.cooldown - (now - boost.lastUsed))
            const canUse = coins >= boost.cost && cooldownRemaining === 0
            const isActive = activeBoosts.includes(boost.id)

            return (
              <button
                key={boost.id}
                onClick={() => useBoost(boost.id)}
                disabled={!canUse || isActive}
                className={`p-4 rounded-xl border transition-all duration-200 text-left ${
                  canUse && !isActive
                    ? "bg-white/10 border-white/20 hover:bg-white/20 hover:border-white/30 transform hover:scale-105"
                    : "bg-white/5 border-white/10 opacity-50 cursor-not-allowed"
                } ${isActive ? "bg-purple-500/20 border-purple-500/50 animate-pulse" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <div className="text-3xl">{boost.emoji}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-white">{boost.name}</h3>
                      {isActive && (
                        <span className="text-xs bg-purple-500 px-2 py-1 rounded-full text-white">ACTIVE</span>
                      )}
                    </div>
                    <p className="text-sm text-white/60 mb-2">{boost.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <span className="text-white/40">Cost: </span>
                        <span className="text-yellow-400 font-bold">{formatNumber(boost.cost)}</span>
                      </div>
                      {cooldownRemaining > 0 && (
                        <div className="text-xs text-red-400">Cooldown: {formatTime(cooldownRemaining)}</div>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )

  const renderAchievementsView = () => (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-400" />
          Achievements
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-4 rounded-xl border transition-all duration-200 ${
                achievement.completed
                  ? "bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/50"
                  : "bg-white/10 border-white/20"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">{achievement.emoji}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-white">{achievement.name}</h3>
                    {achievement.completed && (
                      <span className="text-xs bg-green-500 px-2 py-1 rounded-full text-white">COMPLETED</span>
                    )}
                  </div>
                  <p className="text-sm text-white/60 mb-2">{achievement.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="text-white/40">Progress: </span>
                      <span className="text-blue-400 font-bold">
                        {formatNumber(Math.min(achievement.current, achievement.target))}/
                        {formatNumber(achievement.target)}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="text-white/40">Reward: </span>
                      <span className="text-yellow-400 font-bold">{formatNumber(achievement.reward)}</span>
                    </div>
                  </div>
                  {!achievement.completed && (
                    <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (achievement.current / achievement.target) * 100)}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: "main", name: "Tap", emoji: "👆", color: "from-blue-500 to-cyan-500" },
            { id: "upgrades", name: "Upgrades", emoji: "⚡", color: "from-yellow-500 to-orange-500" },
            { id: "boosts", name: "Boosts", emoji: "🚀", color: "from-purple-500 to-pink-500" },
            { id: "achievements", name: "Goals", emoji: "🏆", color: "from-green-500 to-emerald-500" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id as any)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 ${
                currentView === tab.id
                  ? `bg-gradient-to-r ${tab.color} text-white shadow-lg scale-105`
                  : "bg-white/10 text-white/60 hover:bg-white/20 hover:scale-105"
              }`}
            >
              <span className="text-xl">{tab.emoji}</span>
              <span className="text-xs font-bold">{tab.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Views */}
      {currentView === "main" && renderMainView()}
      {currentView === "upgrades" && renderUpgradesView()}
      {currentView === "boosts" && renderBoostsView()}
      {currentView === "achievements" && renderAchievementsView()}
    </div>
  )
}

export default TapPage
