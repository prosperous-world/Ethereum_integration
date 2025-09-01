import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWeb3 } from '../contexts/Web3Context';
import { Upload, Plus, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const MintToken = () => {
  const { account, mintToken } = useWeb3();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageURI: ''
  });
  const [isMinting, setIsMinting] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // In a real app, you would upload to IPFS or similar
      // For demo purposes, we'll use a placeholder
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
        setFormData(prev => ({
          ...prev,
          imageURI: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!account) {
      toast.error('Please connect your wallet first');
      return;
    }

    if (!formData.name || !formData.description || !formData.imageURI) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsMinting(true);
    try {
      await mintToken(formData.name, formData.description, formData.imageURI);
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        imageURI: ''
      });
      setImagePreview(null);
      
      // Navigate to tokens page
      navigate('/tokens');
    } catch (error) {
      console.error('Error minting token:', error);
    } finally {
      setIsMinting(false);
    }
  };

  if (!account) {
    return (
      <div className="text-center space-y-6">
        <div className="bg-dark-800 rounded-lg p-8 border border-dark-700">
          <h2 className="text-2xl font-bold text-white mb-4">
            Connect Your Wallet
          </h2>
          <p className="text-dark-300 mb-6">
            You need to connect your wallet to mint NFTs
          </p>
          <button
            onClick={() => window.open('https://metamask.io', '_blank')}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Get MetaMask
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Mint Your NFT</h1>
        <p className="text-dark-300">
          Create and mint your unique NFT on the blockchain
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Image Upload */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-white">
            NFT Image
          </label>
          <div className="border-2 border-dashed border-dark-600 rounded-lg p-6 text-center hover:border-primary-500 transition-colors">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="cursor-pointer">
              {imagePreview ? (
                <div className="space-y-4">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-48 h-48 object-cover rounded-lg mx-auto"
                  />
                  <p className="text-sm text-dark-400">
                    Click to change image
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <Upload className="w-12 h-12 text-dark-400 mx-auto" />
                  <div>
                    <p className="text-white font-medium">
                      Click to upload image
                    </p>
                    <p className="text-sm text-dark-400">
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </div>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Name */}
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium text-white">
            NFT Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter NFT name"
            className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:border-primary-500 transition-colors"
            maxLength={100}
            required
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-medium text-white">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Describe your NFT"
            rows={4}
            className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-lg text-white placeholder-dark-400 focus:outline-none focus:border-primary-500 transition-colors resize-none"
            maxLength={500}
            required
          />
          <p className="text-sm text-dark-400">
            {formData.description.length}/500 characters
          </p>
        </div>

        {/* Preview */}
        {imagePreview && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Preview</h3>
            <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
              <div className="flex items-start space-x-4">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="text-white font-semibold">
                    {formData.name || 'Untitled NFT'}
                  </h4>
                  <p className="text-dark-400 text-sm mt-1">
                    {formData.description || 'No description'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isMinting || !formData.name || !formData.description || !formData.imageURI}
          className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-dark-700 disabled:cursor-not-allowed text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
        >
          {isMinting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Minting...</span>
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" />
              <span>Mint NFT</span>
            </>
          )}
        </button>
      </form>

      {/* Info */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        <h3 className="text-lg font-semibold text-white mb-4">Important Notes</h3>
        <ul className="space-y-2 text-sm text-dark-300">
          <li>• Make sure you have enough ETH for gas fees</li>
          <li>• NFT minting is irreversible</li>
          <li>• Your NFT will be permanently stored on the blockchain</li>
          <li>• You can view your minted NFTs in the "My Tokens" section</li>
        </ul>
      </div>
    </div>
  );
};

export default MintToken;
