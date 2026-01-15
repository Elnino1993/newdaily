import { useState, useCallback } from 'react';
import { web3Provider } from '../utils/web3Provider';
import { ACTIVE_CONTRACTS } from '../config/networks';
import { 
  encodeClaimDaily, 
  encodeCanClaimToday, 
  encodeGetCurrentStreak,
  encodeGetTotalClaims,
  encodeGetUserNFTs,
  encodeGetNFTData,
  decodeBool,
  decodeUint256,
  decodeUint256Array,
  decodeNFTData,
} from '../utils/contractABI';

export interface ContractState {
  isLoading: boolean;
  error: string | null;
  lastTxHash: string | null;
}

export interface UserContractData {
  canClaim: boolean;
  currentStreak: number;
  totalClaims: number;
  nftIds: number[];
}

export function useContract() {
  const [state, setState] = useState<ContractState>({
    isLoading: false,
    error: null,
    lastTxHash: null,
  });

  const getUserData = useCallback(async (address: string): Promise<UserContractData> => {
    try {
      const [canClaimResult, streakResult, claimsResult, nftsResult] = await Promise.all([
        web3Provider.callContract(encodeCanClaimToday(address)),
        web3Provider.callContract(encodeGetCurrentStreak(address)),
        web3Provider.callContract(encodeGetTotalClaims(address)),
        web3Provider.callContract(encodeGetUserNFTs(address)),
      ]);

      return {
        canClaim: decodeBool(canClaimResult),
        currentStreak: decodeUint256(canClaimResult.slice(2)),
        totalClaims: decodeUint256(claimsResult.slice(2)),
        nftIds: decodeUint256Array(nftsResult),
      };
    } catch (error) {
      console.error('Failed to get user data:', error);
      return {
        canClaim: true,
        currentStreak: 0,
        totalClaims: 0,
        nftIds: [],
      };
    }
  }, []);

  const getNFTDetails = useCallback(async (tokenId: number) => {
    try {
      const result = await web3Provider.callContract(encodeGetNFTData(tokenId));
      return decodeNFTData(result);
    } catch (error) {
      console.error('Failed to get NFT data:', error);
      return null;
    }
  }, []);

  const claimDailyNFT = useCallback(async (): Promise<string | null> => {
    setState({ isLoading: true, error: null, lastTxHash: null });

    try {
      const data = encodeClaimDaily();
      
      const txHash = await web3Provider.sendTransaction({
        to: ACTIVE_CONTRACTS.neuraDailyNFT,
        data,
      });

      setState({ isLoading: false, error: null, lastTxHash: txHash });
      
      // Wait for transaction confirmation
      await web3Provider.waitForTransaction(txHash);
      
      return txHash;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to mint NFT';
      setState({ isLoading: false, error: errorMessage, lastTxHash: null });
      throw err;
    }
  }, []);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    getUserData,
    getNFTDetails,
    claimDailyNFT,
    clearError,
  };
}
