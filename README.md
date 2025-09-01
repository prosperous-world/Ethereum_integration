# Ethereum NFT Minting DApp

A full-stack decentralized application (DApp) for minting and managing NFTs on the Ethereum blockchain. This project demonstrates the integration of frontend, backend, and smart contract components to create a complete Web3 application.

## Overview

This project is a comprehensive Ethereum integration that allows users to mint, view, and manage ERC-721 NFTs (Non-Fungible Tokens). The application consists of:

- **Frontend**: React-based web interface with MetaMask wallet integration
- **Backend**: Node.js/Express API server for blockchain interactions
- **Smart Contract**: Solidity ERC-721 contract deployed on Ethereum
- **Docker Support**: Containerized deployment for easy setup

The application provides a complete Web3 experience, from connecting wallets to minting and viewing NFTs, with real-time blockchain data integration.

## Features

- 🎨 **NFT Minting**: Create and mint unique NFTs with custom metadata
- 👛 **Wallet Integration**: Connect MetaMask wallet for blockchain interactions
- 📱 **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS
- 🔗 **Smart Contract Integration**: ERC-721 token contract with metadata support
- 📊 **Token Management**: View and manage your NFT collection
- 🐳 **Docker Support**: Containerized deployment with Docker Compose
- ⚡ **Real-time Updates**: Live blockchain data and transaction status

## Tech Stack

### Frontend
- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Ethers.js** - Ethereum library
- **React Router** - Navigation
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Web3.js** - Blockchain interaction
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Joi** - Input validation

### Smart Contract
- **Solidity** - Smart contract language
- **OpenZeppelin** - ERC-721 implementation
- **Hardhat** - Development framework (optional)

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## Prerequisites

- **Node.js 18+** - JavaScript runtime environment
- **npm or yarn** - Package manager
- **MetaMask browser extension** - Ethereum wallet for blockchain interactions
- **Docker and Docker Compose** - For containerized deployment (optional)
- **Git** - Version control system
- **Modern web browser** - Chrome, Firefox, Safari, or Edge with MetaMask support

## Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ethereum-integration
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all dependencies (frontend + backend)
npm run install:all
```

### 3. Environment Setup

Create environment files for both frontend and backend:

#### Backend (.env)
```bash
# Copy the example file
cp backend/env.example backend/.env

# Edit the file with your configuration
PORT=3001
NODE_ENV=development
ETHEREUM_PROVIDER_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID
CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
CORS_ORIGIN=http://localhost:3000
```

#### Frontend (.env)
```bash
# Create .env file in frontend directory
REACT_APP_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
REACT_APP_API_URL=http://localhost:3001
```

**Note**: You'll need to obtain an Infura Project ID (or use another Ethereum provider) for the `ETHEREUM_PROVIDER_URL`. Sign up at [Infura](https://infura.io/) to get your project ID.

### 4. Deploy Smart Contract (Optional)

If you want to deploy your own smart contract:

1. Install Hardhat:
```bash
npm install -g hardhat
```

2. Deploy the contract:
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

3. Update the contract address in your environment files.

### 5. Start Development Servers

```bash
# Start both frontend and backend
npm run dev

# Or start them separately
npm run dev:frontend  # Frontend on http://localhost:3000
npm run dev:backend   # Backend on http://localhost:3001
```

### 6. Docker Deployment (Alternative)

```bash
# Build and start containers
npm run docker:build
npm run docker:up

# Stop containers
npm run docker:down
```

## Project Structure

```
ethereum-integration/
├── contracts/
│   └── MyToken.sol              # ERC-721 smart contract
├── backend/
│   ├── server.js               # Express server
│   ├── contractABI.json        # Contract ABI
│   ├── package.json
│   └── env.example
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── contexts/          # Web3 context
│   │   ├── pages/             # Page components
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── tailwind.config.js
├── docker-compose.yml
├── Dockerfile.frontend
├── Dockerfile.backend
└── README.md
```

## API Endpoints

### Backend API (Port 3001)

- `GET /api/health` - Health check
- `GET /api/tokens/:address` - Get user's tokens
- `GET /api/tokens/:address/:tokenId` - Get specific token metadata
- `GET /api/supply` - Get total token supply
- `POST /api/mint` - Mint new token (for testing)

## Smart Contract Functions

### MyToken.sol

- `mintToken(name, description, imageURI)` - Mint a new NFT
- `getTokenMetadata(tokenId)` - Get token metadata
- `getUserTokens(user)` - Get user's token IDs
- `getTotalSupply()` - Get total tokens minted
- `ownerOf(tokenId)` - Get token owner
- `balanceOf(owner)` - Get user's token count

## Usage

### 1. Connect Wallet
- Click "Connect Wallet" in the header
- Approve MetaMask connection
- Ensure you're on the correct network (Sepolia testnet recommended)

### 2. Mint NFT
- Navigate to "Mint Token" page
- Upload an image
- Enter name and description
- Click "Mint NFT"
- Confirm transaction in MetaMask

### 3. View Collection
- Go to "My Tokens" page
- Browse your NFT collection
- Click on any NFT to view details

### 4. Token Details
- View full token metadata
- Copy addresses and IDs
- View full-size images

## Error Handling

The application includes comprehensive error handling for:

- **Insufficient Funds**: Gas fee errors
- **Network Issues**: Connection problems
- **Contract Errors**: Deployment and interaction issues
- **User Errors**: Invalid inputs and wallet issues

## Security Features

- **Input Validation**: Joi schema validation
- **Rate Limiting**: Express rate limiting
- **CORS Protection**: Cross-origin request handling
- **Helmet Security**: Security headers
- **Environment Variables**: Secure configuration

## Development

### Adding New Features

1. **Frontend Components**: Add to `frontend/src/components/`
2. **Pages**: Add to `frontend/src/pages/`
3. **API Routes**: Add to `backend/server.js`
4. **Smart Contract**: Modify `contracts/MyToken.sol`

### Testing

```bash
# Frontend tests
cd frontend && npm test

# Backend tests
cd backend && npm test
```

### Building for Production

```bash
# Frontend build
cd frontend && npm run build

# Docker build
npm run docker:build
```

## Troubleshooting

### Common Issues

1. **Dev Server Error: "Invalid options object. Dev Server has been initialized using an options object that does not match the API schema"**
   - **Solution**: This has been fixed in the webpack configuration
   - The `allowedHosts` setting was incorrectly set as a string instead of an array
   - If you encounter this error, ensure you're using the latest version of the code

2. **MetaMask Not Connected**
   - Ensure MetaMask is installed
   - Check if you're on the correct network
   - Try refreshing the page

3. **Transaction Fails**
   - Check if you have enough ETH for gas
   - Verify network connection
   - Check contract address configuration

4. **Images Not Loading**
   - Ensure image URLs are accessible
   - Check CORS settings
   - Verify image format support

5. **Backend Connection Issues**
   - Check if backend is running on port 3001
   - Verify environment variables
   - Check network connectivity

6. **Port Already in Use**
   - Ensure ports 3000 and 3001 are not occupied by other applications
   - Kill existing processes or change ports in configuration

### Debug Mode

Enable debug logging by setting `NODE_ENV=development` in backend environment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the documentation

## Assumptions and Decisions

### Technical Decisions

1. **ERC-721 Standard**: Chose ERC-721 over ERC-1155 for simplicity and broader compatibility
2. **OpenZeppelin Contracts**: Used OpenZeppelin's battle-tested ERC-721 implementation for security
3. **Ethers.js**: Selected Ethers.js over Web3.js for better TypeScript support and modern API
4. **React 18**: Used latest React version with hooks and modern patterns
5. **Tailwind CSS**: Chose utility-first CSS framework for rapid development
6. **Express.js Backend**: Simple, lightweight backend for API endpoints
7. **Docker Containerization**: For consistent deployment across environments

### Architecture Decisions

1. **Separation of Concerns**: Frontend handles UI, backend handles blockchain interactions
2. **MetaMask Integration**: Direct wallet connection for user authentication
3. **RESTful API**: Simple HTTP endpoints for data retrieval
4. **Environment-based Configuration**: Different settings for development/production
5. **Proxy Configuration**: Frontend proxies API calls to backend

### Assumptions

1. **User has MetaMask**: Application assumes users have MetaMask installed
2. **Network Compatibility**: Designed for Ethereum mainnet and testnets (Sepolia)
3. **Gas Fees**: Users are responsible for transaction gas fees
4. **Image Storage**: Images are stored as URIs (not on-chain)
5. **Single Contract**: One NFT contract per deployment

## Known Issues and Limitations

### Current Limitations

1. **Gas Costs**: All transactions require ETH for gas fees
2. **Network Dependency**: Requires stable internet connection
3. **MetaMask Requirement**: Users must have MetaMask installed
4. **Image Storage**: Images are not stored on-chain (IPFS integration not implemented)
5. **Single Network**: Currently configured for one network at a time

### Known Issues

1. **Webpack Configuration**: Fixed `allowedHosts` configuration issue in development
2. **Transaction Failures**: Network congestion can cause transaction failures
3. **MetaMask Popup Blocking**: Some browsers may block MetaMask popups
4. **Contract Deployment**: Requires manual contract deployment and address configuration

### Future Improvements

1. **IPFS Integration**: Store images on IPFS for decentralized storage
2. **Multi-Network Support**: Support for multiple Ethereum networks
3. **Batch Minting**: Allow minting multiple NFTs in one transaction
4. **Advanced Metadata**: Support for complex metadata structures
5. **Mobile Support**: Better mobile wallet integration
6. **Gas Estimation**: Real-time gas fee estimation
7. **Transaction History**: Detailed transaction history and status

## Acknowledgments

- OpenZeppelin for ERC-721 implementation
- Ethers.js team for Ethereum library
- React and Tailwind CSS communities
