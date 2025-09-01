import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useWeb3 } from '../contexts/Web3Context';
import { Package, Eye, Calendar, User } from 'lucide-react';
import toast from 'react-hot-toast';

const MyTokens = () => {
  const { account, getUserTokens } = useWeb3();
  const [tokens, setTokens] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (account) {
      fetchTokens();
    } else {
      setIsLoading(false);
    }
  }, [account]);

  const fetchTokens = async () => {
    if (!account) return;

    setIsLoading(true);
    setError(null);
    
    try {
      const userTokens = await getUserTokens(account);
      setTokens(userTokens);
    } catch (error) {
      console.error('Error fetching tokens:', error);
      setError('Failed to fetch tokens');
      toast.error('Failed to load your tokens');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (!account) {
    return (
      <div className="text-center space-y-6">
        <div className="bg-dark-800 rounded-lg p-8 border border-dark-700">
          <h2 className="text-2xl font-bold text-white mb-4">
            Connect Your Wallet
          </h2>
          <p className="text-dark-300 mb-6">
            Connect your wallet to view your NFT collection
          </p>
          <Link
            to="/"
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center space-y-6">
        <div className="bg-dark-800 rounded-lg p-8 border border-dark-700">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-dark-300">Loading your NFT collection...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center space-y-6">
        <div className="bg-dark-800 rounded-lg p-8 border border-dark-700">
          <h2 className="text-2xl font-bold text-white mb-4">
            Error Loading Tokens
          </h2>
          <p className="text-dark-300 mb-6">{error}</p>
          <button
            onClick={fetchTokens}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-white">My NFT Collection</h1>
          <p className="text-dark-300 mt-2">
            {tokens.length} NFT{tokens.length !== 1 ? 's' : ''} in your collection
          </p>
        </div>
        <Link
          to="/mint"
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2 w-fit"
        >
          <Package className="w-5 h-5" />
          <span>Mint New NFT</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <div className="flex items-center space-x-4">
            <div className="bg-primary-500 p-3 rounded-lg">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{tokens.length}</p>
              <p className="text-dark-400">Total NFTs</p>
            </div>
          </div>
        </div>
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <div className="flex items-center space-x-4">
            <div className="bg-green-500 p-3 rounded-lg">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {formatAddress(account)}
              </p>
              <p className="text-dark-400">Wallet Address</p>
            </div>
          </div>
        </div>
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <div className="flex items-center space-x-4">
            <div className="bg-purple-500 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {tokens.length > 0 ? formatDate(tokens[0]?.createdAt) : 'N/A'}
              </p>
              <p className="text-dark-400">Latest Mint</p>
            </div>
          </div>
        </div>
      </div>

      {/* Token Grid */}
      {tokens.length === 0 ? (
        <div className="text-center space-y-6">
          <div className="bg-dark-800 rounded-lg p-8 border border-dark-700">
            <Package className="w-16 h-16 text-dark-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              No NFTs Yet
            </h3>
            <p className="text-dark-300 mb-6">
              You haven't minted any NFTs yet. Start creating your collection!
            </p>
            <Link
              to="/mint"
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Mint Your First NFT
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tokens.map((token) => (
            <div
              key={token.tokenId}
              className="bg-dark-800 rounded-lg border border-dark-700 overflow-hidden hover:border-primary-500 transition-colors group"
            >
              {/* Token Image */}
              <div className="aspect-square bg-dark-700 relative overflow-hidden">
                <img
                  src={token.imageURI}
                  alt={token.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMzM0MTU1Ii8+CjxwYXRoIGQ9Ik0xMDAgNzBDMTE2LjU2OSA3MCAxMzAgODMuNDMxIDMwIDEwMEMxMzAgMTE2LjU2OSAxMTYuNTY5IDEzMCAxMDAgMTMwQzgzLjQzMSAxMzAgNzAgMTE2LjU2OSA3MCAxMEM3MCA4My40MzEgODMuNDMxIDcwIDEwMCA3MFoiIGZpbGw9IiM2NDc0OEYiLz4KPC9zdmc+';
                  }}
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <Link
                    to={`/token/${token.tokenId}`}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white bg-opacity-90 text-dark-900 px-4 py-2 rounded-lg font-semibold flex items-center space-x-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Details</span>
                  </Link>
                </div>
              </div>

              {/* Token Info */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="text-lg font-semibold text-white truncate">
                    {token.name}
                  </h3>
                  <p className="text-sm text-dark-400 line-clamp-2">
                    {token.description}
                  </p>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2 text-dark-400">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(token.createdAt)}</span>
                  </div>
                  <span className="text-primary-400 font-medium">
                    #{token.tokenId}
                  </span>
                </div>

                <div className="pt-2 border-t border-dark-700">
                  <Link
                    to={`/token/${token.tokenId}`}
                    className="w-full bg-dark-700 hover:bg-dark-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Details</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTokens;
