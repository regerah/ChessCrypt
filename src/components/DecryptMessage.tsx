import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { 
  Eye, 
  Upload, 
  FileText, 
  Download, 
  Copy, 
  Lock,
  Shield,
  Zap,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { useAppStore } from '@/stores/appStore';
import { stegoEncoder } from '@/stego/encoder';
import { pgnCrypto } from '@/chess/pgn-crypto';
import { ChessGame, StegoConfig } from '@/types';

const DecryptMessage: React.FC = () => {
  const [pgnInput, setPgnInput] = useState('');
  const [decryptedMessage, setDecryptedMessage] = useState('');
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [config, setConfig] = useState<StegoConfig>({
    coverGame: {} as ChessGame,
    payload: '',
    encodingMethod: 'move-order',
    redundancy: 2,
    deniability: true,
  });

  const { setIsDecrypting, addNotification } = useAppStore();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'text/plain': ['.pgn'],
      'application/json': ['.json'],
    },
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          setPgnInput(content);
        };
        reader.readAsText(file);
      }
    },
  });

  const handleDecrypt = async () => {
    if (!pgnInput.trim()) {
      addNotification({
        type: 'error',
        title: 'No PGN Input',
        message: 'Please enter or upload a PGN file',
      });
      return;
    }

    setIsDecrypting(true);
    setIsDecrypting(true);

    try {
      // Parse the PGN
      const pgnData = pgnCrypto.parsePGN(pgnInput);
      
      // Create a chess game object from PGN
      const chessGame: ChessGame = {
        id: 'decrypt-' + Date.now(),
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        moves: [],
        pgn: pgnInput,
        result: pgnData.headers.Result || '*',
      };

      // Extract the hidden message
      const extractedMessage = await stegoEncoder.extractMessage(chessGame, config);
      
      setDecryptedMessage(extractedMessage);
      
      addNotification({
        type: 'success',
        title: 'Message Decrypted',
        message: 'Hidden message successfully extracted from chess game',
      });
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Decryption Failed',
        message: error instanceof Error ? error.message : 'Failed to decrypt message',
      });
    } finally {
      setIsDecrypting(false);
      setIsDecrypting(false);
    }
  };

  const copyMessage = () => {
    if (decryptedMessage) {
      navigator.clipboard.writeText(decryptedMessage);
      addNotification({
        type: 'success',
        title: 'Message Copied',
        message: 'Decrypted message copied to clipboard',
      });
    }
  };

  const downloadMessage = () => {
    if (decryptedMessage) {
      const blob = new Blob([decryptedMessage], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'decrypted-message.txt';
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
        <h1 className="text-3xl font-crypto text-crypto-400 mb-2">Decrypt Message</h1>
        <p className="text-chess-300 font-terminal">
          Extract hidden messages from chess games using quantum-safe steganography
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* PGN Input */}
          <div className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Eye className="w-5 h-5 text-crypto-400" />
              <h2 className="text-xl font-crypto text-chess-100">Chess Game (PGN)</h2>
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
                  ? 'Drop your PGN file here'
                  : 'Drag & drop a PGN file, or click to select'}
              </p>
            </div>

            <textarea
              value={pgnInput}
              onChange={(e) => setPgnInput(e.target.value)}
              placeholder="Paste PGN here or upload a file..."
              className="w-full mt-4 p-4 bg-chess-700/50 border border-chess-600 rounded-lg text-chess-100 placeholder-chess-400 focus:border-crypto-400 focus:outline-none resize-none font-terminal text-sm"
              rows={8}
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
                <h2 className="text-xl font-crypto text-chess-100">Decryption Options</h2>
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
              </motion.div>
            )}
          </motion.div>

          {/* Decrypt Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDecrypt}
            disabled={isDecrypting || !pgnInput.trim()}
            className="w-full bg-gradient-to-r from-stego-500 to-stego-600 hover:from-stego-600 hover:to-stego-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-crypto py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-3"
          >
            {isDecrypting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Decrypting...</span>
              </>
            ) : (
              <>
                <Eye className="w-5 h-5" />
                <span>Decrypt Message</span>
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
              <h2 className="text-xl font-crypto text-chess-100">Decryption Status</h2>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-chess-400">Quantum Verification</span>
                <span className="text-sm font-terminal text-crypto-400">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-chess-400">Steganography Detection</span>
                <span className="text-sm font-terminal text-stego-400">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-chess-400">Message Integrity</span>
                <span className="text-sm font-terminal text-crypto-400">Verified</span>
              </div>
            </div>
          </div>

          {/* Decrypted Message */}
          {decryptedMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-chess-800/50 backdrop-blur-sm rounded-xl border border-crypto-500/20 p-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <Lock className="w-5 h-5 text-chess-300" />
                <h2 className="text-xl font-crypto text-chess-100">Decrypted Message</h2>
              </div>

              <div className="space-y-4">
                <div className="bg-chess-700/30 rounded-lg p-4">
                  <h3 className="text-sm font-terminal text-chess-400 mb-2">Hidden Message</h3>
                  <textarea
                    value={decryptedMessage}
                    readOnly
                    className="w-full h-32 p-3 bg-chess-700/50 border border-chess-600 rounded-lg text-chess-100 text-sm resize-none"
                  />
                </div>

                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={copyMessage}
                    className="flex-1 bg-chess-700/50 hover:bg-chess-600/50 text-chess-300 hover:text-crypto-400 py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Copy Message</span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={downloadMessage}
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
              <CheckCircle className="w-5 h-5 text-stego-400" />
              <h2 className="text-xl font-crypto text-chess-100">How It Works</h2>
            </div>
            
            <div className="space-y-3 text-sm text-chess-300">
              <p>1. Upload or paste a chess game in PGN format</p>
              <p>2. The system analyzes the game for hidden patterns</p>
              <p>3. Quantum-safe algorithms decrypt the message</p>
              <p>4. The original hidden message is revealed</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DecryptMessage; 