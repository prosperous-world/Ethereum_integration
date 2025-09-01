import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useWeb3 } from '../contexts/Web3Context';
import { Plus, Package, TrendingUp, Users } from 'lucide-react';

const Home = () => {
  const { account, getTotalSupply } = useWeb3();
  const [totalSupply, setTotalSupply] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTotalSupply = async () => {
      try {
        const supply = await getTotalSupply();
        setTotalSupply(supply);
      } catch (error) {
        console.error('Error fetching total supply:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTotalSupply();
  }, [getTotalSupply]);

  const features = [
    {
      icon: Plus,
      title: 'Mint NFTs',
      description: 'Create and mint your own unique NFTs with custom metadata',
      href: '/mint',
      color: 'bg-primary-500'
    },
    {
      icon: Package,
      title: 'View Collection',
      description: 'Browse and manage your NFT collection',
      href: '/tokens',
      color: 'bg-green-500'
    },
    {
      icon: TrendingUp,
      title: 'Track Performance',
      description: 'Monitor your NFT collection value and performance',
      href: '/tokens',
      color: 'bg-purple-500'
    }
  ];

  const stats = [
    {
      label: 'Total NFTs Minted',
      value: isLoading ? '...' : totalSupply.toString(),
      icon: Package
    },
    {
      label: 'Active Users',
      value: '1,234',
      icon: Users
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white">
          Welcome to <span className="text-primary-400">NFT Mint</span>
        </h1>
        <p className="text-xl text-dark-300 max-w-2xl mx-auto">
          Create, mint, and manage your unique NFTs on the Ethereum blockchain. 
          Start your digital art collection today.
        </p>
        
        {!account && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/mint"
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Start Minting</span>
            </Link>
            <button
              onClick={() => window.open('https://metamask.io', '_blank')}
              className="bg-dark-700 hover:bg-dark-600 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
            >
              Get MetaMask
            </button>
          </div>
        )}
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-dark-800 rounded-lg p-6 border border-dark-700">
              <div className="flex items-center space-x-4">
                <div className="bg-primary-500 p-3 rounded-lg">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-dark-400">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Features Section */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-white text-center">
          What You Can Do
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Link
                key={index}
                to={feature.href}
                className="group bg-dark-800 rounded-lg p-6 border border-dark-700 hover:border-primary-500 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className={`${feature.color} p-3 rounded-lg w-fit mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-dark-400">
                  {feature.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-dark-800 rounded-lg p-8 border border-dark-700">
        <h2 className="text-3xl font-bold text-white text-center mb-8">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-primary-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold">1</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Connect Wallet</h3>
            <p className="text-dark-400">
              Connect your MetaMask wallet to get started
            </p>
          </div>
          <div className="text-center">
            <div className="bg-primary-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold">2</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Create NFT</h3>
            <p className="text-dark-400">
              Upload your image and add metadata for your NFT
            </p>
          </div>
          <div className="text-center">
            <div className="bg-primary-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold">3</span>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Mint & Own</h3>
            <p className="text-dark-400">
              Mint your NFT and become the proud owner
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
