import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Chess, Lock, Eye, Zap, Settings } from 'lucide-react';

// Components
import Navigation from '@/components/Navigation';
import Dashboard from '@/components/Dashboard';
import EncryptMessage from '@/components/EncryptMessage';
import DecryptMessage from '@/components/DecryptMessage';
import ChessBoard from '@/components/ChessBoard';
import Multiplayer from '@/components/Multiplayer';
import Puzzles from '@/components/Puzzles';
import SettingsPage from '@/components/Settings';

// Stores
import { useAppStore } from '@/stores/appStore';

const App: React.FC = () => {
  const { theme } = useAppStore();

  return (
    <div className={`min-h-screen bg-chess-900 text-chess-100 ${theme === 'dark' ? 'dark' : ''}`}>
      {/* Matrix background effect */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0 matrix-bg"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <Navigation />
        
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 py-8"
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/encrypt" element={<EncryptMessage />} />
            <Route path="/decrypt" element={<DecryptMessage />} />
            <Route path="/chess" element={<ChessBoard />} />
            <Route path="/multiplayer" element={<Multiplayer />} />
            <Route path="/puzzles" element={<Puzzles />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </motion.main>
      </div>

      {/* Security status indicator */}
      <div className="fixed bottom-4 right-4 z-20">
        <motion.div
          className="flex items-center space-x-2 bg-chess-800/80 backdrop-blur-sm rounded-lg px-3 py-2 border border-crypto-500/30"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-2 h-2 bg-crypto-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-terminal text-crypto-400">QUANTUM-SAFE</span>
        </motion.div>
      </div>
    </div>
  );
};

export default App; 