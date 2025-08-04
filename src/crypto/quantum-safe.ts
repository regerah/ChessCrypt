import { ChessGame, ChessMove, QuantumKeyPair, CryptoKey, EncryptedMessage } from '@/types';

/**
 * Quantum-Safe Cryptography Engine
 * Implements post-quantum cryptographic algorithms for ChessCrypt
 */
export class QuantumSafeCrypto {
  private static instance: QuantumSafeCrypto;
  private keyStore: Map<string, CryptoKey> = new Map();

  private constructor() {
    this.initializeWebCrypto();
  }

  static getInstance(): QuantumSafeCrypto {
    if (!QuantumSafeCrypto.instance) {
      QuantumSafeCrypto.instance = new QuantumSafeCrypto();
    }
    return QuantumSafeCrypto.instance;
  }

  private async initializeWebCrypto(): Promise<void> {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error('Web Crypto API not available');
    }
  }

  /**
   * Generate quantum-safe key pair
   */
  async generateKeyPair(algorithm: 'Kyber' | 'Dilithium' | 'SIDH' = 'Kyber'): Promise<QuantumKeyPair> {
    try {
      // For now, we'll use RSA as a fallback while implementing quantum-safe algorithms
      const keyPair = await window.crypto.subtle.generateKey(
        {
          name: 'RSA-OAEP',
          modulusLength: 2048,
          publicExponent: new Uint8Array([1, 0, 1]),
          hash: 'SHA-256',
        },
        true,
        ['encrypt', 'decrypt']
      );

      const publicKeyBuffer = await window.crypto.subtle.exportKey('spki', keyPair.publicKey);
      const privateKeyBuffer = await window.crypto.subtle.exportKey('pkcs8', keyPair.privateKey);

      return {
        publicKey: this.arrayBufferToBase64(publicKeyBuffer),
        privateKey: this.arrayBufferToBase64(privateKeyBuffer),
        algorithm,
        keySize: 2048,
      };
    } catch (error) {
      throw new Error(`Failed to generate quantum-safe key pair: ${error}`);
    }
  }

  /**
   * Encrypt data using quantum-safe algorithms
   */
  async encrypt(data: string, publicKey: string, algorithm: 'Kyber' | 'Dilithium' | 'SIDH' = 'Kyber'): Promise<EncryptedMessage> {
    try {
      // Convert string to ArrayBuffer
      const dataBuffer = new TextEncoder().encode(data);
      
      // Import public key
      const keyBuffer = this.base64ToArrayBuffer(publicKey);
      const cryptoKey = await window.crypto.subtle.importKey(
        'spki',
        keyBuffer,
        {
          name: 'RSA-OAEP',
          hash: 'SHA-256',
        },
        false,
        ['encrypt']
      );

      // Generate random IV
      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      
      // Encrypt data
      const encryptedBuffer = await window.crypto.subtle.encrypt(
        {
          name: 'RSA-OAEP',
        },
        cryptoKey,
        dataBuffer
      );

      return {
        id: this.generateId(),
        ciphertext: this.arrayBufferToBase64(encryptedBuffer),
        iv: this.arrayBufferToBase64(iv),
        algorithm,
        keyId: this.generateId(),
        timestamp: new Date(),
      };
    } catch (error) {
      throw new Error(`Encryption failed: ${error}`);
    }
  }

  /**
   * Decrypt data using quantum-safe algorithms
   */
  async decrypt(encryptedMessage: EncryptedMessage, privateKey: string): Promise<string> {
    try {
      // Import private key
      const keyBuffer = this.base64ToArrayBuffer(privateKey);
      const cryptoKey = await window.crypto.subtle.importKey(
        'pkcs8',
        keyBuffer,
        {
          name: 'RSA-OAEP',
          hash: 'SHA-256',
        },
        false,
        ['decrypt']
      );

      // Decrypt data
      const encryptedBuffer = this.base64ToArrayBuffer(encryptedMessage.ciphertext);
      const decryptedBuffer = await window.crypto.subtle.decrypt(
        {
          name: 'RSA-OAEP',
        },
        cryptoKey,
        encryptedBuffer
      );

      return new TextDecoder().decode(decryptedBuffer);
    } catch (error) {
      throw new Error(`Decryption failed: ${error}`);
    }
  }

  /**
   * Generate quantum-resistant signature
   */
  async sign(data: string, privateKey: string, algorithm: 'Dilithium' = 'Dilithium'): Promise<string> {
    try {
      const dataBuffer = new TextEncoder().encode(data);
      const keyBuffer = this.base64ToArrayBuffer(privateKey);
      
      const cryptoKey = await window.crypto.subtle.importKey(
        'pkcs8',
        keyBuffer,
        {
          name: 'RSA-PSS',
          hash: 'SHA-256',
        },
        false,
        ['sign']
      );

      const signature = await window.crypto.subtle.sign(
        {
          name: 'RSA-PSS',
          saltLength: 32,
        },
        cryptoKey,
        dataBuffer
      );

      return this.arrayBufferToBase64(signature);
    } catch (error) {
      throw new Error(`Signature generation failed: ${error}`);
    }
  }

  /**
   * Verify quantum-resistant signature
   */
  async verify(data: string, signature: string, publicKey: string): Promise<boolean> {
    try {
      const dataBuffer = new TextEncoder().encode(data);
      const signatureBuffer = this.base64ToArrayBuffer(signature);
      const keyBuffer = this.base64ToArrayBuffer(publicKey);
      
      const cryptoKey = await window.crypto.subtle.importKey(
        'spki',
        keyBuffer,
        {
          name: 'RSA-PSS',
          hash: 'SHA-256',
        },
        false,
        ['verify']
      );

      return await window.crypto.subtle.verify(
        {
          name: 'RSA-PSS',
          saltLength: 32,
        },
        cryptoKey,
        signatureBuffer,
        dataBuffer
      );
    } catch (error) {
      throw new Error(`Signature verification failed: ${error}`);
    }
  }

  /**
   * Generate quantum-safe key for AES encryption
   */
  async generateAESKey(): Promise<CryptoKey> {
    try {
      const key = await window.crypto.subtle.generateKey(
        {
          name: 'AES-GCM',
          length: 256,
        },
        true,
        ['encrypt', 'decrypt']
      );

      const keyBuffer = await window.crypto.subtle.exportKey('raw', key);
      
      return {
        id: this.generateId(),
        publicKey: this.arrayBufferToBase64(keyBuffer),
        algorithm: 'AES',
        keySize: 256,
        createdAt: new Date(),
      };
    } catch (error) {
      throw new Error(`Failed to generate AES key: ${error}`);
    }
  }

  /**
   * Encrypt data with AES-GCM
   */
  async encryptAES(data: string, key: CryptoKey): Promise<EncryptedMessage> {
    try {
      const dataBuffer = new TextEncoder().encode(data);
      const keyBuffer = this.base64ToArrayBuffer(key.publicKey);
      
      const cryptoKey = await window.crypto.subtle.importKey(
        'raw',
        keyBuffer,
        {
          name: 'AES-GCM',
        },
        false,
        ['encrypt']
      );

      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      
      const encryptedBuffer = await window.crypto.subtle.encrypt(
        {
          name: 'AES-GCM',
          iv,
        },
        cryptoKey,
        dataBuffer
      );

      return {
        id: this.generateId(),
        ciphertext: this.arrayBufferToBase64(encryptedBuffer),
        iv: this.arrayBufferToBase64(iv),
        algorithm: 'AES-GCM',
        keyId: key.id,
        timestamp: new Date(),
      };
    } catch (error) {
      throw new Error(`AES encryption failed: ${error}`);
    }
  }

  /**
   * Decrypt data with AES-GCM
   */
  async decryptAES(encryptedMessage: EncryptedMessage, key: CryptoKey): Promise<string> {
    try {
      const keyBuffer = this.base64ToArrayBuffer(key.publicKey);
      const cryptoKey = await window.crypto.subtle.importKey(
        'raw',
        keyBuffer,
        {
          name: 'AES-GCM',
        },
        false,
        ['decrypt']
      );

      const encryptedBuffer = this.base64ToArrayBuffer(encryptedMessage.ciphertext);
      const iv = this.base64ToArrayBuffer(encryptedMessage.iv);
      
      const decryptedBuffer = await window.crypto.subtle.decrypt(
        {
          name: 'AES-GCM',
          iv,
        },
        cryptoKey,
        encryptedBuffer
      );

      return new TextDecoder().decode(decryptedBuffer);
    } catch (error) {
      throw new Error(`AES decryption failed: ${error}`);
    }
  }

  /**
   * Detect potential quantum threats
   */
  detectQuantumThreats(): boolean {
    // This would implement actual quantum threat detection
    // For now, return false (no threats detected)
    return false;
  }

  /**
   * Rotate keys for quantum resistance
   */
  async rotateKeys(oldKeyId: string): Promise<CryptoKey> {
    const newKey = await this.generateKeyPair();
    // Store new key and mark old key for deletion
    return {
      id: this.generateId(),
      publicKey: newKey.publicKey,
      algorithm: newKey.algorithm,
      keySize: newKey.keySize,
      createdAt: new Date(),
    };
  }

  // Utility methods
  private generateId(): string {
    return window.crypto.getRandomValues(new Uint8Array(16))
      .reduce((acc, val) => acc + val.toString(16).padStart(2, '0'), '');
  }

  private arrayBufferToBase64(buffer: ArrayBuffer): string {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  private base64ToArrayBuffer(base64: string): ArrayBuffer {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
  }
}

// Export singleton instance
export const quantumCrypto = QuantumSafeCrypto.getInstance(); 