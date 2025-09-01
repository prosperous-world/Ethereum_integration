import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Web3Provider } from './contexts/Web3Context';
import Header from './components/Header';
import Home from './pages/Home';
import MintToken from './pages/MintToken';
import MyTokens from './pages/MyTokens';
import TokenDetail from './pages/TokenDetail';

function App() {
  return (
    <Web3Provider>
      <div className="min-h-screen bg-dark-900">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mint" element={<MintToken />} />
            <Route path="/tokens" element={<MyTokens />} />
            <Route path="/token/:tokenId" element={<TokenDetail />} />
          </Routes>
        </main>
      </div>
    </Web3Provider>
  );
}

export default App;
