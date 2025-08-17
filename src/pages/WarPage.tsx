import React, { useState, useEffect } from 'react';
import { 
  Swords, Users, Trophy, Zap, Shield, Target, Crown, Star, Flame, 
  Sword, Crosshair, Timer, Award, Medal, Gamepad2, ChevronRight,
  TrendingUp, BarChart3, Activity, Sparkles, Lock, Gift
} from 'lucide-react';

interface WarPageProps {
  level: number;
  totalEarned: number;
}

interface BattleResult {
  won: boolean;
  coinsEarned: number;
  experienceGained: number;
  opponent: string;
  battleType: string;
  timestamp: number;
}

interface Tournament {
  id: string;
  name: string;
  entryFee: number;
  prize: number;
  participants: number;
  maxParticipants: number;
  difficulty: 'Bronze' | 'Silver' | 'Gold' | 'Diamond' | 'Mythic';
  timeLeft: number;
  status: 'upcoming' | 'active' | 'ended';
}

interface ClanWar {
  id: string;
  name: string;
  clanA: string;
  clanB: string;
  scoreA: number;
  scoreB: string;
  timeLeft: number;
  reward: number;
}

interface PlayerStats {
  wins: number;
  losses: number;
  winStreak: number;
  rating: number;
  rank: string;
  totalBattles: number;
  totalDamage: number;
  criticalHits: number;
  perfectWins: number;
  tournamentWins: number;
}

const WarPage: React.FC<WarPageProps> = ({ level, totalEarned }) => {
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const [battleHistory, setBattleHistory] = useState<BattleResult[]>([]);
  const [currentView, setCurrentView] = useState<'battles' | 'tournaments' | 'clans' | 'leaderboard' | 'stats'>('battles');
  const [playerStats, setPlayerStats] = useState<PlayerStats>({
    wins: 47,
    losses: 12,
    winStreak: 8,
    rating: 1847,
    rank: 'Gold II',
    totalBattles: 59,
    totalDamage: 125000,
    criticalHits: 234,
    perfectWins: 15,
    tournamentWins: 3
  });
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [clanWars, setClanWars] = useState<ClanWar[]>([]);

  useEffect(() => {
    initializeTournaments();
    initializeClanWars();
    loadBattleHistory();
  }, []);

  const initializeTournaments = () => {
    setTournaments([
      {
        id: 'bronze_blitz',
        name: 'Bronze Blitz',
        entryFee: 2500,
        prize: 25000,
        participants: 28,
        maxParticipants: 32,
        difficulty: 'Bronze',
        timeLeft: 1800,
        status: 'active'
      },
      {
        id: 'silver_storm',
        name: 'Silver Storm',
        entryFee: 7500,
        prize: 75000,
        participants: 51,
        maxParticipants: 64,
        difficulty: 'Silver',
        timeLeft: 3600,
        status: 'active'
      },
      {
        id: 'gold_glory',
        name: 'Gold Glory Championship',
        entryFee: 25000,
        prize: 250000,
        participants: 14,
        maxParticipants: 16,
        difficulty: 'Gold',
        timeLeft: 7200,
        status: 'upcoming'
      },
      {
        id: 'diamond_dynasty',
        name: 'Diamond Dynasty',
        entryFee: 75000,
        prize: 750000,
        participants: 5,
        maxParticipants: 8,
        difficulty: 'Diamond',
        timeLeft: 14400,
        status: 'upcoming'
      },
      {
        id: 'mythic_masters',
        name: 'Mythic Masters',
        entryFee: 250000,
        prize: 2500000,
        participants: 1,
        maxParticipants: 4,
        difficulty: 'Mythic',
        timeLeft: 86400,
        status: 'upcoming'
      }
    ]);
  };

  const initializeClanWars = () => {
    setClanWars([
      {
        id: 'war1',
        name: 'Emoji Legends vs Tap Masters',
        clanA: 'Emoji Legends',
        clanB: 'Tap Masters',
        scoreA: 1247,
        scoreB: '1156',
        timeLeft: 43200,
        reward: 500000
      },
      {
        id: 'war2',
        name: 'Diamond Hands vs Moon Walkers',
        clanA: 'Diamond Hands',
        clanB: 'Moon Walkers',
        scoreA: 892,
        scoreB: '934',
        timeLeft: 28800,
        reward: 750000
      }
    ]);
  };

  const loadBattleHistory = () => {
    const saved = localStorage.getItem('battle_history');
    if (saved) {
      setBattleHistory(JSON.parse(saved));
    }
  };

  const battleModes = [
    {
      id: 'quick_battle',
      title: 'Quick Battle',
      description: 'Fast-paced 1v1 emoji combat',
      icon: '⚡',
      duration: '2 min',
      reward: '1000-3000',
      difficulty: 'Easy',
      color: 'from-green-500 to-emerald-600',
      players: '1v1',
      winRate: '75%'
    },
    {
      id: 'emoji_duel',
      title: 'Emoji Duel',
      description: 'Strategic emoji combination battles',
      icon: '🎯',
      duration: '5 min',
      reward: '2500-7500',
      difficulty: 'Medium',
      color: 'from-blue-500 to-cyan-600',
      players: '1v1',
      winRate: '68%'
    },
    {
      id: 'battle_royale',
      title: 'Battle Royale',
      description: 'Last emoji standing wins all',
      icon: '👑',
      duration: '10 min',
      reward: '5000-15000',
      difficulty: 'Hard',
      color: 'from-purple-500 to-pink-600',
      players: '1v8',
      winRate: '45%'
    },
    {
      id: 'clan_war',
      title: 'Clan War',
      description: 'Epic team-based emoji warfare',
      icon: '⚔️',
      duration: '30 min',
      reward: '10000-50000',
      difficulty: 'Expert',
      color: 'from-red-500 to-orange-600',
      players: '5v5',
      winRate: '62%'
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-400/20 text-green-400';
      case 'Medium': return 'bg-yellow-400/20 text-yellow-400';
      case 'Hard': return 'bg-orange-400/20 text-orange-400';
      case 'Expert': return 'bg-red-400/20 text-red-400';
      default: return 'bg-gray-400/20 text-gray-400';
    }
  };

  const getTournamentColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Bronze': return 'from-amber-600 to-yellow-700';
      case 'Silver': return 'from-gray-400 to-gray-600';
      case 'Gold': return 'from-yellow-400 to-yellow-600';
      case 'Diamond': return 'from-cyan-400 to-blue-600';
      case 'Mythic': return 'from-pink-400 to-purple-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  const handleBattleStart = (mode: any) => {
    setSelectedMode(mode.id);
    setTimeout(() => {
      const won = Math.random() > 0.25;
      const baseReward = parseInt(mode.reward.split('-')[0]);
      const maxReward = parseInt(mode.reward.split('-')[1]);
      const coinsEarned = won ? Math.floor(Math.random() * (maxReward - baseReward) + baseReward) : Math.floor(baseReward * 0.1);
      
      const result: BattleResult = {
        won,
        coinsEarned,
        experienceGained: won ? 75 : 25,
        opponent: `EmojiMaster${Math.floor(Math.random() * 9999)}`,
        battleType: mode.title,
        timestamp: Date.now()
      };
      
      setBattleHistory(prev => [result, ...prev.slice(0, 19)]);
      localStorage.setItem('battle_history', JSON.stringify([result, ...battleHistory.slice(0, 19)]));
      
      if (won) {
        setPlayerStats(prev => ({
          ...prev,
          wins: prev.wins + 1,
          winStreak: prev.winStreak + 1,
          rating: prev.rating + (25 + Math.floor(Math.random() * 15)),
          totalBattles: prev.totalBattles + 1,
          totalDamage: prev.totalDamage + Math.floor(Math.random() * 5000) + 2000,
          criticalHits: prev.criticalHits + Math.floor(Math.random() * 3) + 1
        }));
      } else {
        setPlayerStats(prev => ({
          ...prev,
          losses: prev.losses + 1,
          winStreak: 0,
          rating: Math.max(0, prev.rating - (10 + Math.floor(Math.random() * 10))),
          totalBattles: prev.totalBattles + 1,
          totalDamage: prev.totalDamage + Math.floor(Math.random() * 2000) + 500
        }));
      }
      
      setSelectedMode(null);
    }, 4000);
  };

  const renderBattlesView = () => (
    <div className="space-y-6">
      {/* Battle Modes */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Swords className="w-6 h-6 text-red-400" />
          Battle Arena
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {battleModes.map((mode) => (
            <div
              key={mode.id}
              onClick={() => handleBattleStart(mode)}
              className={`bg-gradient-to-r ${mode.color} rounded-xl p-6 border border-white/20 hover:scale-105 transition-all duration-300 cursor-pointer group shadow-xl`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-4xl">{mode.icon}</div>
                <div className="text-right">
                  <div className="text-white/80 text-sm">{mode.players}</div>
                  <div className="text-green-300 text-sm font-bold">Win: {mode.winRate}</div>
                </div>
              </div>
              
              <h3 className="font-bold text-white text-xl mb-2 group-hover:text-yellow-200 transition-colors">
                {mode.title}
              </h3>
              
              <p className="text-sm text-white/90 mb-4">{mode.description}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/20 rounded-lg p-2">
                  <div className="text-xs text-white/70">Duration</div>
                  <div className="text-sm text-white font-bold">{mode.duration}</div>
                </div>
                
                <div className="bg-black/20 rounded-lg p-2">
                  <div className="text-xs text-white/70">Reward</div>
                  <div className="text-sm text-yellow-200 font-bold">{mode.reward}</div>
                </div>
              </div>
              
              <div className="mt-3 flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(mode.difficulty)}`}>
                  {mode.difficulty}
                </span>
                <ChevronRight className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Player Combat Stats */}
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 rounded-2xl p-6 border border-white/20 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Sword className="w-6 h-6 text-white" />
          Combat Statistics
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
            <div className="text-2xl font-bold text-white">{playerStats.wins}</div>
            <div className="text-sm text-white/60">Victories</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <Target className="w-8 h-8 mx-auto mb-2 text-purple-400" />
            <div className="text-2xl font-bold text-white">{playerStats.rating}</div>
            <div className="text-sm text-white/60">Rating</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <Flame className="w-8 h-8 mx-auto mb-2 text-orange-400" />
            <div className="text-2xl font-bold text-white">{playerStats.winStreak}</div>
            <div className="text-sm text-white/60">Win Streak</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <Crown className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
            <div className="text-2xl font-bold text-white">{playerStats.rank}</div>
            <div className="text-sm text-white/60">Rank</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTournamentsView = () => (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Crown className="w-6 h-6 text-yellow-400" />
          Active Tournaments
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tournaments.map((tournament) => (
            <div
              key={tournament.id}
              className={`bg-gradient-to-br ${getTournamentColor(tournament.difficulty)} rounded-xl p-4 border border-white/20 hover:scale-105 transition-all duration-300 shadow-xl`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-white text-lg">{tournament.name}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  tournament.status === 'active' ? 'bg-green-500/30 text-green-300' :
                  tournament.status === 'upcoming' ? 'bg-blue-500/30 text-blue-300' :
                  'bg-gray-500/30 text-gray-300'
                }`}>
                  {tournament.status}
                </span>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/80">Entry Fee:</span>
                  <span className="text-sm text-white font-bold">{formatNumber(tournament.entryFee)}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/80">Prize Pool:</span>
                  <span className="text-sm text-yellow-200 font-bold">{formatNumber(tournament.prize)}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/80">Players:</span>
                  <span className="text-sm text-white">{tournament.participants}/{tournament.maxParticipants}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/80">Time:</span>
                  <span className="text-sm text-white">{formatTime(tournament.timeLeft)}</span>
                </div>
              </div>
              
              <div className="w-full bg-black/30 rounded-full h-3 mb-4">
                <div 
                  className="bg-white h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(tournament.participants / tournament.maxParticipants) * 100}%` }}
                />
              </div>
              
              <button
                onClick={() => alert(`Tournament registration: ${tournament.entryFee} coins`)}
                disabled={tournament.status !== 'active' && tournament.status !== 'upcoming'}
                className={`w-full py-2 rounded-lg font-bold transition-all ${
                  tournament.status === 'active' || tournament.status === 'upcoming'
                    ? 'bg-white/20 hover:bg-white/30 text-white hover:scale-105'
                    : 'bg-gray-600/50 text-gray-400 cursor-not-allowed'
                }`}
              >
                {tournament.status === 'active' ? 'Join Now' : 
                 tournament.status === 'upcoming' ? 'Register' : 'Ended'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderLeaderboardView = () => (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-400" />
          Global War Leaderboard
        </h2>
        
        <div className="space-y-3">
          {[
            { rank: 1, name: 'EmojiLegend', rating: 3247, wins: 287, emoji: '👑', streak: 23, clan: 'Emoji Legends' },
            { rank: 2, name: 'TapMaster', rating: 3156, wins: 264, emoji: '🥇', streak: 15, clan: 'Tap Masters' },
            { rank: 3, name: 'DiamondHands', rating: 2987, wins: 251, emoji: '💎', streak: 12, clan: 'Diamond Hands' },
            { rank: 4, name: 'MoonWalker', rating: 2834, wins: 238, emoji: '🌙', streak: 8, clan: 'Moon Walkers' },
            { rank: 5, name: 'CryptoKing', rating: 2756, wins: 225, emoji: '👨‍💼', streak: 18, clan: 'Crypto Kings' },
            { rank: 6, name: 'You', rating: playerStats.rating, wins: playerStats.wins, emoji: '🎯', streak: playerStats.winStreak, clan: 'Solo Player' }
          ].map((player) => (
            <div
              key={player.rank}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                player.name === 'You' 
                  ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/50 shadow-lg scale-105' 
                  : 'bg-white/10 border-white/20 hover:bg-white/15'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                player.rank === 1 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                player.rank === 2 ? 'bg-gradient-to-r from-gray-300 to-gray-500' :
                player.rank === 3 ? 'bg-gradient-to-r from-amber-600 to-yellow-700' :
                'bg-gradient-to-r from-blue-500 to-purple-600'
              }`}>
                {player.rank}
              </div>
              
              <div className="text-3xl">{player.emoji}</div>
              
              <div className="flex-1">
                <div className={`font-bold text-lg ${player.name === 'You' ? 'text-purple-300' : 'text-white'}`}>
                  {player.name}
                </div>
                <div className="text-sm text-white/60">{player.wins} wins • {player.streak} streak</div>
                <div className="text-xs text-blue-400">{player.clan}</div>
              </div>
              
              <div className="text-right">
                <div className="font-bold text-yellow-400 text-lg">{player.rating}</div>
                <div className="text-xs text-white/60">Rating</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStatsView = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-6 border border-white/20 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-white" />
          Detailed Combat Analytics
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <Activity className="w-8 h-8 mx-auto mb-2 text-green-400" />
            <div className="text-xl font-bold text-white">{formatNumber(playerStats.totalDamage)}</div>
            <div className="text-xs text-white/60">Total Damage</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <Crosshair className="w-8 h-8 mx-auto mb-2 text-red-400" />
            <div className="text-xl font-bold text-white">{playerStats.criticalHits}</div>
            <div className="text-xs text-white/60">Critical Hits</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <Star className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
            <div className="text-xl font-bold text-white">{playerStats.perfectWins}</div>
            <div className="text-xs text-white/60">Perfect Wins</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-4 text-center backdrop-blur-sm">
            <Medal className="w-8 h-8 mx-auto mb-2 text-purple-400" />
            <div className="text-xl font-bold text-white">{playerStats.tournamentWins}</div>
            <div className="text-xs text-white/60">Tournament Wins</div>
          </div>
        </div>
      </div>

      {/* Battle History */}
      {battleHistory.length > 0 && (
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            Recent Battle History
          </h2>
          
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {battleHistory.map((battle, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                  battle.won 
                    ? 'bg-green-500/20 border-green-500/30 hover:bg-green-500/30' 
                    : 'bg-red-500/20 border-red-500/30 hover:bg-red-500/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {battle.won ? '🏆' : '💔'}
                  </div>
                  <div>
                    <div className={`font-bold ${battle.won ? 'text-green-400' : 'text-red-400'}`}>
                      {battle.won ? 'Victory' : 'Defeat'}
                    </div>
                    <div className="text-sm text-white/60">
                      {battle.battleType} vs {battle.opponent}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-yellow-400 font-bold">+{battle.coinsEarned}</div>
                  <div className="text-xs text-white/60">+{battle.experienceGained} XP</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderClansView = () => (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Users className="w-6 h-6 text-blue-400" />
          Clan Wars
        </h2>
        
        <div className="space-y-4">
          {clanWars.map((war) => (
            <div
              key={war.id}
              className="bg-gradient-to-r from-red-600/20 to-blue-600/20 rounded-xl p-6 border border-white/20"
            >
              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-white mb-2">{war.name}</h3>
                <div className="text-yellow-400 font-bold">Prize Pool: {formatNumber(war.reward)} coins</div>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <div className="text-center flex-1">
                  <div className="text-red-400 font-bold text-lg">{war.clanA}</div>
                  <div className="text-2xl font-bold text-white">{war.scoreA}</div>
                </div>
                
                <div className="text-center px-4">
                  <div className="text-white/60 text-sm">VS</div>
                  <div className="text-white/60 text-xs">{formatTime(war.timeLeft)}</div>
                </div>
                
                <div className="text-center flex-1">
                  <div className="text-blue-400 font-bold text-lg">{war.clanB}</div>
                  <div className="text-2xl font-bold text-white">{war.scoreB}</div>
                </div>
              </div>
              
              <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                <div 
                  className="bg-red-500 h-2 rounded-l-full transition-all duration-500"
                  style={{ width: `${(war.scoreA / (war.scoreA + parseInt(war.scoreB))) * 100}%` }}
                />
              </div>
              
              <button
                onClick={() => alert('Join a clan to participate in clan wars!')}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 rounded-lg transition-colors"
              >
                Join Clan War
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 rounded-2xl p-6 border border-white/20 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Swords className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Emoji War Arena</h1>
            <p className="text-white/80">Battle, compete, and dominate the emoji battlefield!</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <Shield className="w-6 h-6 mx-auto mb-1 text-blue-400" />
            <div className="text-lg font-bold text-white">{level}</div>
            <div className="text-xs text-white/60">Battle Level</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <Trophy className="w-6 h-6 mx-auto mb-1 text-yellow-400" />
            <div className="text-lg font-bold text-white">{playerStats.wins}</div>
            <div className="text-xs text-white/60">Total Wins</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <Target className="w-6 h-6 mx-auto mb-1 text-purple-400" />
            <div className="text-lg font-bold text-white">{playerStats.rating}</div>
            <div className="text-xs text-white/60">War Rating</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <Flame className="w-6 h-6 mx-auto mb-1 text-orange-400" />
            <div className="text-lg font-bold text-white">{playerStats.winStreak}</div>
            <div className="text-xs text-white/60">Win Streak</div>
          </div>
        </div>
      </div>

      {/* View Selector */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
        <div className="grid grid-cols-5 gap-2">
          {[
            { id: 'battles', name: 'Battles', emoji: '⚔️', color: 'from-red-500 to-orange-500' },
            { id: 'tournaments', name: 'Tournaments', emoji: '🏆', color: 'from-yellow-500 to-amber-500' },
            { id: 'clans', name: 'Clan Wars', emoji: '👥', color: 'from-blue-500 to-cyan-500' },
            { id: 'leaderboard', name: 'Rankings', emoji: '📊', color: 'from-green-500 to-emerald-500' },
            { id: 'stats', name: 'Stats', emoji: '📈', color: 'from-purple-500 to-pink-500' }
          ].map((view) => (
            <button
              key={view.id}
              onClick={() => setCurrentView(view.id as any)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 ${
                currentView === view.id
                  ? `bg-gradient-to-r ${view.color} text-white shadow-lg scale-105`
                  : 'bg-white/10 text-white/60 hover:bg-white/20 hover:scale-105'
              }`}
            >
              <span className="text-xl">{view.emoji}</span>
              <span className="text-xs font-bold">{view.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {currentView === 'battles' && renderBattlesView()}
      {currentView === 'tournaments' && renderTournamentsView()}
      {currentView === 'clans' && renderClansView()}
      {currentView === 'leaderboard' && renderLeaderboardView()}
      {currentView === 'stats' && renderStatsView()}

      {/* Battle Modal */}
      {selectedMode && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-red-600/20 to-orange-600/20 backdrop-blur-lg rounded-2xl p-8 border border-white/20 max-w-md w-full text-center">
            <div className="text-6xl mb-4 animate-bounce">⚔️</div>
            <h3 className="text-2xl font-bold text-white mb-4">Epic Battle in Progress!</h3>
            <p className="text-white/60 mb-6">Engaging in fierce emoji combat...</p>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="animate-spin w-8 h-8 border-4 border-white/20 border-t-white rounded-full"></div>
              <div className="text-white/60">Finding worthy opponent...</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="text-yellow-400 font-bold">Potential Reward: {battleModes.find(m => m.id === selectedMode)?.reward}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WarPage;
