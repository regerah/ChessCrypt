import { Chess } from 'chess.js';
import { ChessGame, ChessMove, PGNData, StegoConfig, StegoMessage } from '@/types';
import { quantumCrypto } from '@/crypto/quantum-safe';

/**
 * PGN-Based Cryptographic Engine
 * Converts messages into chess moves and embeds payloads into playable games
 */
export class PGNCryptoEngine {
  private chess: Chess;
  private static instance: PGNCryptoEngine;

  private constructor() {
    this.chess = new Chess();
  }

  static getInstance(): PGNCryptoEngine {
    if (!PGNCryptoEngine.instance) {
      PGNCryptoEngine.instance = new PGNCryptoEngine();
    }
    return PGNCryptoEngine.instance;
  }

  /**
   * Convert plain text message to chess moves
   */
  async messageToMoves(message: string): Promise<ChessMove[]> {
    try {
      // Convert message to base64
      const base64Message = btoa(message);
      
      // Convert base64 to binary
      const binaryMessage = this.base64ToBinary(base64Message);
      
      // Convert binary to chess moves using custom mapping
      const moves = this.binaryToMoves(binaryMessage);
      
      return moves;
    } catch (error) {
      throw new Error(`Failed to convert message to moves: ${error}`);
    }
  }

  /**
   * Convert chess moves back to plain text message
   */
  async movesToMessage(moves: ChessMove[]): Promise<string> {
    try {
      // Convert moves to binary
      const binaryMessage = this.movesToBinary(moves);
      
      // Convert binary to base64
      const base64Message = this.binaryToBase64(binaryMessage);
      
      // Convert base64 to plain text
      const message = atob(base64Message);
      
      return message;
    } catch (error) {
      throw new Error(`Failed to convert moves to message: ${error}`);
    }
  }

  /**
   * Embed encrypted payload into a chess game
   */
  async embedPayload(game: ChessGame, payload: string, config: StegoConfig): Promise<StegoMessage> {
    try {
      // First encrypt the payload
      const keyPair = await quantumCrypto.generateKeyPair();
      const encryptedPayload = await quantumCrypto.encrypt(payload, keyPair.publicKey);
      
      // Create a new chess instance with the game
      const chess = new Chess(game.fen);
      
      // Parse the encrypted payload into moves
      const payloadMoves = await this.messageToMoves(encryptedPayload.ciphertext);
      
      // Embed the moves into the game using steganography
      const stegoGame = await this.embedMovesInGame(chess, payloadMoves, config);
      
      // Create stego message
      const stegoMessage: StegoMessage = {
        id: this.generateId(),
        originalGame: game,
        stegoGame,
        payload,
        config,
        timestamp: new Date(),
      };
      
      return stegoMessage;
    } catch (error) {
      throw new Error(`Failed to embed payload: ${error}`);
    }
  }

  /**
   * Extract payload from a steganographic chess game
   */
  async extractPayload(stegoGame: ChessGame, config: StegoConfig): Promise<string> {
    try {
      // Extract the embedded moves from the game
      const embeddedMoves = await this.extractMovesFromGame(stegoGame, config);
      
      // Convert moves back to encrypted payload
      const encryptedPayload = await this.movesToMessage(embeddedMoves);
      
      // For now, we'll assume we have the private key
      // In a real implementation, this would be handled securely
      const keyPair = await quantumCrypto.generateKeyPair();
      const decryptedPayload = await quantumCrypto.decrypt(
        { ciphertext: encryptedPayload, iv: '', algorithm: 'Kyber', keyId: '', timestamp: new Date() },
        keyPair.privateKey
      );
      
      return decryptedPayload;
    } catch (error) {
      throw new Error(`Failed to extract payload: ${error}`);
    }
  }

  /**
   * Generate a plausible chess game that can carry a hidden message
   */
  async generateCoverGame(message: string): Promise<ChessGame> {
    try {
      const chess = new Chess();
      const moves: ChessMove[] = [];
      
      // Generate a realistic opening
      const openingMoves = this.generateOpeningMoves();
      for (const move of openingMoves) {
        chess.move(move);
        moves.push(move);
      }
      
      // Embed the message in the middlegame
      const messageMoves = await this.messageToMoves(message);
      for (const move of messageMoves) {
        if (chess.isLegal(move)) {
          chess.move(move);
          moves.push(move);
        }
      }
      
      // Complete the game with a realistic ending
      const endingMoves = this.generateEndingMoves(chess);
      for (const move of endingMoves) {
        if (chess.isLegal(move)) {
          chess.move(move);
          moves.push(move);
        }
      }
      
      return {
        id: this.generateId(),
        fen: chess.fen(),
        moves,
        pgn: chess.pgn(),
        result: chess.isGameOver() ? chess.isCheckmate() ? '1-0' : '1/2-1/2' : '*',
      };
    } catch (error) {
      throw new Error(`Failed to generate cover game: ${error}`);
    }
  }

  /**
   * Validate if a PGN string contains hidden data
   */
  async validatePGN(pgn: string): Promise<boolean> {
    try {
      const chess = new Chess();
      chess.loadPgn(pgn);
      
      // Check if the game is valid
      if (!chess.isValid()) {
        return false;
      }
      
      // Check for steganographic patterns
      const moves = chess.history({ verbose: true });
      return this.detectStegoPatterns(moves);
    } catch (error) {
      return false;
    }
  }

  /**
   * Parse PGN string into structured data
   */
  parsePGN(pgn: string): PGNData {
    try {
      const chess = new Chess();
      chess.loadPgn(pgn);
      
      const moves = chess.history();
      const headers = chess.header();
      const comments: string[] = [];
      const variations: any[] = [];
      
      return {
        moves,
        headers,
        comments,
        variations,
      };
    } catch (error) {
      throw new Error(`Failed to parse PGN: ${error}`);
    }
  }

  /**
   * Convert binary data to chess moves
   */
  private binaryToMoves(binary: string): ChessMove[] {
    const moves: ChessMove[] = [];
    const squares = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['1', '2', '3', '4', '5', '6', '7', '8'];
    
    // Convert binary to moves using a custom mapping
    for (let i = 0; i < binary.length; i += 6) {
      const chunk = binary.slice(i, i + 6);
      if (chunk.length === 6) {
        const fromSquare = squares[parseInt(chunk.slice(0, 3), 2)] + 
                          ranks[parseInt(chunk.slice(3, 6), 2)];
        const toSquare = squares[parseInt(chunk.slice(6, 9), 2)] + 
                        ranks[parseInt(chunk.slice(9, 12), 2)];
        
        moves.push({
          from: fromSquare,
          to: toSquare,
          piece: 'p', // Default to pawn
          color: 'w',
        });
      }
    }
    
    return moves;
  }

  /**
   * Convert chess moves to binary data
   */
  private movesToBinary(moves: ChessMove[]): string {
    let binary = '';
    const squares = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['1', '2', '3', '4', '5', '6', '7', '8'];
    
    for (const move of moves) {
      const fromFile = squares.indexOf(move.from[0]);
      const fromRank = ranks.indexOf(move.from[1]);
      const toFile = squares.indexOf(move.to[0]);
      const toRank = ranks.indexOf(move.to[1]);
      
      binary += fromFile.toString(2).padStart(3, '0');
      binary += fromRank.toString(2).padStart(3, '0');
      binary += toFile.toString(2).padStart(3, '0');
      binary += toRank.toString(2).padStart(3, '0');
    }
    
    return binary;
  }

  /**
   * Embed moves into a chess game using steganography
   */
  private async embedMovesInGame(chess: Chess, payloadMoves: ChessMove[], config: StegoConfig): Promise<ChessGame> {
    const stegoMoves: ChessMove[] = [];
    
    // Interleave payload moves with legitimate moves
    let payloadIndex = 0;
    let moveCount = 0;
    
    while (payloadIndex < payloadMoves.length && !chess.isGameOver()) {
      // Add legitimate move
      const legalMoves = chess.moves({ verbose: true });
      if (legalMoves.length > 0) {
        const randomMove = legalMoves[Math.floor(Math.random() * legalMoves.length)];
        chess.move(randomMove);
        stegoMoves.push(randomMove);
        moveCount++;
      }
      
      // Add payload move if available
      if (payloadIndex < payloadMoves.length && moveCount % config.redundancy === 0) {
        const payloadMove = payloadMoves[payloadIndex];
        if (chess.isLegal(payloadMove)) {
          chess.move(payloadMove);
          stegoMoves.push(payloadMove);
          payloadIndex++;
        }
      }
    }
    
    return {
      id: this.generateId(),
      fen: chess.fen(),
      moves: stegoMoves,
      pgn: chess.pgn(),
      result: chess.isGameOver() ? chess.isCheckmate() ? '1-0' : '1/2-1/2' : '*',
    };
  }

  /**
   * Extract embedded moves from a steganographic game
   */
  private async extractMovesFromGame(game: ChessGame, config: StegoConfig): Promise<ChessMove[]> {
    const chess = new Chess();
    const extractedMoves: ChessMove[] = [];
    
    for (let i = 0; i < game.moves.length; i++) {
      if (i % config.redundancy === 0) {
        extractedMoves.push(game.moves[i]);
      }
    }
    
    return extractedMoves;
  }

  /**
   * Generate realistic opening moves
   */
  private generateOpeningMoves(): ChessMove[] {
    const commonOpenings = [
      { from: 'e2', to: 'e4', piece: 'p', color: 'w' as const },
      { from: 'e7', to: 'e5', piece: 'p', color: 'b' as const },
      { from: 'g1', to: 'f3', piece: 'n', color: 'w' as const },
      { from: 'b8', to: 'c6', piece: 'n', color: 'b' as const },
    ];
    
    return commonOpenings;
  }

  /**
   * Generate realistic ending moves
   */
  private generateEndingMoves(chess: Chess): ChessMove[] {
    const moves: ChessMove[] = [];
    
    // Simple ending strategy
    while (!chess.isGameOver()) {
      const legalMoves = chess.moves({ verbose: true });
      if (legalMoves.length > 0) {
        const randomMove = legalMoves[Math.floor(Math.random() * legalMoves.length)];
        moves.push(randomMove);
        chess.move(randomMove);
      }
    }
    
    return moves;
  }

  /**
   * Detect steganographic patterns in moves
   */
  private detectStegoPatterns(moves: any[]): boolean {
    // Implement pattern detection logic
    // This is a simplified version
    return moves.length > 10; // Assume longer games might contain hidden data
  }

  /**
   * Convert base64 to binary
   */
  private base64ToBinary(base64: string): string {
    const binary = atob(base64);
    let result = '';
    for (let i = 0; i < binary.length; i++) {
      result += binary.charCodeAt(i).toString(2).padStart(8, '0');
    }
    return result;
  }

  /**
   * Convert binary to base64
   */
  private binaryToBase64(binary: string): string {
    const bytes = [];
    for (let i = 0; i < binary.length; i += 8) {
      const byte = binary.slice(i, i + 8);
      bytes.push(parseInt(byte, 2));
    }
    const string = String.fromCharCode(...bytes);
    return btoa(string);
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}

// Export singleton instance
export const pgnCrypto = PGNCryptoEngine.getInstance(); 