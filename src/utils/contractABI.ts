// NeuraDailyNFT Contract ABI
export const NEURA_DAILY_NFT_ABI = [
  // Read functions
  {
    inputs: [{ name: 'user', type: 'address' }],
    name: 'canClaimToday',
    outputs: [{ name: '', type: 'bool' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'user', type: 'address' }],
    name: 'getCurrentStreak',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'user', type: 'address' }],
    name: 'getTotalClaims',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'user', type: 'address' }],
    name: 'getLastClaimTime',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'user', type: 'address' }],
    name: 'getUserNFTs',
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    name: 'getNFTData',
    outputs: [
      { name: 'streak', type: 'uint256' },
      { name: 'tier', type: 'uint8' },
      { name: 'claimTime', type: 'uint256' },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'totalSupply',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  // Write functions
  {
    inputs: [],
    name: 'claimDaily',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  // Events
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'user', type: 'address' },
      { indexed: true, name: 'tokenId', type: 'uint256' },
      { indexed: false, name: 'streak', type: 'uint256' },
      { indexed: false, name: 'tier', type: 'uint8' },
    ],
    name: 'DailyClaimed',
    type: 'event',
  },
];

// Function selectors (first 4 bytes of keccak256 hash)
export const FUNCTION_SELECTORS = {
  claimDaily: '0x93d3a7b0',
  canClaimToday: '0x5c474f9e',
  getCurrentStreak: '0x6e708e9b',
  getTotalClaims: '0x8a19c8bc',
  getLastClaimTime: '0x5b5e139f',
  getUserNFTs: '0x8462151c',
  getNFTData: '0x3d13f874',
  totalSupply: '0x18160ddd',
};

// Encode function calls
export function encodeClaimDaily(): string {
  return FUNCTION_SELECTORS.claimDaily;
}

export function encodeCanClaimToday(address: string): string {
  const paddedAddress = address.toLowerCase().replace('0x', '').padStart(64, '0');
  return FUNCTION_SELECTORS.canClaimToday + paddedAddress;
}

export function encodeGetCurrentStreak(address: string): string {
  const paddedAddress = address.toLowerCase().replace('0x', '').padStart(64, '0');
  return FUNCTION_SELECTORS.getCurrentStreak + paddedAddress;
}

export function encodeGetTotalClaims(address: string): string {
  const paddedAddress = address.toLowerCase().replace('0x', '').padStart(64, '0');
  return FUNCTION_SELECTORS.getTotalClaims + paddedAddress;
}

export function encodeGetUserNFTs(address: string): string {
  const paddedAddress = address.toLowerCase().replace('0x', '').padStart(64, '0');
  return FUNCTION_SELECTORS.getUserNFTs + paddedAddress;
}

export function encodeGetNFTData(tokenId: number): string {
  const paddedTokenId = tokenId.toString(16).padStart(64, '0');
  return FUNCTION_SELECTORS.getNFTData + paddedTokenId;
}

// Decode responses
export function decodeUint256(hex: string): number {
  return parseInt(hex, 16);
}

export function decodeBool(hex: string): boolean {
  return parseInt(hex, 16) !== 0;
}

export function decodeUint256Array(hex: string): number[] {
  // Remove 0x prefix
  const data = hex.replace('0x', '');
  
  if (data.length < 128) return [];
  
  // First 32 bytes is offset, second 32 bytes is array length
  const length = parseInt(data.slice(64, 128), 16);
  const result: number[] = [];
  
  for (let i = 0; i < length; i++) {
    const start = 128 + i * 64;
    const value = parseInt(data.slice(start, start + 64), 16);
    result.push(value);
  }
  
  return result;
}

export function decodeNFTData(hex: string): { streak: number; tier: number; claimTime: number } {
  const data = hex.replace('0x', '');
  return {
    streak: parseInt(data.slice(0, 64), 16),
    tier: parseInt(data.slice(64, 128), 16),
    claimTime: parseInt(data.slice(128, 192), 16),
  };
}
