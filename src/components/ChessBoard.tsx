import React from 'react';
import { motion } from 'framer-motion';
import { Chess, Shield, Zap, Eye } from 'lucide-react';

const ChessBoard: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-crypto text-crypto-400 mb-2">Chess Board</h1>
        <p className="text-chess-300 font-terminal">
          Play chess with quantum-safe encryption and hidden messaging
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chess Board */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2"
        >
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <Chess className="w-6 h-6 text-chess-300" />
              <h2 className="text-xl font-crypto text-chess-100">Quantum Chess Board</h2>
            </div>
            
            <div className="aspect-square bg-chess-700/30 rounded-lg border border-chess-600 flex items-center justify-center">
              <div className="text-center">
                <Chess className="w-16 h-16 text-chess-400 mx-auto mb-4" />
                <p className="text-chess-300 font-terminal">3D Chess Board Coming Soon</p>
                <p className="text-sm text-chess-400 mt-2">With quantum-safe move validation</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Game Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-5 h-5 text-crypto-400" />
              <h3 className="font-crypto text-chess-100">Game Status</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Player</span>
                <span className="text-sm font-terminal text-crypto-400">White</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Opponent</span>
                <span className="text-sm font-terminal text-stego-400">AI</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Time</span>
                <span className="text-sm font-terminal text-chess-300">10:00</span>
              </div>
            </div>
          </div>

          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-stego-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Eye className="w-5 h-5 text-stego-400" />
              <h3 className="font-crypto text-chess-100">Hidden Message</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Status</span>
                <span className="text-sm font-terminal text-stego-400">Detected</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Length</span>
                <span className="text-sm font-terminal text-crypto-400">24 bytes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Security</span>
                <span className="text-sm font-terminal text-crypto-400">Quantum-Safe</span>
              </div>
            </div>
          </div>

          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-5 h-5 text-crypto-400" />
              <h3 className="font-crypto text-chess-100">Move History</h3>
            </div>
            
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {[1, 2, 3, 4, 5].map((move) => (
                <div key={move} className="flex justify-between text-sm">
                  <span className="text-chess-400">{move}.</span>
                  <span className="text-chess-300">e4</span>
                  <span className="text-chess-300">e5</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ChessBoard; 