import React from 'react';
import { motion } from 'framer-motion';
import { Puzzle, Trophy, Star, Target, Zap } from 'lucide-react';

const Puzzles: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-crypto text-crypto-400 mb-2">Cryptography Puzzles</h1>
        <p className="text-chess-300 font-terminal">
          Solve steganography and cryptography challenges
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((puzzle) => (
          <motion.div
            key={puzzle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: puzzle * 0.1 }}
            className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6 hover:border-crypto-500/40 transition-all duration-200 cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Puzzle className="w-5 h-5 text-crypto-400" />
                <h3 className="font-crypto text-chess-100">Puzzle {puzzle}</h3>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-stego-400" />
                <span className="text-xs text-chess-400">{puzzle * 10}</span>
              </div>
            </div>
            
            <p className="text-sm text-chess-300 mb-4">
              Find the hidden message in this chess game using steganography techniques.
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 text-stego-400" />
                <span className="text-xs text-chess-400">Difficulty: {puzzle > 3 ? 'Hard' : puzzle > 1 ? 'Medium' : 'Easy'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Trophy className="w-4 h-4 text-crypto-400" />
                <span className="text-xs text-chess-400">{puzzle * 5} solved</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-stego-500/20 p-6"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Zap className="w-5 h-5 text-stego-400" />
          <h2 className="text-xl font-crypto text-chess-100">Leaderboard</h2>
        </div>
        
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((rank) => (
            <div key={rank} className="flex items-center justify-between p-3 bg-chess-700/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-chess-400 font-medium">#{rank}</span>
                <span className="text-chess-200">Player {rank}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Trophy className="w-4 h-4 text-crypto-400" />
                <span className="text-sm font-terminal text-crypto-400">{100 - rank * 10} points</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Puzzles; 