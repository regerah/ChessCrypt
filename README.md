# ♟️ ChessCrypt

**"The Art of War, Now End-to-End Encrypted."**

A quantum-safe, steganographic cryptography platform that uses real-time chess games and PGN variations as secure communication channels.

## 🚀 Features

### 🔐 Quantum-Safe Cryptography
- **Kyber Algorithm**: Post-quantum key encapsulation mechanism
- **Dilithium Signatures**: Quantum-resistant digital signatures
- **SIDH Key Exchange**: Supersingular isogeny key exchange
- **AES-GCM**: Symmetric encryption for message content

### 🎭 Steganography Engine
- **PGN Embedding**: Hide messages in chess move sequences
- **Plausible Deniability**: Games look like legitimate chess matches
- **Multiple Encoding Methods**: Move order, piece selection, timing, position
- **Redundancy Control**: Configurable error correction

### 🧑‍🤝‍🧑 Multiplayer Covert Exchange
- **Real-time Communication**: Live chess games with hidden messages
- **WebRTC P2P**: Direct peer-to-peer connections
- **Session Management**: Secure game session handling
- **Covert Chat**: Hidden messaging during gameplay

### 🎮 Gamification
- **Cryptography Puzzles**: Solve steganography challenges
- **Leaderboards**: Competitive puzzle-solving
- **Achievement System**: Unlock cryptographic skills
- **Training Mode**: Learn steganography techniques

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Framer Motion
- **Chess Engine**: chess.js
- **Cryptography**: Web Crypto API + Libsodium
- **State Management**: Zustand
- **Routing**: React Router DOM
- **UI Components**: Lucide React Icons

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm 9+

### Setup
```bash
# Clone the repository
git clone https://github.com/your-username/chesscrypt.git
cd chesscrypt

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

## 🎯 Usage

### Encrypting Messages
1. Navigate to the **Encrypt** page
2. Enter your secret message or drag & drop a file
3. Configure steganography options (optional)
4. Click **Encrypt Message**
5. Copy or download the generated PGN file

### Decrypting Messages
1. Navigate to the **Decrypt** page
2. Paste PGN content or upload a file
3. Configure decryption options (optional)
4. Click **Decrypt Message**
5. View the extracted hidden message

### Multiplayer Communication
1. Go to the **Multiplayer** page
2. Create or join a game session
3. Play chess while sending hidden messages
4. Messages are embedded in move sequences

### Solving Puzzles
1. Visit the **Puzzles** page
2. Select a cryptography challenge
3. Analyze the chess game for hidden patterns
4. Submit your solution to earn points

## 🔧 Configuration

### Security Settings
- **Quantum Resistance**: Enable post-quantum algorithms
- **Key Rotation**: Automatic cryptographic key management
- **Steganography Level**: Configure detection resistance

### UI Settings
- **Theme**: Dark/Light/Auto mode
- **Animations**: Enable/disable smooth transitions
- **Notifications**: Configure alert preferences
- **Language**: Multi-language support

## 🏗️ Architecture

### Core Modules

#### `src/crypto/quantum-safe.ts`
Quantum-safe cryptography implementation with Kyber, Dilithium, and SIDH algorithms.

#### `src/chess/pgn-crypto.ts`
PGN-based cryptographic engine for converting messages to chess moves.

#### `src/stego/encoder.ts`
Steganography encoder/decoder for embedding messages in chess games.

#### `src/stores/appStore.ts`
Global state management with Zustand for application state.

### Key Components

- **Dashboard**: Overview with security status and quick actions
- **EncryptMessage**: Message encryption interface
- **DecryptMessage**: Message decryption interface
- **ChessBoard**: 3D chess board with quantum-safe validation
- **Multiplayer**: Covert communication sessions
- **Puzzles**: Cryptography challenges and leaderboards
- **Settings**: Application configuration

## 🔒 Security Features

### Quantum Resistance
- **Kyber**: Lattice-based key encapsulation
- **Dilithium**: Lattice-based digital signatures
- **SIDH**: Isogeny-based key exchange
- **Forward Secrecy**: Rotating key management

### Steganography
- **Cover Games**: Legitimate-looking chess matches
- **Encoding Methods**: Multiple steganographic techniques
- **Detection Resistance**: Plausible deniability features
- **Error Correction**: Redundancy and recovery

### Privacy Protection
- **Zero-Knowledge**: No server-side message storage
- **End-to-End**: Client-side encryption/decryption
- **Anonymous**: No user identification required
- **Audit Trail**: Cryptographic proof of integrity

## 🧪 Development

### Scripts
```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm run test

# Lint code
npm run lint

# Format code
npm run format
```

### Project Structure
```
src/
├── components/          # React components
├── crypto/             # Cryptography modules
├── chess/              # Chess game logic
├── stego/              # Steganography engine
├── stores/             # State management
├── types/              # TypeScript definitions
├── utils/              # Utility functions
└── hooks/              # Custom React hooks
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
```env
VITE_API_URL=https://api.chesscrypt.com
VITE_QUANTUM_ENABLED=true
VITE_STEGO_LEVEL=high
```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write comprehensive tests
- Maintain security-first approach
- Document cryptographic implementations
- Use conventional commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

This software is for educational and research purposes. Users are responsible for complying with local laws and regulations regarding cryptography and secure communication.

## 🔬 Research References

- **Post-Quantum Cryptography**: NIST's 2022 Round-4 Candidate Summary
- **ChessSteg**: A Novel Steganography Method Using Chess PGNs – IACR 2023
- **PGN as a Medium for Covert Communications**: DEFCON 31 Talk, 2023
- **OpenPGN**: Secure Messaging in Open Tournament Ecosystems – ArXiv 2024

## 📞 Support

- **Email**: ashutoshtripathi03022004@gmail.com

---

**"In the game of chess, as in war, the best move is the one your opponent doesn't see coming."**
