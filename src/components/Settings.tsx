import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Shield, Eye, Zap, Bell, Moon, Sun } from 'lucide-react';
import { useAppStore } from '@/stores/appStore';

const SettingsPage: React.FC = () => {
  const {
    theme,
    setTheme,
    animations,
    setAnimations,
    soundEnabled,
    setSoundEnabled,
    notifications,
    setNotifications,
    language,
    setLanguage,
  } = useAppStore();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-crypto text-crypto-400 mb-2">Settings</h1>
        <p className="text-chess-300 font-terminal">
          Configure your ChessCrypt experience
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Appearance */}
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              {theme === 'dark' ? <Moon className="w-5 h-5 text-crypto-400" /> : <Sun className="w-5 h-5 text-crypto-400" />}
              <h2 className="text-xl font-crypto text-chess-100">Appearance</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-chess-400 mb-2">Theme</label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value as 'dark' | 'light' | 'auto')}
                  className="w-full p-3 bg-chess-700/50 border border-chess-600 rounded-lg text-chess-100 focus:border-crypto-400 focus:outline-none"
                >
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                  <option value="auto">Auto</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm text-chess-400">Animations</label>
                  <p className="text-xs text-chess-500">Enable smooth transitions</p>
                </div>
                <button
                  onClick={() => setAnimations(!animations)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    animations ? 'bg-crypto-500' : 'bg-chess-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      animations ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-5 h-5 text-crypto-400" />
              <h2 className="text-xl font-crypto text-chess-100">Security</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm text-chess-400">Quantum Resistance</label>
                  <p className="text-xs text-chess-500">Enable post-quantum algorithms</p>
                </div>
                <div className="w-2 h-2 bg-crypto-400 rounded-full"></div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm text-chess-400">Steganography</label>
                  <p className="text-xs text-chess-500">Hide messages in chess games</p>
                </div>
                <div className="w-2 h-2 bg-stego-400 rounded-full"></div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm text-chess-400">Key Rotation</label>
                  <p className="text-xs text-chess-500">Automatic key management</p>
                </div>
                <div className="w-2 h-2 bg-crypto-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Notifications */}
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Bell className="w-5 h-5 text-crypto-400" />
              <h2 className="text-xl font-crypto text-chess-100">Notifications</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm text-chess-400">Push Notifications</label>
                  <p className="text-xs text-chess-500">Receive alerts for new messages</p>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications ? 'bg-crypto-500' : 'bg-chess-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm text-chess-400">Sound Effects</label>
                  <p className="text-xs text-chess-500">Play sounds for interactions</p>
                </div>
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    soundEnabled ? 'bg-crypto-500' : 'bg-chess-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      soundEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Language */}
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Eye className="w-5 h-5 text-stego-400" />
              <h2 className="text-xl font-crypto text-chess-100">Language</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-chess-400 mb-2">Interface Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full p-3 bg-chess-700/50 border border-chess-600 rounded-lg text-chess-100 focus:border-crypto-400 focus:outline-none"
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                  <option value="de">Deutsch</option>
                  <option value="zh">中文</option>
                </select>
              </div>
            </div>
          </div>

          {/* Performance */}
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-stego-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-5 h-5 text-stego-400" />
              <h2 className="text-xl font-crypto text-chess-100">Performance</h2>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Encryption Speed</span>
                <span className="text-sm font-terminal text-crypto-400">2.3ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Memory Usage</span>
                <span className="text-sm font-terminal text-stego-400">45MB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-chess-400">Cache Size</span>
                <span className="text-sm font-terminal text-crypto-400">128MB</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SettingsPage; 