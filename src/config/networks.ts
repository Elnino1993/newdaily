// Neura Protocol Network Configuration
export const NEURA_TESTNET = {
  chainId: 267,
  chainIdHex: '0x10B',
  chainName: 'Neura Testnet',
  nativeCurrency: {
    name: 'ANKR',
    symbol: 'ANKR',
    decimals: 18,
  },
  rpcUrls: ['https://testnet.rpc.neuraprotocol.io/'],
  blockExplorerUrls: ['https://testnet-blockscout.infra.neuraprotocol.io/'],
  iconUrls: ['https://neuraprotocol.io/logo.png'],
};

// Contract addresses
export const CONTRACT_ADDRESSES = {
  testnet: {
    neuraDailyNFT: '0xFBE73b0366E4f25F63f3aEe1aC5bD635345Bb2be',
  },
};

// Current active network
export const ACTIVE_NETWORK = NEURA_TESTNET;
export const ACTIVE_CONTRACTS = CONTRACT_ADDRESSES.testnet;
