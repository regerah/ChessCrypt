// Core Chess Types
export interface ChessMove {
  from: string;
  to: string;
  piece: string;
  color: 'w' | 'b';
  san?: string;
  flags?: string;
  promotion?: string;
  captured?: string;
}

export interface ChessGame {
  id: string;
  fen: string;
  moves: ChessMove[];
  pgn: string;
  result?: string;
  white?: string;
  black?: string;
  date?: string;
  event?: string;
  site?: string;
}

export interface PGNData {
  moves: string[];
  headers: Record<string, string>;
  comments: string[];
  variations: PGNVariation[];
}

export interface PGNVariation {
  moves: string[];
  comments: string[];
}

// Cryptography Types
export interface CryptoKey {
  id: string;
  publicKey: string;
  privateKey?: string;
  algorithm: 'AES' | 'RSA' | 'Kyber' | 'Dilithium' | 'SIDH';
  keySize: number;
  createdAt: Date;
  expiresAt?: Date;
}

export interface EncryptedMessage {
  id: string;
  ciphertext: string;
  iv: string;
  algorithm: string;
  keyId: string;
  timestamp: Date;
  signature?: string;
}

export interface QuantumKeyPair {
  publicKey: string;
  privateKey: string;
  algorithm: 'Kyber' | 'Dilithium' | 'SIDH';
  keySize: number;
}

// Steganography Types
export interface StegoConfig {
  coverGame: ChessGame;
  payload: string;
  encodingMethod: 'move-order' | 'piece-selection' | 'timing' | 'position';
  redundancy: number;
  deniability: boolean;
}

export interface StegoMessage {
  id: string;
  originalGame: ChessGame;
  stegoGame: ChessGame;
  payload: string;
  config: StegoConfig;
  timestamp: Date;
  signature?: string;
}

export interface StegoTemplate {
  id: string;
  name: string;
  description: string;
  game: ChessGame;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  category: 'opening' | 'middlegame' | 'endgame' | 'tactics';
  tags: string[];
}

// Multiplayer Types
export interface GameSession {
  id: string;
  players: Player[];
  game: ChessGame;
  status: 'waiting' | 'active' | 'completed' | 'abandoned';
  createdAt: Date;
  updatedAt: Date;
  settings: GameSettings;
}

export interface Player {
  id: string;
  name: string;
  rating?: number;
  color: 'w' | 'b';
  isOnline: boolean;
  lastSeen: Date;
}

export interface GameSettings {
  timeControl: string;
  increment: number;
  variant: 'standard' | 'blitz' | 'rapid' | 'bullet';
  rated: boolean;
  allowTakebacks: boolean;
  allowDrawOffers: boolean;
}

// UI State Types
export interface AppState {
  currentUser?: User;
  activeGame?: GameSession;
  selectedMessage?: StegoMessage;
  isEncrypting: boolean;
  isDecrypting: boolean;
  notifications: Notification[];
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  rating: number;
  gamesPlayed: number;
  gamesWon: number;
  createdAt: Date;
  lastLogin: Date;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Security Types
export interface SecurityAudit {
  id: string;
  timestamp: Date;
  action: string;
  userId?: string;
  ipAddress?: string;
  userAgent?: string;
  success: boolean;
  details?: Record<string, any>;
}

export interface KeyRotation {
  id: string;
  oldKeyId: string;
  newKeyId: string;
  timestamp: Date;
  reason: 'expired' | 'compromised' | 'scheduled' | 'manual';
}

// Puzzle Types
export interface CryptoPuzzle {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category: 'steganography' | 'cryptography' | 'chess' | 'mixed';
  game: ChessGame;
  hiddenMessage: string;
  hints: string[];
  solution: string;
  points: number;
  solvedBy: string[];
  createdAt: Date;
}

// Analytics Types
export interface Analytics {
  totalGames: number;
  totalMessages: number;
  encryptionSuccessRate: number;
  averageGameLength: number;
  popularOpenings: string[];
  userActivity: UserActivity[];
}

export interface UserActivity {
  date: string;
  gamesPlayed: number;
  messagesSent: number;
  puzzlesSolved: number;
}

// Error Types
export interface ChessCryptError extends Error {
  code: string;
  details?: Record<string, any>;
  timestamp: Date;
}

export enum ErrorCodes {
  INVALID_MOVE = 'INVALID_MOVE',
  ENCRYPTION_FAILED = 'ENCRYPTION_FAILED',
  DECRYPTION_FAILED = 'DECRYPTION_FAILED',
  INVALID_PGN = 'INVALID_PGN',
  KEY_NOT_FOUND = 'KEY_NOT_FOUND',
  INSUFFICIENT_PERMISSIONS = 'INSUFFICIENT_PERMISSIONS',
  NETWORK_ERROR = 'NETWORK_ERROR',
  QUANTUM_THREAT_DETECTED = 'QUANTUM_THREAT_DETECTED',
}

// Event Types
export interface GameEvent {
  type: 'move' | 'check' | 'checkmate' | 'draw' | 'resign' | 'timeout';
  player: Player;
  data?: any;
  timestamp: Date;
}

export interface CryptoEvent {
  type: 'encrypt' | 'decrypt' | 'key_generated' | 'key_rotated' | 'threat_detected';
  userId?: string;
  data?: any;
  timestamp: Date;
}

// Configuration Types
export interface AppConfig {
  security: SecurityConfig;
  chess: ChessConfig;
  stego: StegoConfig;
  ui: UIConfig;
}

export interface SecurityConfig {
  quantumResistant: boolean;
  keyRotationInterval: number;
  maxKeyAge: number;
  encryptionAlgorithms: string[];
  signatureAlgorithms: string[];
}

export interface ChessConfig {
  defaultTimeControl: string;
  allowedVariants: string[];
  maxGameLength: number;
  ratingSystem: 'elo' | 'glicko' | 'glicko2';
}

export interface UIConfig {
  theme: 'dark' | 'light' | 'auto';
  animations: boolean;
  soundEnabled: boolean;
  notifications: boolean;
  language: string;
} 