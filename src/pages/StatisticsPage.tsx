"use client"

import type React from "react"
import { useState } from "react"
import { BarChart3, TrendingUp, Activity, Clock, Award, Trophy, Gem, MousePointer, Coins, Gamepad2 } from "lucide-react"

interface StatisticsPageProps {
  totalTaps: number
  totalEarned: number
  coinsPerSecond: number
  level: number
  cards: any[]
  achievements: any[]
  battleStats: any
}

interface DetailedStats {
  gameplay: {
    totalPlayTime: number
    sessionsPlayed: number
    averageSessionLength: number
    longestSession: number
    dailyStreak: number
    maxDailyStreak: number
  }
  earnings: {
    totalEarned: number
    passiveEarnings: number
    activeEarnings: number
    upgradeSpent: number
    netProfit: number
    bestHour: number
    bestDay: number
  }
  cards: {
    totalOwned: number
    totalUpgrades: number
    fusionAttempts: number
    fusionSuccesses: number
    rareCardsOwned: number
    legendaryCardsOwned: number
    mythicCardsOwned: number
  }
  minigames: {
    totalPlayed: number
    totalWins: number
    bestScore: number
    averageScore: number
    perfectGames: number
    timeSpent: number
  }
  battles: {
    totalBattles: number
    wins: number
    losses: number
    winRate: number
    bestStreak: number
    tournamentsWon: number
    rating: number
  }
}

const StatisticsPage: React.FC<StatisticsPageProps> = ({
  totalTaps,
  totalEarned,
  coinsPerSecond,
  level,
  cards,
  achievements,
  battleStats,
}) => {
  const [currentView, setCurrentView] = useState<"overview" | "detailed" | "achievements" | "trends" | "comparisons">(
    "overview",
  )
  const [timeRange, setTimeRange] = useState<"today" | "week" | "month" | "all">("week")
  const [detailedStats, setDetailedStats] = useState<DetailedStats>({
    gameplay: {
      totalPlayTime: 45600000, // 12.67 hours in ms
      sessionsPlayed: 127,
      averageSessionLength: 359000, // ~6 minutes
      longestSession: 2700000, // 45 minutes
      dailyStreak: 12,
      maxDailyStreak: 28,
    },
    earnings: {
      totalEarned: totalEarned,
      passiveEarnings: Math.floor(totalEarned * 0.65),
      activeEarnings: Math.floor(totalEarned * 0.35),
      upgradeSpent: Math.floor(totalEarned * 0.4),
      netProfit: Math.floor(totalEarned * 0.6),
      bestHour: 45000,
      bestDay: 890000,
    },
    cards: {
      totalOwned: cards?.filter((c) => c.level > 0).length || 0,
      totalUpgrades: cards?.reduce((sum, c) => sum + c.level, 0) || 0,
      fusionAttempts: 23,
      fusionSuccesses: 15,
      rareCardsOwned: cards?.filter((c) => c.level > 0 && c.rarity === "Rare").length || 0,
      legendaryCardsOwned: cards?.filter((c) => c.level > 0 && c.rarity === "Legendary").length || 0,
      mythicCardsOwned: cards?.filter((c) => c.level > 0 && c.rarity === "Mythic").length || 0,
    },
    minigames: {
      totalPlayed: 89,
      totalWins: 67,
      bestScore: 2850,
      averageScore: 1420,
      perfectGames: 12,
      timeSpent: 18900000, // ~5.25 hours
    },
    battles: {
      totalBattles: battleStats?.totalBattles || 59,
      wins: battleStats?.wins || 47,
      losses: battleStats?.losses || 12,
      winRate: battleStats?.wins ? (battleStats.wins / (battleStats.wins + battleStats.losses)) * 100 : 79.7,
      bestStreak: battleStats?.winStreak || 23,
      tournamentsWon: battleStats?.tournamentWins || 3,
      rating: battleStats?.rating || 1847,
    },
  })

  const formatNumber = (num: number) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B"
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M"
    if (num >= 1000) return (num / 1000).toFixed(1) + "K"
    return num.toString()
  }

  const formatTime = (ms: number) => {
    const hours = Math.floor(ms / 3600000)
    const minutes = Math.floor((ms % 3600000) / 60000)
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`
  }

  const renderOverviewView = () => (
    <div className="space-y-6">
      {/* Key Performance Indicators */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-2xl p-6 border border-white/20 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-white" />
          Performance Overview
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-400" />
            <div className="text-2xl font-bold text-white">{formatNumber(totalEarned)}</div>
            <div className="text-xs text-white/60">Total Earned</div>
            <div className="text-xs text-green-400 mt-1">+{formatNumber(coinsPerSecond)}/sec</div>
          </div>

          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <MousePointer className="w-8 h-8 mx-auto mb-2 text-blue-400" />
            <div className="text-2xl font-bold text-white">{formatNumber(totalTaps)}</div>
            <div className="text-xs text-white/60">Total Taps</div>
            <div className="text-xs text-blue-400 mt-1">Level {level}</div>
          </div>

          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <Clock className="w-8 h-8 mx-auto mb-2 text-purple-400" />
            <div className="text-2xl font-bold text-white">{formatTime(detailedStats.gameplay.totalPlayTime)}</div>
            <div className="text-xs text-white/60">Play Time</div>
            <div className="text-xs text-purple-400 mt-1">{detailedStats.gameplay.sessionsPlayed} sessions</div>
          </div>

          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
            <div className="text-2xl font-bold text-white">{detailedStats.battles.wins}</div>
            <div className="text-xs text-white/60">Battle Wins</div>
            <div className="text-xs text-yellow-400 mt-1">{formatPercentage(detailedStats.battles.winRate)} rate</div>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Earnings Breakdown */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Coins className="w-5 h-5 text-yellow-400" />
            Earnings Analysis
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-white/60">Passive Income:</span>
              <span className="text-green-400 font-bold">{formatNumber(detailedStats.earnings.passiveEarnings)}</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${(detailedStats.earnings.passiveEarnings / totalEarned) * 100}%` }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-white/60">Active Income:</span>
              <span className="text-blue-400 font-bold">{formatNumber(detailedStats.earnings.activeEarnings)}</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full"
                style={{ width: `${(detailedStats.earnings.activeEarnings / totalEarned) * 100}%` }}
              />
            </div>

            <div className="bg-white/10 rounded-lg p-3 mt-4">
              <div className="text-sm text-white/60 mb-1">Best Performance</div>
              <div className="text-white font-bold">Best Hour: {formatNumber(detailedStats.earnings.bestHour)}</div>
              <div className="text-white font-bold">Best Day: {formatNumber(detailedStats.earnings.bestDay)}</div>
            </div>
          </div>
        </div>

        {/* Card Collection Stats */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Gem className="w-5 h-5 text-purple-400" />
            Card Collection
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white/60">Total Cards:</span>
              <span className="text-white font-bold">{detailedStats.cards.totalOwned}/50</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="bg-blue-500/20 rounded p-2 text-center">
                <div className="text-blue-400 font-bold">{detailedStats.cards.rareCardsOwned}</div>
                <div className="text-white/60 text-xs">Rare</div>
              </div>
              <div className="bg-purple-500/20 rounded p-2 text-center">
                <div className="text-purple-400 font-bold">{detailedStats.cards.legendaryCardsOwned}</div>
                <div className="text-white/60 text-xs">Legendary</div>
              </div>
            </div>

            <div className="bg-pink-500/20 rounded p-2 text-center">
              <div className="text-pink-400 font-bold">{detailedStats.cards.mythicCardsOwned}</div>
              <div className="text-white/60 text-xs">Mythic Cards</div>
            </div>

            <div className="bg-white/10 rounded-lg p-3 mt-4">
              <div className="text-sm text-white/60 mb-1">Fusion Success</div>
              <div className="text-white font-bold">
                {detailedStats.cards.fusionSuccesses}/{detailedStats.cards.fusionAttempts}(
                {formatPercentage((detailedStats.cards.fusionSuccesses / detailedStats.cards.fusionAttempts) * 100)})
              </div>
            </div>
          </div>
        </div>

        {/* Gaming Performance */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-orange-400" />
            Gaming Performance
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white/60">Mini Games:</span>
              <span className="text-white font-bold">
                {detailedStats.minigames.totalWins}/{detailedStats.minigames.totalPlayed}
              </span>
            </div>

            <div className="w-full bg-white/20 rounded-full h-2">
              <div
                className="bg-orange-500 h-2 rounded-full"
                style={{ width: `${(detailedStats.minigames.totalWins / detailedStats.minigames.totalPlayed) * 100}%` }}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-white/60">Battle Rating:</span>
              <span className="text-yellow-400 font-bold">{detailedStats.battles.rating}</span>
            </div>

            <div className="bg-white/10 rounded-lg p-3">
              <div className="text-sm text-white/60 mb-1">Records</div>
              <div className="text-white font-bold text-sm">
                Best Score: {formatNumber(detailedStats.minigames.bestScore)}
              </div>
              <div className="text-white font-bold text-sm">Win Streak: {detailedStats.battles.bestStreak}</div>
              <div className="text-white font-bold text-sm">Perfect Games: {detailedStats.minigames.perfectGames}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderDetailedView = () => (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
        <div className="flex items-center gap-2">
          {["today", "week", "month", "all"].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range as any)}
              className={`px-4 py-2 rounded-lg font-bold transition-all ${
                timeRange === range ? "bg-purple-500 text-white" : "bg-white/10 text-white/60 hover:bg-white/20"
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gameplay Analytics */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-green-400" />
            Gameplay Analytics
          </h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-lg p-3">
                <div className="text-2xl font-bold text-green-400">{detailedStats.gameplay.sessionsPlayed}</div>
                <div className="text-xs text-white/60">Total Sessions</div>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <div className="text-2xl font-bold text-blue-400">
                  {formatTime(detailedStats.gameplay.averageSessionLength)}
                </div>
                <div className="text-xs text-white/60">Avg Session</div>
              </div>
            </div>

            <div className="bg-white/10 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/60">Daily Streak:</span>
                <span className="text-orange-400 font-bold">{detailedStats.gameplay.dailyStreak} days</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-orange-500 h-2 rounded-full"
                  style={{
                    width: `${(detailedStats.gameplay.dailyStreak / detailedStats.gameplay.maxDailyStreak) * 100}%`,
                  }}
                />
              </div>
              <div className="text-xs text-white/60 mt-1">Best: {detailedStats.gameplay.maxDailyStreak} days</div>
            </div>

            <div className="bg-white/10 rounded-lg p-3">
              <div className="text-white/60 text-sm mb-1">Longest Session</div>
              <div className="text-white font-bold">{formatTime(detailedStats.gameplay.longestSession)}</div>
            </div>
          </div>
        </div>

        {/* Financial Analytics */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-yellow-400" />
            Financial Analytics
          </h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-500/20 rounded-lg p-3">
                <div className="text-2xl font-bold text-green-400">
                  {formatNumber(detailedStats.earnings.netProfit)}
                </div>
                <div className="text-xs text-white/60">Net Profit</div>
              </div>
              <div className="bg-red-500/20 rounded-lg p-3">
                <div className="text-2xl font-bold text-red-400">
                  {formatNumber(detailedStats.earnings.upgradeSpent)}
                </div>
                <div className="text-xs text-white/60">Spent</div>
              </div>
            </div>

            <div className="bg-white/10 rounded-lg p-3">
              <div className="text-white/60 text-sm mb-2">Income Distribution</div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/60">Passive:</span>
                  <span className="text-green-400 font-bold">
                    {formatPercentage((detailedStats.earnings.passiveEarnings / totalEarned) * 100)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/60">Active:</span>
                  <span className="text-blue-400 font-bold">
                    {formatPercentage((detailedStats.earnings.activeEarnings / totalEarned) * 100)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 rounded-lg p-3">
              <div className="text-white/60 text-sm mb-1">Peak Performance</div>
              <div className="text-white font-bold">Best Hour: {formatNumber(detailedStats.earnings.bestHour)}</div>
              <div className="text-white font-bold">Best Day: {formatNumber(detailedStats.earnings.bestDay)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderAchievementsView = () => (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Award className="w-6 h-6 text-yellow-400" />
          Achievement Progress
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              name: "Tap Master",
              progress: 85,
              total: 100,
              reward: 5000,
              icon: "👆",
              description: "Master the art of tapping",
            },
            {
              name: "Card Collector",
              progress: 42,
              total: 50,
              reward: 25000,
              icon: "🃏",
              description: "Collect all available cards",
            },
            {
              name: "Battle Champion",
              progress: 67,
              total: 100,
              reward: 50000,
              icon: "🏆",
              description: "Win 100 battles",
            },
            {
              name: "Fusion Expert",
              progress: 15,
              total: 25,
              reward: 75000,
              icon: "🧪",
              description: "Complete 25 successful fusions",
            },
            {
              name: "Millionaire",
              progress: 78,
              total: 100,
              reward: 100000,
              icon: "💰",
              description: "Earn 1 million coins",
            },
            {
              name: "Speed Demon",
              progress: 34,
              total: 50,
              reward: 15000,
              icon: "⚡",
              description: "Achieve 50 tap streak",
            },
            {
              name: "Tournament Victor",
              progress: 3,
              total: 10,
              reward: 200000,
              icon: "👑",
              description: "Win 10 tournaments",
            },
            {
              name: "Legendary Collector",
              progress: 8,
              total: 15,
              reward: 500000,
              icon: "💎",
              description: "Own 15 legendary cards",
            },
            {
              name: "Perfect Player",
              progress: 12,
              total: 20,
              reward: 300000,
              icon: "⭐",
              description: "Achieve 20 perfect games",
            },
          ].map((achievement, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border transition-all duration-200 ${
                achievement.progress >= achievement.total
                  ? "bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/50"
                  : "bg-white/10 border-white/20"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">{achievement.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-white">{achievement.name}</h3>
                    {achievement.progress >= achievement.total && (
                      <span className="text-xs bg-green-500 px-2 py-1 rounded-full text-white">COMPLETE</span>
                    )}
                  </div>
                  <p className="text-sm text-white/60 mb-2">{achievement.description}</p>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm">
                      <span className="text-white/40">Progress: </span>
                      <span className="text-blue-400 font-bold">
                        {achievement.progress}/{achievement.total}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="text-yellow-400 font-bold">{formatNumber(achievement.reward)}</span>
                    </div>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (achievement.progress / achievement.total) * 100)}%` }}
                    />
                  </div>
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
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-6 border border-white/20 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <BarChart3 className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Advanced Statistics</h1>
            <p className="text-white/80">Comprehensive analytics and performance insights</p>
          </div>
        </div>
      </div>

      {/* View Selector */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: "overview", name: "Overview", emoji: "📊", color: "from-blue-500 to-cyan-500" },
            { id: "detailed", name: "Detailed", emoji: "📈", color: "from-green-500 to-emerald-500" },
            { id: "achievements", name: "Achievements", emoji: "🏆", color: "from-yellow-500 to-orange-500" },
          ].map((view) => (
            <button
              key={view.id}
              onClick={() => setCurrentView(view.id as any)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 ${
                currentView === view.id
                  ? `bg-gradient-to-r ${view.color} text-white shadow-lg scale-105`
                  : "bg-white/10 text-white/60 hover:bg-white/20 hover:scale-105"
              }`}
            >
              <span className="text-xl">{view.emoji}</span>
              <span className="text-xs font-bold">{view.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {currentView === "overview" && renderOverviewView()}
      {currentView === "detailed" && renderDetailedView()}
      {currentView === "achievements" && renderAchievementsView()}
    </div>
  )
}

export default StatisticsPage
