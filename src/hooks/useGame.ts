import { useState, useCallback, useEffect } from 'react';
import { Balloon, GameState, UserStats, NFTData } from '../types';
import { useContract } from './useContract';

const BALLOON_COLORS = [
  'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
  'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
  'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
  'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
  'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
  'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
];

const BALLOONS_REQUIRED = 10;

function getTierFromStreak(streak: number): 'Bronze' | 'Silver' | 'Gold' {
  if (streak >= 21) return 'Gold';
  if (streak >= 7) return 'Silver';
  return 'Bronze';
}

export function useGame(walletAddress: string | null) {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [gameState, setGameState] = useState<GameState>({
    isPlaying: false,
    balloonsPopped: 0,
    balloonsRequired: BALLOONS_REQUIRED,
    canClaim: false,
  });
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [isClaiming, setIsClaiming] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [canClaimToday, setCanClaimToday] = useState(true);

  const { getUserData, getNFTDetails, claimDailyNFT } = useContract();

  // Load user data from blockchain
  useEffect(() => {
    const loadUserData = async () => {
      if (!walletAddress) {
        setUserStats(null);
        setCanClaimToday(true);
        return;
      }

      try {
        const data = await getUserData(walletAddress);
        setCanClaimToday(data.canClaim);

        // Load NFT details
        const nfts: NFTData[] = [];
        for (const tokenId of data.nftIds) {
          const nftData = await getNFTDetails(tokenId);
          if (nftData) {
            nfts.push({
              tokenId,
              streak: nftData.streak,
              tier: ['Bronze', 'Silver', 'Gold'][nftData.tier] as 'Bronze' | 'Silver' | 'Gold',
              claimedAt: new Date(nftData.claimTime * 1000).toISOString(),
              txHash: '',
            });
          }
        }

        setUserStats({
          totalClaims: data.totalClaims,
          currentStreak: data.currentStreak,
          longestStreak: Math.max(data.currentStreak, ...nfts.map(n => n.streak)),
          nfts,
        });
      } catch (error) {
        console.error('Failed to load user data:', error);
      }
    };

    loadUserData();
  }, [walletAddress, getUserData, getNFTDetails]);

  const generateBalloons = useCallback(() => {
    const newBalloons: Balloon[] = [];
    for (let i = 0; i < BALLOONS_REQUIRED; i++) {
      newBalloons.push({
        id: `balloon-${i}-${Date.now()}`,
        x: Math.random() * 70 + 10 + '%',
        y: Math.random() * 60 + 15 + '%',
        size: Math.random() * 30 + 50,
        color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
        popped: false,
      });
    }
    return newBalloons;
  }, []);

  const startGame = useCallback(() => {
    if (!canClaimToday) return;
    
    setBalloons(generateBalloons());
    setGameState({
      isPlaying: true,
      balloonsPopped: 0,
      balloonsRequired: BALLOONS_REQUIRED,
      canClaim: false,
    });
  }, [canClaimToday, generateBalloons]);

  const popBalloon = useCallback((id: string) => {
    setBalloons(prev => 
      prev.map(b => b.id === id ? { ...b, popped: true } : b)
    );
    
    setGameState(prev => {
      const newPopped = prev.balloonsPopped + 1;
      const canClaim = newPopped >= prev.balloonsRequired;
      
      return {
        ...prev,
        balloonsPopped: newPopped,
        canClaim,
        isPlaying: !canClaim,
      };
    });
  }, []);

  const claimNFT = useCallback(async () => {
    if (!gameState.canClaim || isClaiming) return;
    
    setIsClaiming(true);
    
    try {
      const hash = await claimDailyNFT();
      setTxHash(hash);
      
      // Update stats
      const newStreak = (userStats?.currentStreak || 0) + 1;
      const newNFT: NFTData = {
        tokenId: (userStats?.nfts.length || 0) + 1,
        streak: newStreak,
        tier: getTierFromStreak(newStreak),
        claimedAt: new Date().toISOString(),
        txHash: hash || '',
      };
      
      setUserStats(prev => ({
        totalClaims: (prev?.totalClaims || 0) + 1,
        currentStreak: newStreak,
        longestStreak: Math.max(prev?.longestStreak || 0, newStreak),
        nfts: [...(prev?.nfts || []), newNFT],
      }));
      
      setCanClaimToday(false);
      setShowSuccess(true);
      setGameState(prev => ({ ...prev, canClaim: false }));
      
      // Auto-hide success after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      console.error('Failed to claim NFT:', error);
    } finally {
      setIsClaiming(false);
    }
  }, [gameState.canClaim, isClaiming, claimDailyNFT, userStats]);

  return {
    balloons,
    gameState,
    userStats,
    isClaiming,
    showSuccess,
    txHash,
    canClaimToday,
    startGame,
    popBalloon,
    claimNFT,
  };
}
