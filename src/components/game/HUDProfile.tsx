'use client';

import React from 'react';
import { useGameStore } from '@/stores/game-store';
import { getRankForElo, GOLD, CYAN } from '@/lib/game-types';

export default function HUDProfile() {
  const saveData = useGameStore(s => s.saveData);
  const setGamePhase = useGameStore(s => s.setGamePhase);

  const rankInfo = getRankForElo(saveData.rankingData.elo);
  const avatar = saveData.avatar || '⚔️';
  const username = saveData.username || 'NeonWarrior';
  const level = saveData.highestLevel;

  const handleClick = () => {
    setGamePhase('profile');
  };

  return (
    <div
      onClick={handleClick}
      className="fixed top-2 left-2 z-50 cursor-pointer select-none"
      style={{ width: 120 }}
      role="button"
      aria-label="Open profile"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {/* Main card */}
      <div
        className="flex flex-col gap-1 p-2 rounded-lg"
        style={{
          backgroundColor: 'rgba(5, 5, 16, 0.85)',
          border: '1px solid rgba(0, 255, 255, 0.25)',
          boxShadow: '0 0 8px rgba(0, 255, 255, 0.15), inset 0 0 6px rgba(0, 255, 255, 0.05)',
          backdropFilter: 'blur(4px)',
        }}
      >
        {/* Top row: Avatar + Name */}
        <div className="flex items-center gap-2">
          {/* Avatar in glowing circle */}
          <div
            className="flex items-center justify-center flex-shrink-0"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              border: '2px solid rgba(0, 255, 255, 0.6)',
              boxShadow: '0 0 8px rgba(0, 255, 255, 0.4), 0 0 16px rgba(0, 255, 255, 0.2)',
              backgroundColor: 'rgba(0, 255, 255, 0.08)',
              animation: 'hud-avatar-pulse 2s ease-in-out infinite',
              fontSize: 16,
              lineHeight: '32px',
              textAlign: 'center',
            }}
          >
            {avatar}
          </div>
          {/* Username */}
          <div
            className="font-mono text-[10px] font-bold truncate"
            style={{
              color: CYAN,
              textShadow: '0 0 6px rgba(0, 255, 255, 0.5)',
              maxWidth: 74,
            }}
          >
            {username}
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-between font-mono text-[9px]">
          {/* Level */}
          <div className="flex items-center gap-0.5">
            <span style={{ color: '#888' }}>LV</span>
            <span style={{ color: '#ffffff', textShadow: '0 0 4px rgba(255,255,255,0.3)' }}>{level}</span>
          </div>
          {/* Rank */}
          <div className="flex items-center gap-0.5">
            <span style={{ fontSize: 11 }}>{rankInfo.icon}</span>
            <span style={{ color: GOLD, textShadow: '0 0 4px rgba(255,215,0,0.4)' }}>
              {rankInfo.rank.slice(0, 3)}
            </span>
          </div>
          {/* Coins */}
          <div className="flex items-center gap-0.5">
            <span style={{ fontSize: 9 }}>🪙</span>
            <span style={{ color: GOLD, textShadow: '0 0 4px rgba(255,215,0,0.4)' }}>
              {saveData.totalCoins > 9999 ? `${(saveData.totalCoins / 1000).toFixed(1)}k` : saveData.totalCoins}
            </span>
          </div>
        </div>
      </div>

      {/* Inline keyframes for the avatar pulse animation */}
      <style jsx>{`
        @keyframes hud-avatar-pulse {
          0%, 100% {
            box-shadow: 0 0 8px rgba(0, 255, 255, 0.4), 0 0 16px rgba(0, 255, 255, 0.2);
            border-color: rgba(0, 255, 255, 0.6);
          }
          50% {
            box-shadow: 0 0 12px rgba(0, 255, 255, 0.6), 0 0 24px rgba(0, 255, 255, 0.3);
            border-color: rgba(0, 255, 255, 0.9);
          }
        }
      `}</style>
    </div>
  );
}
