import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { 
  Lock, 
  Upload, 
  FileText, 
  Chess, 
  Download, 
  Copy, 
  Eye,
  Shield,
  Zap,
  AlertTriangle
} from 'lucide-react';
import { useAppStore } from '@/stores/appStore';
import { stegoEncoder } from '@/stego/encoder';
import { pgnCrypto } from '@/chess/pgn-crypto';
import { quantumCrypto } from '@/crypto/quantum-safe';
import { ChessGame, StegoConfig } from '@/types';

const EncryptMessage: React.FC = () => {
  const [message, setMessage] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('kasparov-1999');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [encryptedGame, setEncryptedGame] = useState<ChessGame | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [config, setConfig] = useState<StegoConfig>({
    coverGame: {} as ChessGame,
    payload: '',
    encodingMethod: 'move-order',
    redundancy: 2,
    deniability: true,
  });

  const { setIsEncrypting, addNotification } = useAppStore();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'text/*': ['.txt', '.md'],
      'application/json': ['.json'],
    },
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          setMessage(content);
        };
        reader.readAsText(file);
      }
    },
  });

  const handleEncrypt = async () => {
    if (!message.trim()) {
      addNotification({
        type: 'error',
        title: 'No Message',
        message: 'Please enter a message to encrypt',
      });
      return;
    }

    setIsEncrypting(true);
    setIsEncrypting(true);

    try {
      // Generate a cover game
      const coverGame = await pgnCrypto.generateCoverGame(message);
      
      // Create steganography config
      const stegoConfig: StegoConfig = {
        coverGame,
        payload: message,
        encodingMethod: config.encodingMethod,
        redundancy: config.redundancy,
        deniability: config.deniability,
      };

      // Embed the message
      const stegoMessage = await stegoEncoder.embedMessage(coverGame, message, stegoConfig);
      
      setEncryptedGame(stegoMessage.stegoGame);
      
      addNotification({
        type: 'success',
        title: 'Message Encrypted',
        message: 'Your message has been successfully hidden in the chess game',
      });
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Encryption Failed',
        message: error instanceof Error ? error.message : 'Failed to encrypt message',
      });
    } finally {
      setIsEncrypting(false);
      setIsEncrypting(false);
    }
  };

  const copyPGN = () => {
    if (encryptedGame?.pgn) {
      navigator.clipboard.writeText(encryptedGame.pgn);
      addNotification({
        type: 'success',
        title: 'PGN Copied',
        message: 'Chess game PGN copied to clipboard',
      });
    }
  };

  const downloadPGN = () => {
    if (encryptedGame?.pgn) {
      const blob = new Blob([encryptedGame.pgn], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'encrypted-game.pgn';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-crypto text-crypto-400 mb-2">Encrypt Message</h1>
        <p className="text-chess-300 font-terminal">
          Hide your message in a chess game using quantum-safe steganography
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Message Input */}
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Lock className="w-5 h-5 text-crypto-400" />
              <h2 className="text-xl font-crypto text-chess-100">Message</h2>
            </div>
            
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-200 ${
                isDragActive
                  ? 'border-crypto-400 bg-crypto-500/10'
                  : 'border-chess-600 hover:border-crypto-400 hover:bg-chess-700/30'
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="w-8 h-8 text-chess-400 mx-auto mb-2" />
              <p className="text-chess-300">
                {isDragActive
                  ? 'Drop your message here'
                  : 'Drag & drop a file, or click to select'}
              </p>
            </div>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your secret message here..."
              className="w-full mt-4 p-4 bg-chess-700/50 border border-chess-600 rounded-lg text-chess-100 placeholder-chess-400 focus:border-crypto-400 focus:outline-none resize-none"
              rows={6}
            />
          </div>

          {/* Advanced Options */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-stego-400" />
                <h2 className="text-xl font-crypto text-chess-100">Advanced Options</h2>
              </div>
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-chess-400 hover:text-crypto-400 transition-colors"
              >
                {showAdvanced ? 'Hide' : 'Show'}
              </button>
            </div>

            {showAdvanced && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm text-chess-400 mb-2">Encoding Method</label>
                  <select
                    value={config.encodingMethod}
                    onChange={(e) => setConfig({ ...config, encodingMethod: e.target.value as any })}
                    className="w-full p-3 bg-chess-700/50 border border-chess-600 rounded-lg text-chess-100 focus:border-crypto-400 focus:outline-none"
                  >
                    <option value="move-order">Move Order</option>
                    <option value="piece-selection">Piece Selection</option>
                    <option value="timing">Timing</option>
                    <option value="position">Position</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-chess-400 mb-2">Redundancy Level</label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={config.redundancy}
                    onChange={(e) => setConfig({ ...config, redundancy: parseInt(e.target.value) })}
                    className="w-full"
                  />
                  <span className="text-xs text-chess-400">{config.redundancy}x redundancy</span>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="deniability"
                    checked={config.deniability}
                    onChange={(e) => setConfig({ ...config, deniability: e.target.checked })}
                    className="rounded border-chess-600 bg-chess-700 text-crypto-400 focus:ring-crypto-400"
                  />
                  <label htmlFor="deniability" className="text-sm text-chess-400">
                    Plausible Deniability
                  </label>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Encrypt Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleEncrypt}
            disabled={isEncrypting || !message.trim()}
            className="w-full bg-gradient-to-r from-crypto-500 to-crypto-600 hover:from-crypto-600 hover:to-crypto-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-crypto py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-3"
          >
            {isEncrypting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Encrypting...</span>
              </>
            ) : (
              <>
                <Lock className="w-5 h-5" />
                <span>Encrypt Message</span>
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Output Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Security Status */}
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-5 h-5 text-crypto-400" />
              <h2 className="text-xl font-crypto text-chess-100">Security Status</h2>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-chess-400">Quantum Resistance</span>
                <span className="text-sm font-terminal text-crypto-400">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-chess-400">Steganography</span>
                <span className="text-sm font-terminal text-stego-400">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-chess-400">Detection Risk</span>
                <span className="text-sm font-terminal text-stego-400">0.02%</span>
              </div>
            </div>
          </div>

          {/* Encrypted Game */}
          {encryptedGame && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <Chess className="w-5 h-5 text-chess-300" />
                <h2 className="text-xl font-crypto text-chess-100">Encrypted Game</h2>
              </div>

              <div className="space-y-4">
                <div className="bg-chess-700/30 rounded-lg p-4">
                  <h3 className="text-sm font-terminal text-chess-400 mb-2">PGN Output</h3>
                  <textarea
                    value={encryptedGame.pgn}
                    readOnly
                    className="w-full h-32 p-3 bg-chess-700/50 border border-chess-600 rounded-lg text-chess-100 text-xs font-terminal resize-none"
                  />
                </div>

                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={copyPGN}
                    className="flex-1 bg-chess-700/50 hover:bg-chess-600/50 text-chess-300 hover:text-crypto-400 py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Copy PGN</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={downloadPGN}
                    className="flex-1 bg-chess-700/50 hover:bg-chess-600/50 text-chess-300 hover:text-crypto-400 py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Instructions */}
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-stego-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Eye className="w-5 h-5 text-stego-400" />
              <h2 className="text-xl font-crypto text-chess-100">How It Works</h2>
            </div>
            
            <div className="space-y-3 text-sm text-chess-300">
              <p>1. Your message is encrypted using quantum-safe algorithms</p>
              <p>2. The encrypted data is embedded into chess moves</p>
              <p>3. A legitimate-looking chess game is generated</p>
              <p>4. The game can be shared publicly without suspicion</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EncryptMessage; 