import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Lock, 
  Eye, 
  Chess, 
  Users, 
  Puzzle, 
  Settings, 
  Menu, 
  X,
  Zap,
  Bell
} from 'lucide-react';
import { useAppStore } from '@/stores/appStore';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { notifications, theme, setTheme } = useAppStore();

  const navItems = [
    { path: '/', icon: Shield, label: 'Dashboard', color: 'text-crypto-400' },
    { path: '/encrypt', icon: Lock, label: 'Encrypt', color: 'text-stego-400' },
    { path: '/decrypt', icon: Eye, label: 'Decrypt', color: 'text-crypto-500' },
    { path: '/chess', icon: Chess, label: 'Chess', color: 'text-chess-300' },
    { path: '/multiplayer', icon: Users, label: 'Multiplayer', color: 'text-crypto-600' },
    { path: '/puzzles', icon: Puzzle, label: 'Puzzles', color: 'text-stego-500' },
    { path: '/settings', icon: Settings, label: 'Settings', color: 'text-chess-400' },
  ];

  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <nav className="bg-chess-800/80 backdrop-blur-md border-b border-crypto-500/20 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="relative">
              <Chess className="w-8 h-8 text-crypto-500" />
              <Zap className="w-4 h-4 text-stego-400 absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-xl font-crypto text-crypto-400">ChessCrypt</h1>
              <p className="text-xs font-terminal text-chess-400">Quantum-Safe Steganography</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <motion.div
                  key={item.path}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-crypto-500/20 text-crypto-400 border border-crypto-500/30'
                        : 'text-chess-300 hover:text-crypto-400 hover:bg-chess-700/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-2 text-chess-300 hover:text-crypto-400 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifications > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-stego-500 text-white text-xs rounded-full flex items-center justify-center"
                >
                  {unreadNotifications}
                </motion.div>
              )}
            </motion.button>

            {/* Theme toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 text-chess-300 hover:text-crypto-400 transition-colors"
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </motion.button>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-chess-300 hover:text-crypto-400 transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-crypto-500/20"
            >
              <div className="py-4 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  
                  return (
                    <motion.div
                      key={item.path}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                          isActive
                            ? 'bg-crypto-500/20 text-crypto-400 border border-crypto-500/30'
                            : 'text-chess-300 hover:text-crypto-400 hover:bg-chess-700/50'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation; 