const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
require('dotenv').config();

const { Web3 } = require('web3');
const { ethers } = require('ethers');

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Web3 setup
let web3;
let contract;
let contractAddress;

// Initialize Web3 and contract
async function initializeWeb3() {
  try {
    // Connect to Ethereum network (using Infura or local node)
    const providerUrl = process.env.ETHEREUM_PROVIDER_URL || 'http://localhost:8545';
    web3 = new Web3(providerUrl);
    
    // Check connection
    const isConnected = await web3.eth.net.isListening();
    console.log('Web3 connected:', isConnected);
    
    // Contract ABI and address
    const contractABI = require('./contractABI.json');
    contractAddress = process.env.CONTRACT_ADDRESS;
    
    if (contractAddress) {
      contract = new web3.eth.Contract(contractABI, contractAddress);
      console.log('Contract initialized at:', contractAddress);
    } else {
      console.log('Contract address not provided, some features will be disabled');
    }
  } catch (error) {
    console.error('Failed to initialize Web3:', error.message);
  }
}

// Validation middleware
const Joi = require('joi');

const mintTokenSchema = Joi.object({
  name: Joi.string().required().min(1).max(100),
  description: Joi.string().required().min(1).max(500),
  imageURI: Joi.string().uri().required(),
  userAddress: Joi.string().pattern(/^0x[a-fA-F0-9]{40}$/).required()
});

// Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    web3Connected: web3 ? true : false,
    contractAddress: contractAddress || null
  });
});

// Get user's tokens
app.get('/api/tokens/:address', async (req, res) => {
  try {
    const { address } = req.params;
    
    if (!web3.utils.isAddress(address)) {
      return res.status(400).json({ error: 'Invalid Ethereum address' });
    }

    if (!contract) {
      return res.status(503).json({ error: 'Contract not initialized' });
    }

    // Get user's token IDs
    const tokenIds = await contract.methods.getUserTokens(address).call();
    
    // Get metadata for each token
    const tokens = [];
    for (const tokenId of tokenIds) {
      try {
        const metadata = await contract.methods.getTokenMetadata(tokenId).call();
        tokens.push({
          tokenId: tokenId,
          name: metadata.name,
          description: metadata.description,
          imageURI: metadata.imageURI,
          createdAt: new Date(metadata.createdAt * 1000).toISOString(),
          owner: address
        });
      } catch (error) {
        console.error(`Error fetching metadata for token ${tokenId}:`, error);
      }
    }

    res.json({ tokens, count: tokens.length });
  } catch (error) {
    console.error('Error fetching tokens:', error);
    res.status(500).json({ error: 'Failed to fetch tokens' });
  }
});

// Get token metadata
app.get('/api/tokens/:address/:tokenId', async (req, res) => {
  try {
    const { address, tokenId } = req.params;
    
    if (!web3.utils.isAddress(address)) {
      return res.status(400).json({ error: 'Invalid Ethereum address' });
    }

    if (!contract) {
      return res.status(503).json({ error: 'Contract not initialized' });
    }

    const metadata = await contract.methods.getTokenMetadata(tokenId).call();
    
    res.json({
      tokenId: tokenId,
      name: metadata.name,
      description: metadata.description,
      imageURI: metadata.imageURI,
      createdAt: new Date(metadata.createdAt * 1000).toISOString(),
      owner: address
    });
  } catch (error) {
    console.error('Error fetching token metadata:', error);
    res.status(500).json({ error: 'Failed to fetch token metadata' });
  }
});

// Get total supply
app.get('/api/supply', async (req, res) => {
  try {
    if (!contract) {
      return res.status(503).json({ error: 'Contract not initialized' });
    }

    const totalSupply = await contract.methods.getTotalSupply().call();
    res.json({ totalSupply: parseInt(totalSupply) });
  } catch (error) {
    console.error('Error fetching total supply:', error);
    res.status(500).json({ error: 'Failed to fetch total supply' });
  }
});

// Mint token (this would typically be done from frontend, but we provide an endpoint for testing)
app.post('/api/mint', async (req, res) => {
  try {
    const { error, value } = mintTokenSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    if (!contract) {
      return res.status(503).json({ error: 'Contract not initialized' });
    }

    const { name, description, imageURI, userAddress } = value;

    // Note: In a real application, the user would sign the transaction from the frontend
    // This is just for demonstration/testing purposes
    res.json({ 
      message: 'Minting should be done from frontend with user signature',
      data: { name, description, imageURI, userAddress }
    });
  } catch (error) {
    console.error('Error in mint endpoint:', error);
    res.status(500).json({ error: 'Failed to process mint request' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await initializeWeb3();
});

module.exports = app;
