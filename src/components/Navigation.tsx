import React from 'react';
import { GameState } from '../types/game';

interface NavigationProps {
  currentPage: GameState['currentPage'];
  onPageChange: (page: GameState['currentPage']) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const navItems = [
    { id: 'tap' as const, label: 'Tap & Earn', emoji: '😎' },
    { id: 'minigames' as const, label: 'Mini Games', emoji: '🎮' },
    { id: 'cards' as const, label: 'Cards', emoji: '🃏' },
    { id: 'tasks' as const, label: 'Tasks', emoji: '📋' },
    { id: 'rank' as const, label: 'Rank', emoji: '🏆' },
    { id: 'war' as const, label: 'War', emoji: '⚔️' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/40 backdrop-blur-xl border-t border-white/20 z-50 safe-area-pb">
      <div className="container mx-auto px-2">
        <div className="flex items-center justify-between py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`flex flex-col items-center gap-1 py-2 px-1 rounded-xl transition-all duration-300 min-w-0 transform flex-1 max-w-[16.666%] ${
                currentPage === item.id
                  ? 'bg-white/25 text-white scale-110 shadow-lg border border-white/30'
                  : 'text-white/70 hover:text-white hover:bg-white/15 hover:scale-105'
              }`}
            >
              <span className={`text-xl transition-all duration-300 ${
                currentPage === item.id ? 'drop-shadow-lg' : ''
              }`}>
                {item.emoji}
              </span>
              <span className={`text-xs font-semibold truncate max-w-full transition-all duration-300 ${
                currentPage === item.id ? 'text-white drop-shadow-sm' : 'text-white/70'
              }`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
