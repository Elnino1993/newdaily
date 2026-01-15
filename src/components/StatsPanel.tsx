import React from 'react';
import { Trophy, Flame, Calendar, Sparkles } from 'lucide-react';
import { UserStats, GameState } from '../types';

interface StatsPanelProps {
  userStats: UserStats | null;
  gameState: GameState;
  canClaimToday: boolean;
}

export function StatsPanel({ userStats, gameState, canClaimToday }: StatsPanelProps) {
  const stats = [
    {
      icon: Trophy,
      label: 'Total Claims',
      value: userStats?.totalClaims || 0,
      color: 'from-amber-500 to-orange-500',
      bgColor: 'from-amber-500/20 to-orange-500/20',
    },
    {
      icon: Flame,
      label: 'Current Streak',
      value: userStats?.currentStreak || 0,
      suffix: ' days',
      color: 'from-red-500 to-pink-500',
      bgColor: 'from-red-500/20 to-pink-500/20',
    },
    {
      icon: Calendar,
      label: 'Longest Streak',
      value: userStats?.longestStreak || 0,
      suffix: ' days',
      color: 'from-purple-500 to-blue-500',
      bgColor: 'from-purple-500/20 to-blue-500/20',
    },
    {
      icon: Sparkles,
      label: 'NFTs Collected',
      value: userStats?.nfts.length || 0,
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'from-emerald-500/20 to-teal-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="relative group"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`} />
          <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-5 hover:border-slate-600/50 transition-all">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.bgColor} flex items-center justify-center mb-4`}>
              <stat.icon className={`w-6 h-6 bg-gradient-to-br ${stat.color} bg-clip-text`} style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }} />
              <stat.icon className={`w-6 h-6 text-white`} />
            </div>
            <p className="text-sm text-slate-400 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">
              {stat.value}
              {stat.suffix && <span className="text-base font-normal text-slate-400">{stat.suffix}</span>}
            </p>
          </div>
        </div>
      ))}

      {/* Daily Status */}
      <div className="col-span-2 lg:col-span-4">
        <div className={`p-4 rounded-xl border ${
          canClaimToday 
            ? 'bg-emerald-500/10 border-emerald-500/30' 
            : 'bg-slate-800/50 border-slate-700/50'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${canClaimToday ? 'bg-emerald-500 animate-pulse' : 'bg-slate-500'}`} />
              <span className={canClaimToday ? 'text-emerald-400' : 'text-slate-400'}>
                {canClaimToday ? 'Daily claim available!' : 'Already claimed today'}
              </span>
            </div>
            {!canClaimToday && (
              <span className="text-sm text-slate-500">
                Come back tomorrow for your next NFT
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
