import React, { useState, useEffect } from 'react';
import { 
  Coins, Star, TrendingUp, Zap, Crown, Gem, Fire, Shield, 
  Rocket, Trophy, Heart, Lightning, Sparkles, Diamond,
  Lock, CheckCircle, Plus, ArrowUp, Filter, Search
} from 'lucide-react';
import { Card } from '../types/game';

interface CardsPageProps {
  coins: number;
  cards: Card[];
  onPurchaseCard: (cardId: string) => void;
  onUpgradeCard: (cardId: string) => void;
}

const CardsPage: React.FC<CardsPageProps> = ({ 
  coins, 
  cards, 
  onPurchaseCard, 
  onUpgradeCard 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'cost' | 'profit' | 'name' | 'rarity'>('cost');
  const [ownedCards, setOwnedCards] = useState<{[key: string]: number}>({});

  // Generate 100 unique cards
  const allCards: Card[] = [
    // Common Cards (1-30) - Basic emoji themes
    ...Array.from({ length: 30 }, (_, i) => {
      const commonEmojis = ['😊', '🎮', '🍕', '🏠', '🚗', '📱', '⚽', '🎵', '📚', '🌟', 
                           '🎯', '🍎', '🌸', '🎨', '⚡', '🔥', '💡', '🎪', '🎭', '🎲',
                           '🍰', '🌈', '🎈', '🎁', '🌞', '🌙', '⭐', '💫', '🎊', '🎉'];
      const categories = ['Entertainment', 'Food', 'Technology', 'Sports', 'Music'];
      
      return {
        id: `common_${i + 1}`,
        name: `${commonEmojis[i]} ${['Happy', 'Fun', 'Cool', 'Nice', 'Good', 'Sweet', 'Bright', 'Quick', 'Smart', 'Lucky'][i % 10]} Card`,
        emoji: commonEmojis[i],
        baseProfit: 50 + i * 10,
        baseCost: 1000 + i * 200,
        level: ownedCards[`common_${i + 1}`] || 0,
        maxLevel: 10,
        category: categories[i % categories.length],
        rarity: 'Common',
        description: `A reliable ${categories[i % categories.length].toLowerCase()} card that generates steady income.`
      };
    }),

    // Rare Cards (31-60) - Special themes
    ...Array.from({ length: 30 }, (_, i) => {
      const rareEmojis = ['🦄', '🐉', '👑', '💎', '🏆', '🎪', '🎭', '🎨', '🎯', '🎲',
                         '🔮', '⚡', '🌟', '💫', '🌈', '🔥', '❄️', '🌊', '🌋', '🏔️',
                         '🎸', '🎺', '🎻', '🥁', '🎤', '🎧', '🎬', '📸', '🎥', '📺'];
      const categories = ['Magic', 'Adventure', 'Music', 'Art', 'Nature'];
      
      return {
        id: `rare_${i + 1}`,
        name: `${rareEmojis[i]} ${['Mystic', 'Epic', 'Royal', 'Divine', 'Legendary', 'Ancient', 'Sacred', 'Powerful', 'Majestic', 'Enchanted'][i % 10]} Card`,
        emoji: rareEmojis[i],
        baseProfit: 200 + i * 50,
        baseCost: 5000 + i * 1000,
        level: ownedCards[`rare_${i + 1}`] || 0,
        maxLevel: 15,
        category: categories[i % categories.length],
        rarity: 'Rare',
        description: `A rare ${categories[i % categories.length].toLowerCase()} card with enhanced earning potential.`
      };
    }),

    // Epic Cards (61-85) - Premium themes
    ...Array.from({ length: 25 }, (_, i) => {
      const epicEmojis = ['🌌', '🚀', '👽', '🛸', '⚔️', '🏰', '🗡️', '🛡️', '🎖️', '🏅',
                         '💰', '💸', '💵', '💴', '💶', '💷', '🎰', '🎲', '🃏', '🎴',
                         '🔱', '⚡', '🌪️', '🌊', '🔥'];
      const categories = ['Cosmic', 'Warrior', 'Wealth', 'Gaming', 'Elemental'];
      
      return {
        id: `epic_${i + 1}`,
        name: `${epicEmojis[i]} ${['Cosmic', 'Supreme', 'Ultimate', 'Master', 'Elite', 'Prime', 'Alpha', 'Omega', 'Titan', 'Phoenix'][i % 10]} Card`,
        emoji: epicEmojis[i],
        baseProfit: 1000 + i * 200,
        baseCost: 25000 + i * 5000,
        level: ownedCards[`epic_${i + 1}`] || 0,
        maxLevel: 20,
        category: categories[i % categories.length],
        rarity: 'Epic',
        description: `An epic ${categories[i % categories.length].toLowerCase()} card with massive profit potential.`
      };
    }),

    // Legendary Cards (86-95) - Ultra rare
    ...Array.from({ length: 10 }, (_, i) => {
      const legendaryEmojis = ['🌟', '💫', '✨', '🎆', '🎇', '🌠', '⭐', '🔆', '💥', '🌈'];
      const categories = ['Celestial', 'Divine', 'Eternal', 'Infinite', 'Transcendent'];
      
      return {
        id: `legendary_${i + 1}`,
        name: `${legendaryEmojis[i]} ${['Celestial', 'Divine', 'Eternal', 'Infinite', 'Transcendent', 'Immortal', 'Godlike', 'Mythical', 'Legendary', 'Omnipotent'][i]} Card`,
        emoji: legendaryEmojis[i],
        baseProfit: 5000 + i * 1000,
        baseCost: 100000 + i * 25000,
        level: ownedCards[`legendary_${i + 1}`] || 0,
        maxLevel: 25,
        category: categories[i % categories.length],
        rarity: 'Legendary',
        description: `A legendary ${categories[i % categories.length].toLowerCase()} card that generates incredible wealth.`
      };
    }),

    // Mythic Cards (96-100) - Ultimate rarity
    ...Array.from({ length: 5 }, (_, i) => {
      const mythicEmojis = ['🌌', '🔮', '👑', '💎', '🏆'];
      const mythicNames = ['Universe Master', 'Reality Bender', 'Emoji Emperor', 'Diamond Lord', 'Victory God'];
      
      return {
        id: `mythic_${i + 1}`,
        name: `${mythicEmojis[i]} ${mythicNames[i]}`,
        emoji: mythicEmojis[i],
        baseProfit: 25000 + i * 10000,
        baseCost: 500000 + i * 100000,
        level: ownedCards[`mythic_${i + 1}`] || 0,
        maxLevel: 50,
        category: 'Mythic',
        rarity: 'Mythic',
        description: `The ultimate mythic card that transcends all limits and generates astronomical profits.`,
        unlockRequirement: i > 0 ? { cardId: `mythic_${i}`, level: 10 } : undefined
      };
    })
  ];

  const categories = ['all', 'Entertainment', 'Food', 'Technology', 'Sports', 'Music', 'Magic', 'Adventure', 'Art', 'Nature', 'Cosmic', 'Warrior', 'Wealth', 'Gaming', 'Elemental', 'Celestial', 'Divine', 'Eternal', 'Infinite', 'Transcendent', 'Mythic'];
  const rarities = ['all', 'Common', 'Rare', 'Epic', 'Legendary', 'Mythic'];

  useEffect(() => {
    // Initialize owned cards from props
    const initialOwned: {[key: string]: number} = {};
    cards.forEach(card => {
      initialOwned[card.id] = card.level;
    });
    setOwnedCards(initialOwned);
  }, [cards]);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'from-gray-400 to-gray-600';
      case 'Rare': return 'from-blue-400 to-blue-600';
      case 'Epic': return 'from-purple-400 to-purple-600';
      case 'Legendary': return 'from-yellow-400 to-orange-500';
      case 'Mythic': return 'from-pink-400 via-purple-500 to-indigo-500';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getRarityGlow = (rarity: string) => {
    switch (rarity) {
      case 'Common': return 'shadow-gray-500/20';
      case 'Rare': return 'shadow-blue-500/30';
      case 'Epic': return 'shadow-purple-500/40';
      case 'Legendary': return 'shadow-yellow-500/50';
      case 'Mythic': return 'shadow-pink-500/60';
      default: return 'shadow-gray-500/20';
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + 'B';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const calculateCardCost = (card: Card) => {
    return Math.floor(card.baseCost * Math.pow(1.5, card.level));
  };

  const calculateCardProfit = (card: Card) => {
    return Math.floor(card.baseProfit * Math.pow(1.2, card.level));
  };

  const canAffordCard = (card: Card) => {
    return coins >= calculateCardCost(card);
  };

  const isCardUnlocked = (card: Card) => {
    if (!card.unlockRequirement) return true;
    const requiredCard = allCards.find(c => c.id === card.unlockRequirement?.cardId);
    return requiredCard && ownedCards[requiredCard.id] >= (card.unlockRequirement?.level || 0);
  };

  const filteredCards = allCards.filter(card => {
    const matchesCategory = selectedCategory === 'all' || card.category === selectedCategory;
    const matchesRarity = selectedRarity === 'all' || card.rarity === selectedRarity;
    const matchesSearch = card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesRarity && matchesSearch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'cost': return calculateCardCost(a) - calculateCardCost(b);
      case 'profit': return calculateCardProfit(b) - calculateCardProfit(a);
      case 'name': return a.name.localeCompare(b.name);
      case 'rarity': 
        const rarityOrder = { 'Common': 1, 'Rare': 2, 'Epic': 3, 'Legendary': 4, 'Mythic': 5 };
        return (rarityOrder[a.rarity as keyof typeof rarityOrder] || 0) - (rarityOrder[b.rarity as keyof typeof rarityOrder] || 0);
      default: return 0;
    }
  });

  const handlePurchaseCard = (card: Card) => {
    if (canAffordCard(card) && isCardUnlocked(card)) {
      setOwnedCards(prev => ({
        ...prev,
        [card.id]: (prev[card.id] || 0) + 1
      }));
      onPurchaseCard(card.id);
    }
  };

  const handleUpgradeCard = (card: Card) => {
    if (ownedCards[card.id] > 0 && ownedCards[card.id] < card.maxLevel && canAffordCard(card)) {
      setOwnedCards(prev => ({
        ...prev,
        [card.id]: prev[card.id] + 1
      }));
      onUpgradeCard(card.id);
    }
  };

  const ownedCardsCount = Object.values(ownedCards).reduce((sum, level) => sum + (level > 0 ? 1 : 0), 0);
  const totalProfit = allCards.reduce((sum, card) => {
    const level = ownedCards[card.id] || 0;
    return sum + (level > 0 ? calculateCardProfit({ ...card, level }) : 0);
  }, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-2xl p-6 border border-white/20 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Gem className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Emoji Card Collection</h1>
            <p className="text-white/80">Collect and upgrade 100 unique emoji cards!</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-blue-400">{ownedCardsCount}</div>
            <div className="text-xs text-white/60">Cards Owned</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-green-400">{formatNumber(totalProfit)}</div>
            <div className="text-xs text-white/60">Total Profit/hr</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-purple-400">100</div>
            <div className="text-xs text-white/60">Total Cards</div>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center backdrop-blur-sm">
            <div className="text-2xl font-bold text-yellow-400">{formatNumber(coins)}</div>
            <div className="text-xs text-white/60">Your Coins</div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search cards..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-2 text-white placeholder-white/40"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
          >
            {categories.map(category => (
              <option key={category} value={category} className="bg-gray-800">
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>

          {/* Rarity Filter */}
          <select
            value={selectedRarity}
            onChange={(e) => setSelectedRarity(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
          >
            {rarities.map(rarity => (
              <option key={rarity} value={rarity} className="bg-gray-800">
                {rarity === 'all' ? 'All Rarities' : rarity}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
          >
            <option value="cost" className="bg-gray-800">Sort by Cost</option>
            <option value="profit" className="bg-gray-800">Sort by Profit</option>
            <option value="name" className="bg-gray-800">Sort by Name</option>
            <option value="rarity" className="bg-gray-800">Sort by Rarity</option>
          </select>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            Card Collection ({filteredCards.length} cards)
          </h2>
          <div className="text-white/60">
            Showing {filteredCards.length} of {allCards.length} cards
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredCards.map((card) => {
            const cardLevel = ownedCards[card.id] || 0;
            const isOwned = cardLevel > 0;
            const cost = calculateCardCost({ ...card, level: cardLevel });
            const profit = calculateCardProfit({ ...card, level: cardLevel });
            const canAfford = canAffordCard({ ...card, level: cardLevel });
            const isUnlocked = isCardUnlocked(card);
            const isMaxLevel = cardLevel >= card.maxLevel;

            return (
              <div
                key={card.id}
                className={`relative rounded-xl border-2 transition-all duration-300 hover:scale-105 ${getRarityGlow(card.rarity)} ${
                  isUnlocked 
                    ? `bg-gradient-to-br ${getRarityColor(card.rarity)}/20 border-white/30 hover:border-white/50`
                    : 'bg-gray-600/20 border-gray-500/30 opacity-60'
                }`}
              >
                {/* Rarity Indicator */}
                <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold ${
                  card.rarity === 'Common' ? 'bg-gray-500/30 text-gray-300' :
                  card.rarity === 'Rare' ? 'bg-blue-500/30 text-blue-300' :
                  card.rarity === 'Epic' ? 'bg-purple-500/30 text-purple-300' :
                  card.rarity === 'Legendary' ? 'bg-yellow-500/30 text-yellow-300' :
                  'bg-pink-500/30 text-pink-300'
                }`}>
                  {card.rarity}
                </div>

                {/* Level Indicator */}
                {isOwned && (
                  <div className="absolute top-2 left-2 bg-green-500/30 text-green-300 px-2 py-1 rounded-full text-xs font-bold">
                    Lv.{cardLevel}
                  </div>
                )}

                {/* Lock Indicator */}
                {!isUnlocked && (
                  <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <Lock className="w-8 h-8 text-white/60 mx-auto mb-2" />
                      <div className="text-white/60 text-xs">
                        {card.unlockRequirement && (
                          <>Requires {allCards.find(c => c.id === card.unlockRequirement?.cardId)?.name} Lv.{card.unlockRequirement.level}</>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-4">
                  {/* Card Header */}
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">{card.emoji}</div>
                    <h3 className="font-bold text-white text-sm mb-1">{card.name}</h3>
                    <p className="text-xs text-white/60 line-clamp-2">{card.description}</p>
                  </div>

                  {/* Card Stats */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/60">Profit/hr:</span>
                      <span className="text-green-400 font-bold text-sm">{formatNumber(profit)}</span>
                    </div>
                    
                    {isOwned ? (
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/60">Upgrade:</span>
                        <span className="text-yellow-400 font-bold text-sm">{formatNumber(cost)}</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/60">Cost:</span>
                        <span className="text-yellow-400 font-bold text-sm">{formatNumber(cost)}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/60">Level:</span>
                      <span className="text-white text-sm">{cardLevel}/{card.maxLevel}</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 bg-gradient-to-r ${getRarityColor(card.rarity)}`}
                      style={{ width: `${(cardLevel / card.maxLevel) * 100}%` }}
                    />
                  </div>

                  {/* Action Button */}
                  {isUnlocked && (
                    <button
                      onClick={() => isOwned ? handleUpgradeCard(card) : handlePurchaseCard(card)}
                      disabled={!canAfford || isMaxLevel}
                      className={`w-full py-2 rounded-lg font-bold text-sm transition-all duration-200 ${
                        isMaxLevel
                          ? 'bg-green-500/20 text-green-400 cursor-not-allowed'
                          : canAfford
                          ? `bg-gradient-to-r ${getRarityColor(card.rarity)} text-white hover:scale-105 shadow-lg`
                          : 'bg-gray-600/50 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {isMaxLevel ? (
                        <div className="flex items-center justify-center gap-1">
                          <Crown className="w-4 h-4" />
                          MAX LEVEL
                        </div>
                      ) : isOwned ? (
                        <div className="flex items-center justify-center gap-1">
                          <ArrowUp className="w-4 h-4" />
                          Upgrade
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-1">
                          <Plus className="w-4 h-4" />
                          Purchase
                        </div>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredCards.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2">No cards found</h3>
            <p className="text-white/60">Try adjusting your filters or search term</p>
          </div>
        )}
      </div>

      {/* Collection Stats */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-400" />
          Collection Progress
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {rarities.slice(1).map(rarity => {
            const rarityCards = allCards.filter(card => card.rarity === rarity);
            const ownedRarityCards = rarityCards.filter(card => ownedCards[card.id] > 0);
            const progress = (ownedRarityCards.length / rarityCards.length) * 100;
            
            return (
              <div key={rarity} className="bg-white/10 rounded-lg p-4 text-center">
                <div className={`text-2xl font-bold mb-2 bg-gradient-to-r ${getRarityColor(rarity)} bg-clip-text text-transparent`}>
                  {ownedRarityCards.length}/{rarityCards.length}
                </div>
                <div className="text-sm text-white mb-2">{rarity}</div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 bg-gradient-to-r ${getRarityColor(rarity)}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="text-xs text-white/60 mt-1">{progress.toFixed(0)}%</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CardsPage;