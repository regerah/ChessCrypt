import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Lock, 
  Eye, 
  Chess, 
  Users, 
  Puzzle, 
  Zap, 
  TrendingUp,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { useAppStore } from '@/stores/appStore';

const Dashboard: React.FC = () => {
  const { quantumThreatDetected, lastKeyRotation } = useAppStore();

  const stats = [
    { label: 'Games Encrypted', value: '1,247', icon: Lock, color: 'text-crypto-400' },
    { label: 'Messages Hidden', value: '892', icon: Eye, color: 'text-stego-400' },
    { label: 'Active Sessions', value: '23', icon: Users, color: 'text-crypto-500' },
    { label: 'Puzzles Solved', value: '156', icon: Puzzle, color: 'text-stego-500' },
  ];

  const quickActions = [
    {
      title: 'Encrypt Message',
      description: 'Hide your message in a chess game',
      icon: Lock,
      path: '/encrypt',
      color: 'from-crypto-500 to-crypto-600',
    },
    {
      title: 'Decrypt Message',
      description: 'Extract hidden message from PGN',
      icon: Eye,
      path: '/decrypt',
      color: 'from-stego-500 to-stego-600',
    },
    {
      title: 'Play Chess',
      description: 'Start a new quantum-safe game',
      icon: Chess,
      path: '/chess',
      color: 'from-chess-500 to-chess-600',
    },
    {
      title: 'Multiplayer',
      description: 'Join covert communication',
      icon: Users,
      path: '/multiplayer',
      color: 'from-crypto-600 to-crypto-700',
    },
  ];

  const securityStatus = {
    quantumSafe: !quantumThreatDetected,
    lastRotation: lastKeyRotation,
    threatLevel: quantumThreatDetected ? 'HIGH' : 'LOW',
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-crypto text-crypto-400 mb-2">
          ChessCrypt Dashboard
        </h1>
        <p className="text-chess-300 font-terminal">
          The Art of War, Now End-to-End Encrypted
        </p>
      </motion.div>

      {/* Security Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${securityStatus.quantumSafe ? 'bg-crypto-500/20' : 'bg-stego-500/20'}`}>
              {securityStatus.quantumSafe ? (
                <CheckCircle className="w-6 h-6 text-crypto-400" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-stego-400" />
              )}
            </div>
            <div>
              <h3 className="text-lg font-crypto text-chess-100">
                Quantum Security Status
              </h3>
              <p className="text-sm text-chess-400">
                Threat Level: {securityStatus.threatLevel}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-chess-400">Last Key Rotation</p>
            <p className="text-sm font-terminal text-crypto-400">
              {securityStatus.lastRotation 
                ? new Date(securityStatus.lastRotation).toLocaleDateString()
                : 'Never'
              }
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6 hover:border-crypto-500/40 transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-crypto text-chess-100">{stat.value}</p>
                  <p className="text-sm text-chess-400">{stat.label}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-2xl font-crypto text-chess-100 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.title}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link
                  to={action.path}
                  className="block bg-gradient-to-br from-chess-800/50 to-chess-700/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6 hover:border-crypto-500/40 transition-all duration-200 group"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${action.color} group-hover:scale-110 transition-transform duration-200`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-crypto text-chess-100 group-hover:text-crypto-400 transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-chess-400">{action.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <Activity className="w-6 h-6 text-crypto-400" />
          <h2 className="text-2xl font-crypto text-chess-100">Recent Activity</h2>
        </div>
        
        <div className="space-y-4">
          {[
            { action: 'Message encrypted', time: '2 minutes ago', status: 'success' },
            { action: 'Game completed', time: '15 minutes ago', status: 'info' },
            { action: 'Key rotated', time: '1 hour ago', status: 'warning' },
            { action: 'Threat detected', time: '3 hours ago', status: 'error' },
          ].map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="flex items-center justify-between p-3 bg-chess-700/30 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-crypto-400 rounded-full"></div>
                <span className="text-chess-200">{activity.action}</span>
              </div>
              <span className="text-xs text-chess-400 font-terminal">{activity.time}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Zap className="w-5 h-5 text-crypto-400" />
            <h3 className="font-crypto text-chess-100">Quantum Resistance</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-chess-400">Kyber Algorithm</span>
              <span className="text-sm font-terminal text-crypto-400">Active</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-chess-400">Dilithium Signatures</span>
              <span className="text-sm font-terminal text-crypto-400">Active</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-chess-400">SIDH Key Exchange</span>
              <span className="text-sm font-terminal text-stego-400">Standby</span>
            </div>
          </div>
        </div>

        <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-5 h-5 text-stego-400" />
            <h3 className="font-crypto text-chess-100">Steganography</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-chess-400">Cover Games</span>
              <span className="text-sm font-terminal text-stego-400">1,247</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-chess-400">Success Rate</span>
              <span className="text-sm font-terminal text-crypto-400">99.8%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-chess-400">Detection Rate</span>
              <span className="text-sm font-terminal text-stego-400">0.02%</span>
            </div>
          </div>
        </div>

        <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="w-5 h-5 text-chess-300" />
            <h3 className="font-crypto text-chess-100">Performance</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-chess-400">Encryption Speed</span>
              <span className="text-sm font-terminal text-crypto-400">2.3ms</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-chess-400">Memory Usage</span>
              <span className="text-sm font-terminal text-stego-400">45MB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-chess-400">Uptime</span>
              <span className="text-sm font-terminal text-crypto-400">99.9%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard; 