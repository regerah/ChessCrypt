import { Chess } from 'chess.js';
import { ChessGame, ChessMove, StegoConfig, StegoMessage, StegoTemplate } from '@/types';
import { quantumCrypto } from '@/crypto/quantum-safe';

/**
 * Steganography Encoder/Decoder
 * Embeds and extracts hidden messages in chess games
 */
export class StegoEncoder {
  private static instance: StegoEncoder;
  private templates: StegoTemplate[] = [];

  private constructor() {
    this.initializeTemplates();
  }

  static getInstance(): StegoEncoder {
    if (!StegoEncoder.instance) {
      StegoEncoder.instance = new StegoEncoder();
    }
    return StegoEncoder.instance;
  }

  /**
   * Embed message into chess game using steganography
   */
  async embedMessage(game: ChessGame, message: string, config: StegoConfig): Promise<StegoMessage> {
    try {
      // Encrypt the message first
      const keyPair = await quantumCrypto.generateKeyPair();
      const encryptedMessage = await quantumCrypto.encrypt(message, keyPair.publicKey);
      
      // Convert encrypted message to binary
      const binaryMessage = this.stringToBinary(encryptedMessage.ciphertext);
      
      // Embed binary data into game moves
      const stegoGame = await this.embedBinaryInGame(game, binaryMessage, config);
      
      return {
        id: this.generateId(),
        originalGame: game,
        stegoGame,
        payload: message,
        config,
        timestamp: new Date(),
      };
    } catch (error) {
      throw new Error(`Steganography embedding failed: ${error}`);
    }
  }

  /**
   * Extract hidden message from chess game
   */
  async extractMessage(stegoGame: ChessGame, config: StegoConfig): Promise<string> {
    try {
      // Extract binary data from game
      const binaryMessage = await this.extractBinaryFromGame(stegoGame, config);
      
      // Convert binary to encrypted message
      const encryptedMessage = this.binaryToString(binaryMessage);
      
      // Decrypt the message
      const keyPair = await quantumCrypto.generateKeyPair();
      const decryptedMessage = await quantumCrypto.decrypt(
        { ciphertext: encryptedMessage, iv: '', algorithm: 'Kyber', keyId: '', timestamp: new Date() },
        keyPair.privateKey
      );
      
      return decryptedMessage;
    } catch (error) {
      throw new Error(`Steganography extraction failed: ${error}`);
    }
  }

  /**
   * Generate cover game from template
   */
  async generateCoverGame(templateId: string, message: string): Promise<ChessGame> {
    const template = this.templates.find(t => t.id === templateId);
    if (!template) {
      throw new Error('Template not found');
    }

    const chess = new Chess(template.game.fen);
    const moves = [...template.game.moves];
    
    // Embed message in the game
    const config: StegoConfig = {
      coverGame: template.game,
      payload: message,
      encodingMethod: 'move-order',
      redundancy: 2,
      deniability: true,
    };

    return await this.embedBinaryInGame(template.game, this.stringToBinary(message), config);
  }

  /**
   * Embed binary data into chess game
   */
  private async embedBinaryInGame(game: ChessGame, binaryData: string, config: StegoConfig): Promise<ChessGame> {
    const chess = new Chess(game.fen);
    const stegoMoves: ChessMove[] = [];
    let binaryIndex = 0;

    for (let i = 0; i < game.moves.length && binaryIndex < binaryData.length; i++) {
      const move = game.moves[i];
      
      // Add legitimate move
      if (chess.isLegal(move)) {
        chess.move(move);
        stegoMoves.push(move);
      }

      // Embed binary bit in move timing or position
      if (i % config.redundancy === 0 && binaryIndex < binaryData.length) {
        const bit = binaryData[binaryIndex];
        const modifiedMove = this.modifyMoveForBit(move, bit);
        
        if (chess.isLegal(modifiedMove)) {
          chess.move(modifiedMove);
          stegoMoves.push(modifiedMove);
        }
        binaryIndex++;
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
   * Extract binary data from chess game
   */
  private async extractBinaryFromGame(game: ChessGame, config: StegoConfig): Promise<string> {
    let binaryData = '';
    
    for (let i = 0; i < game.moves.length; i++) {
      if (i % config.redundancy === 0) {
        const move = game.moves[i];
        const bit = this.extractBitFromMove(move);
        binaryData += bit;
      }
    }
    
    return binaryData;
  }

  /**
   * Modify move to encode a bit
   */
  private modifyMoveForBit(move: ChessMove, bit: string): ChessMove {
    // Simple encoding: use different piece types for 0/1
    const modifiedMove = { ...move };
    
    if (bit === '1') {
      // Use queen for bit 1
      modifiedMove.piece = 'q';
    } else {
      // Use pawn for bit 0
      modifiedMove.piece = 'p';
    }
    
    return modifiedMove;
  }

  /**
   * Extract bit from move
   */
  private extractBitFromMove(move: ChessMove): string {
    return move.piece === 'q' ? '1' : '0';
  }

  /**
   * Convert string to binary
   */
  private stringToBinary(str: string): string {
    let binary = '';
    for (let i = 0; i < str.length; i++) {
      binary += str.charCodeAt(i).toString(2).padStart(8, '0');
    }
    return binary;
  }

  /**
   * Convert binary to string
   */
  private binaryToString(binary: string): string {
    let str = '';
    for (let i = 0; i < binary.length; i += 8) {
      const byte = binary.slice(i, i + 8);
      str += String.fromCharCode(parseInt(byte, 2));
    }
    return str;
  }

  /**
   * Initialize steganography templates
   */
  private initializeTemplates(): void {
    this.templates = [
      {
        id: 'kasparov-1999',
        name: 'Kasparov vs Topalov 1999',
        description: 'Famous game with tactical brilliance',
        game: {
          id: 'kasparov-1999',
          fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
          moves: [],
          pgn: '1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.f4 Bg7 5.Nf3 c5 6.dxc5 Qa5 7.Bd3 Qxc5 8.Qe2 O-O 9.Be3 Qa5 10.O-O Bg4 11.Rad1 Nc6 12.Bc4 Nh5 13.Bb3 b5 14.a4 b4 15.Nd5 Qxd2 16.Ne7+ Kh8 17.Bxf7 Bxf3 18.gxf3 Qg5+ 19.Kh1 Qh6 20.Ng6+ hxg6 21.Rxd6 Qg7 22.Rd7 Qh6 23.Rxf7 Qg5 24.Rg7+ Kh8 25.Rxh7+ Kg8 26.Rh8#',
          result: '1-0',
        },
        difficulty: 'expert',
        category: 'tactics',
        tags: ['kasparov', 'topalov', 'tactics'],
      },
    ];
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}

// Export singleton instance
export const stegoEncoder = StegoEncoder.getInstance(); 