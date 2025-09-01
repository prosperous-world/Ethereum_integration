import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useWeb3 } from '../contexts/Web3Context';
import { ArrowLeft, Calendar, User, Hash, ExternalLink, Copy } from 'lucide-react';
import toast from 'react-hot-toast';

const TokenDetail = () => {
  const { tokenId } = useParams();
  const { account, getTokenMetadata } = useWeb3();
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (tokenId) {
      fetchTokenDetails();
    }
  }, [tokenId]);

  const fetchTokenDetails = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const tokenData = await getTokenMetadata(tokenId);
      setToken(tokenData);
    } catch (error) {
      console.error('Error fetching token details:', error);
      setError('Failed to fetch token details');
      toast.error('Failed to load token details');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const openInNewTab = (url) => {
    window.open(url, '_blank');
  };

  if (isLoading) {
    return (
      <div className="text-center space-y-6">
        <div className="bg-dark-800 rounded-lg p-8 border border-dark-700">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-dark-300">Loading token details...</p>
        </div>
      </div>
    );
  }

  if (error || !token) {
    return (
      <div className="text-center space-y-6">
        <div className="bg-dark-800 rounded-lg p-8 border border-dark-700">
          <h2 className="text-2xl font-bold text-white mb-4">
            Token Not Found
          </h2>
          <p className="text-dark-300 mb-6">
            {error || 'The token you are looking for does not exist'}
          </p>
          <Link
            to="/tokens"
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Back to Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <div>
        <Link
          to="/tokens"
          className="inline-flex items-center space-x-2 text-dark-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Collection</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Token Image */}
        <div className="space-y-4">
          <div className="bg-dark-800 rounded-lg border border-dark-700 overflow-hidden">
            <img
              src={token.imageURI}
              alt={token.name}
              className="w-full h-auto object-cover"
              onError={(e) => {
                e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMzM0MTU1Ii8+CjxwYXRoIGQ9Ik0xMDAgNzBDMTE2LjU2OSA3MCAxMzAgODMuNDMxIDMwIDEwMEMxMzAgMTE2LjU2OSAxMTYuNTY5IDEzMCAxMDAgMTMwQzgzLjQzMSAxMzAgNzAgMTE2LjU2OSA3MCAxMEM3MCA4My40MzEgODMuNDMxIDcwIDEwMCA3MFoiIGZpbGw9IiM2NDc0OEYiLz4KPC9zdmc+';
              }}
            />
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-4">
            <button
              onClick={() => openInNewTab(token.imageURI)}
              className="flex-1 bg-dark-700 hover:bg-dark-600 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View Full Size</span>
            </button>
            <button
              onClick={() => copyToClipboard(token.imageURI)}
              className="bg-dark-700 hover:bg-dark-600 text-white py-3 px-4 rounded-lg font-medium transition-colors"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Token Info */}
        <div className="space-y-6">
          {/* Basic Info */}
          <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
            <h1 className="text-3xl font-bold text-white mb-2">{token.name}</h1>
            <p className="text-dark-300 text-lg mb-4">{token.description}</p>
            
            <div className="flex items-center space-x-2 mb-4">
              <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                #{token.tokenId}
              </span>
            </div>
          </div>

          {/* Token Details */}
          <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">Token Details</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-dark-300">
                  <Hash className="w-4 h-4" />
                  <span>Token ID</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-white font-medium">{token.tokenId}</span>
                  <button
                    onClick={() => copyToClipboard(token.tokenId)}
                    className="text-dark-400 hover:text-white transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-dark-300">
                  <Calendar className="w-4 h-4" />
                  <span>Created</span>
                </div>
                <span className="text-white">{formatDate(token.createdAt)}</span>
              </div>

              {account && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-dark-300">
                    <User className="w-4 h-4" />
                    <span>Owner</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-white font-medium">
                      {formatAddress(account)}
                    </span>
                    <button
                      onClick={() => copyToClipboard(account)}
                      className="text-dark-400 hover:text-white transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Blockchain Info */}
          <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
            <h3 className="text-xl font-semibold text-white mb-4">Blockchain Info</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-dark-300">Contract Address</span>
                <div className="flex items-center space-x-2">
                  <span className="text-white font-mono text-sm">
                    {process.env.REACT_APP_CONTRACT_ADDRESS ? 
                      formatAddress(process.env.REACT_APP_CONTRACT_ADDRESS) : 
                      'Not configured'
                    }
                  </span>
                  {process.env.REACT_APP_CONTRACT_ADDRESS && (
                    <button
                      onClick={() => copyToClipboard(process.env.REACT_APP_CONTRACT_ADDRESS)}
                      className="text-dark-400 hover:text-white transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-dark-300">Token Standard</span>
                <span className="text-white">ERC-721</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-4">
            <Link
              to="/mint"
              className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors text-center"
            >
              Mint Another NFT
            </Link>
            <Link
              to="/tokens"
              className="flex-1 bg-dark-700 hover:bg-dark-600 text-white py-3 px-6 rounded-lg font-semibold transition-colors text-center"
            >
              View Collection
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenDetail;
