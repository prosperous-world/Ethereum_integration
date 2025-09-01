import React, { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';
import toast from 'react-hot-toast';

const Web3Context = createContext();

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
};

export const Web3Provider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [network, setNetwork] = useState(null);

  // Contract ABI and address
  const contractABI = [
    "function mintToken(string name, string description, string imageURI) public returns (uint256)",
    "function getTokenMetadata(uint256 tokenId) public view returns (tuple(string name, string description, string imageURI, uint256 createdAt))",
    "function getUserTokens(address user) public view returns (uint256[])",
    "function getTotalSupply() public view returns (uint256)",
    "function ownerOf(uint256 tokenId) public view returns (address)",
    "function balanceOf(address owner) public view returns (uint256)"
  ];

  const contractAddress = process.env.REACT_APP_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000';

  // Connect to MetaMask
  const connectWallet = async () => {
    if (!window.ethereum) {
      toast.error('MetaMask is not installed!');
      return;
    }

    setIsConnecting(true);
    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(contractAddress, contractABI, signer);
      const network = await provider.getNetwork();

      setAccount(accounts[0]);
      setProvider(provider);
      setContract(contract);
      setNetwork(network);

      toast.success('Wallet connected successfully!');
    } catch (error) {
      console.error('Error connecting wallet:', error);
      toast.error('Failed to connect wallet');
    } finally {
      setIsConnecting(false);
    }
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    setAccount(null);
    setProvider(null);
    setContract(null);
    setNetwork(null);
    toast.success('Wallet disconnected');
  };

  // Mint token
  const mintToken = async (name, description, imageURI) => {
    if (!contract || !account) {
      toast.error('Please connect your wallet first');
      return;
    }

    try {
      toast.loading('Minting token...');
      
      const tx = await contract.mintToken(name, description, imageURI);
      await tx.wait();

      toast.dismiss();
      toast.success('Token minted successfully!');
      
      return tx;
    } catch (error) {
      toast.dismiss();
      console.error('Error minting token:', error);
      
      if (error.code === 'INSUFFICIENT_FUNDS') {
        toast.error('Insufficient funds for gas fees');
      } else if (error.code === 'UNPREDICTABLE_GAS_LIMIT') {
        toast.error('Transaction failed. Please try again');
      } else {
        toast.error('Failed to mint token');
      }
      
      throw error;
    }
  };

  // Get user tokens
  const getUserTokens = async (address) => {
    if (!contract) {
      throw new Error('Contract not initialized');
    }

    try {
      const tokenIds = await contract.getUserTokens(address);
      const tokens = [];

      for (const tokenId of tokenIds) {
        try {
          const metadata = await contract.getTokenMetadata(tokenId);
          tokens.push({
            tokenId: tokenId.toString(),
            name: metadata[0],
            description: metadata[1],
            imageURI: metadata[2],
            createdAt: new Date(metadata[3] * 1000).toISOString(),
            owner: address
          });
        } catch (error) {
          console.error(`Error fetching metadata for token ${tokenId}:`, error);
        }
      }

      return tokens;
    } catch (error) {
      console.error('Error fetching user tokens:', error);
      throw error;
    }
  };

  // Get token metadata
  const getTokenMetadata = async (tokenId) => {
    if (!contract) {
      throw new Error('Contract not initialized');
    }

    try {
      const metadata = await contract.getTokenMetadata(tokenId);
      return {
        tokenId: tokenId.toString(),
        name: metadata[0],
        description: metadata[1],
        imageURI: metadata[2],
        createdAt: new Date(metadata[3] * 1000).toISOString()
      };
    } catch (error) {
      console.error('Error fetching token metadata:', error);
      throw error;
    }
  };

  // Get total supply
  const getTotalSupply = async () => {
    if (!contract) {
      throw new Error('Contract not initialized');
    }

    try {
      const totalSupply = await contract.getTotalSupply();
      return parseInt(totalSupply);
    } catch (error) {
      console.error('Error fetching total supply:', error);
      throw error;
    }
  };

  // Handle account changes
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else {
          setAccount(accounts[0]);
        }
      });

      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
  }, []);

  const value = {
    account,
    provider,
    contract,
    isConnecting,
    network,
    connectWallet,
    disconnectWallet,
    mintToken,
    getUserTokens,
    getTokenMetadata,
    getTotalSupply
  };

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  );
};
