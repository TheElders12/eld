"use client"

import type React from "react"
import { Lock, Zap, Coins, TrendingUp, Users, Battery, Gauge, Shield, Rocket } from "lucide-react"

interface Upgrade {
  id: string
  name: string
  description: string
  cost: number
  multiplier: number
  icon: React.ReactNode
  owned: number
  maxOwned?: number
}

interface UpgradeCardProps {
  upgrade: Upgrade
  canAfford: boolean
  onUpgrade: () => void
}

const UpgradeCard: React.FC<UpgradeCardProps> = ({ upgrade, canAfford, onUpgrade }) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B"
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M"
    if (num >= 1000) return (num / 1000).toFixed(1) + "K"
    return num.toString()
  }

  const isMaxed = upgrade.maxOwned && upgrade.owned >= upgrade.maxOwned

  const getUpgradeIcon = (id: string) => {
    switch (id) {
      case "tap-power":
        return <Zap className="w-5 h-5" />
      case "auto-miner":
        return <Coins className="w-5 h-5" />
      case "boost-multiplier":
        return <TrendingUp className="w-5 h-5" />
      case "social-power":
        return <Users className="w-5 h-5" />
      case "energy-capacity":
        return <Battery className="w-5 h-5" />
      case "energy-regen":
        return <Gauge className="w-5 h-5" />
      case "critical-chance":
        return <Shield className="w-5 h-5" />
      case "combo-master":
        return <Rocket className="w-5 h-5" />
      default:
        return <Zap className="w-5 h-5" />
    }
  }

  const getUpgradeEffect = (id: string, multiplier: number) => {
    switch (id) {
      case "tap-power":
        return `+${multiplier} per tap`
      case "auto-miner":
        return `+${multiplier}/sec`
      case "boost-multiplier":
        return `${multiplier}x multiplier`
      case "social-power":
        return `+${multiplier} tap power`
      case "energy-capacity":
        return `+${multiplier} max energy`
      case "energy-regen":
        return `${multiplier}x regen speed`
      case "critical-chance":
        return `+${multiplier}% crit chance`
      case "combo-master":
        return `+${multiplier}% combo bonus`
      default:
        return `+${multiplier} effect`
    }
  }

  const getUpgradeColor = (id: string) => {
    switch (id) {
      case "tap-power":
        return "from-yellow-500 to-orange-500"
      case "auto-miner":
        return "from-green-500 to-emerald-500"
      case "boost-multiplier":
        return "from-purple-500 to-pink-500"
      case "social-power":
        return "from-blue-500 to-cyan-500"
      case "energy-capacity":
        return "from-indigo-500 to-purple-500"
      case "energy-regen":
        return "from-teal-500 to-green-500"
      case "critical-chance":
        return "from-red-500 to-orange-500"
      case "combo-master":
        return "from-pink-500 to-rose-500"
      default:
        return "from-gray-500 to-gray-600"
    }
  }

  return (
    <button
      onClick={onUpgrade}
      disabled={!canAfford || isMaxed}
      className={`w-full p-4 rounded-xl border transition-all duration-200 text-left group ${
        canAfford && !isMaxed
          ? "bg-white/10 border-white/20 hover:bg-white/20 hover:border-white/30 transform hover:scale-105 hover:shadow-xl"
          : "bg-white/5 border-white/10 opacity-50 cursor-not-allowed"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
            canAfford && !isMaxed
              ? `bg-gradient-to-r ${getUpgradeColor(upgrade.id)} group-hover:scale-110`
              : "bg-gray-600"
          }`}
        >
          {canAfford && !isMaxed ? getUpgradeIcon(upgrade.id) : <Lock className="w-5 h-5" />}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-bold text-white group-hover:text-yellow-300 transition-colors">{upgrade.name}</h3>
            {upgrade.owned > 0 && (
              <span
                className={`text-xs px-2 py-1 rounded-full transition-all ${
                  canAfford && !isMaxed
                    ? "bg-purple-500/30 text-purple-300 group-hover:bg-purple-500/50"
                    : "bg-gray-500/30 text-gray-400"
                }`}
              >
                Level {upgrade.owned}
              </span>
            )}
          </div>

          <p className="text-sm text-white/60 mb-3 group-hover:text-white/80 transition-colors">
            {upgrade.description}
          </p>

          <div className="flex items-center justify-between mb-2">
            <div className="text-sm">
              <span className="text-white/40">Cost: </span>
              <span className="text-yellow-400 font-bold group-hover:text-yellow-300 transition-colors">
                {formatNumber(upgrade.cost)}
              </span>
            </div>

            <div
              className={`text-xs font-bold transition-colors ${
                canAfford && !isMaxed ? "text-green-400 group-hover:text-green-300" : "text-gray-400"
              }`}
            >
              {getUpgradeEffect(upgrade.id, upgrade.multiplier)}
            </div>
          </div>

          {upgrade.owned > 0 && upgrade.maxOwned && (
            <div className="w-full bg-white/20 rounded-full h-2 mb-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 bg-gradient-to-r ${getUpgradeColor(upgrade.id)}`}
                style={{ width: `${(upgrade.owned / upgrade.maxOwned) * 100}%` }}
              />
            </div>
          )}

          {isMaxed && (
            <div className="mt-2 text-xs text-green-400 font-bold animate-pulse">⭐ MAX LEVEL REACHED ⭐</div>
          )}

          {!isMaxed && upgrade.owned > 0 && (
            <div className="text-xs text-white/40 mt-1">
              Next: {getUpgradeEffect(upgrade.id, upgrade.multiplier)}
              (Total: {getUpgradeEffect(upgrade.id, upgrade.multiplier * (upgrade.owned + 1))})
            </div>
          )}
        </div>
      </div>
    </button>
  )
}

export default UpgradeCard
