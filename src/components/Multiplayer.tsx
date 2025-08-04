import React from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, Eye, Zap, MessageSquare } from 'lucide-react';

const Multiplayer: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-crypto text-crypto-400 mb-2">Multiplayer</h1>
        <p className="text-chess-300 font-terminal">
          Covert communication through chess games
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Users className="w-5 h-5 text-crypto-400" />
              <h2 className="text-xl font-crypto text-chess-100">Active Sessions</h2>
            </div>
            
            <div className="space-y-3">
              {[1, 2, 3].map((session) => (
                <div key={session} className="flex items-center justify-between p-3 bg-chess-700/30 rounded-lg">
                  <div>
                    <p className="text-chess-200 font-medium">Session {session}</p>
                    <p className="text-xs text-chess-400">2 players online</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-crypto-400 rounded-full"></div>
                    <span className="text-xs text-crypto-400">Active</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-stego-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <MessageSquare className="w-5 h-5 text-stego-400" />
              <h2 className="text-xl font-crypto text-chess-100">Covert Chat</h2>
            </div>
            
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {[1, 2, 3, 4, 5].map((msg) => (
                <div key={msg} className="p-3 bg-chess-700/30 rounded-lg">
                  <div className="flex justify-between text-xs text-chess-400 mb-1">
                    <span>Player {msg}</span>
                    <span>12:3{msg}</span>
                  </div>
                  <p className="text-chess-200 text-sm">Hidden message in move {msg}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-5 h-5 text-crypto-400" />
              <h2 className="text-xl font-crypto text-chess-100">Security Status</h2>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Quantum Encryption</span>
                <span className="text-sm font-terminal text-crypto-400">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Steganography</span>
                <span className="text-sm font-terminal text-stego-400">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Detection Risk</span>
                <span className="text-sm font-terminal text-stego-400">0.01%</span>
              </div>
            </div>
          </div>

          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-stego-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Eye className="w-5 h-5 text-stego-400" />
              <h2 className="text-xl font-crypto text-chess-100">Message Stats</h2>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Messages Sent</span>
                <span className="text-sm font-terminal text-crypto-400">47</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Messages Received</span>
                <span className="text-sm font-terminal text-stego-400">52</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Success Rate</span>
                <span className="text-sm font-terminal text-crypto-400">99.8%</span>
              </div>
            </div>
          </div>

          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-5 h-5 text-crypto-400" />
              <h2 className="text-xl font-crypto text-chess-100">Performance</h2>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Latency</span>
                <span className="text-sm font-terminal text-crypto-400">12ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Bandwidth</span>
                <span className="text-sm font-terminal text-stego-400">2.3MB/s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Uptime</span>
                <span className="text-sm font-terminal text-crypto-400">99.9%</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Multiplayer; 