import React from 'react';
import { Sparkles, ExternalLink } from 'lucide-react';
import { NFTData } from '../types';
import { ACTIVE_NETWORK } from '../config/networks';

interface NFTGalleryProps {
  nfts: NFTData[];
}

export function NFTGallery({ nfts }: NFTGalleryProps) {
  if (nfts.length === 0) {
    return (
      <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 p-8 text-center">
        <Sparkles className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-slate-400 mb-2">No NFTs Yet</h3>
        <p className="text-slate-500">Complete the daily game to earn your first NFT!</p>
      </div>
    );
  }

  const tierColors = {
    Bronze: 'from-amber-600 to-orange-500',
    Silver: 'from-slate-400 to-slate-300',
    Gold: 'from-yellow-400 to-amber-500',
  };

  const tierBorders = {
    Bronze: 'border-amber-500/30',
    Silver: 'border-slate-400/30',
    Gold: 'border-yellow-500/30',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Your NFT Collection</h2>
        <span className="text-sm text-slate-400">{nfts.length} NFTs</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {nfts.map((nft, index) => (
          <div
            key={nft.tokenId}
            className={`relative group bg-slate-800/50 rounded-xl border ${tierBorders[nft.tier]} overflow-hidden hover:scale-105 transition-transform`}
          >
            {/* NFT Image */}
            <div className={`aspect-square bg-gradient-to-br ${tierColors[nft.tier]} p-0.5`}>
              <div className="w-full h-full bg-slate-900 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 100 130" className="w-16 h-20">
                  <defs>
                    <linearGradient id={`nft-grad-${nft.tokenId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={nft.tier === 'Gold' ? '#F59E0B' : nft.tier === 'Silver' ? '#94A3B8' : '#3B82F6'} />
                      <stop offset="100%" stopColor={nft.tier === 'Gold' ? '#EF4444' : nft.tier === 'Silver' ? '#64748B' : '#8B5CF6'} />
                    </linearGradient>
                  </defs>
                  <ellipse cx="50" cy="45" rx="30" ry="35" fill={`url(#nft-grad-${nft.tokenId})`} />
                  <ellipse cx="40" cy="35" rx="6" ry="10" fill="rgba(255,255,255,0.3)" />
                  <text x="50" y="50" fontFamily="Arial Black" fontSize="18" fill="white" textAnchor="middle">
                    {nft.streak}
                  </text>
                  <path d="M50 80 Q50 88 46 95 Q50 92 54 95 Q50 88 50 80" fill={nft.tier === 'Gold' ? '#EF4444' : nft.tier === 'Silver' ? '#64748B' : '#8B5CF6'} />
                  <line x1="50" y1="95" x2="50" y2="110" stroke={nft.tier === 'Gold' ? '#F59E0B' : nft.tier === 'Silver' ? '#94A3B8' : '#3B82F6'} strokeWidth="1.5" />
                </svg>
              </div>
            </div>

            {/* NFT Info */}
            <div className="p-3">
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs font-semibold bg-gradient-to-r ${tierColors[nft.tier]} bg-clip-text text-transparent`}>
                  {nft.tier}
                </span>
                <span className="text-xs text-slate-500">#{nft.tokenId}</span>
              </div>
              <p className="text-sm font-medium text-white">Day {nft.streak}</p>
              <p className="text-xs text-slate-500">
                {new Date(nft.claimedAt).toLocaleDateString()}
              </p>
            </div>

            {/* Hover overlay */}
            {nft.txHash && (
              <a
                href={`${ACTIVE_NETWORK.blockExplorerUrls[0]}/tx/${nft.txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
              >
                <div className="flex items-center gap-2 text-purple-400">
                  <ExternalLink className="w-4 h-4" />
                  <span className="text-sm">View TX</span>
                </div>
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
