# Dating App for Ugandans

A modern, culturally-aware dating platform specifically designed for Ugandans, featuring location-based matching, real-time messaging, and mobile money payments.

## 🌟 Features

### Core Features
- **User Authentication**: Secure registration and login with JWT tokens
- **Profile Management**: Comprehensive profiles with photos, bio, and preferences
- **Smart Matching**: Location-based discovery with swipe mechanics
- **Real-time Chat**: Instant messaging with read receipts
- **Premium Subscriptions**: Mobile money payments for enhanced features

### Uganda-Specific Features
- **Cultural Matching**: Tribe, language, and religious preference filters
- **Mobile Money Integration**: MTN Mobile Money and Airtel Money support
- **Local Focus**: City/district-based matching within Uganda
- **Regional Events**: Dating events and venue recommendations

### Advanced Features
- **Super Likes**: Highlight profiles to potential matches
- **Push Notifications**: Real-time alerts for matches and messages
- **Safety Features**: User blocking and reporting system
- **Verification**: Profile verification for enhanced trust

## 🛠 Tech Stack

### Backend
- **Framework**: NestJS (Node.js)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with Passport.js
- **Real-time**: Socket.io
- **Validation**: Class-validator

### Web Frontend
- **Framework**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **API Client**: Axios

### Mobile Frontend
- **Framework**: React Native with Expo
- **Navigation**: React Navigation
- **State Management**: React Context

### Infrastructure
- **Cloud Storage**: AWS S3 / Cloudinary
- **Maps**: Mapbox
- **Payments**: Mobile Money APIs

## 📁 Project Structure

```
dating-app/
├── backend/              # NestJS API server
│   ├── src/
│   │   ├── auth/         # Authentication module
│   │   ├── users/        # User management
│   │   ├── matches/      # Matching logic
│   │   ├── messages/     # Chat system
│   │   ├── payments/     # Mobile money integration
│   │   └── prisma/       # Database schema & service
│   └── prisma/
│       └── schema.prisma # Database schema
├── web/                  # Next.js web application
│   ├── src/
│   │   ├── app/          # Next.js app router
│   │   ├── lib/          # Utilities and API client
│   │   └── store/        # State management
├── mobile/               # React Native app
│   ├── src/
│   │   ├── screens/      # App screens
│   │   ├── context/      # React context
│   │   └── utils/        # Helper functions
└── docs/                 # Documentation
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn
- Git

### Backend Setup

1. **Clone and navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and JWT secrets
   ```

4. **Set up database**
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

5. **Start development server**
   ```bash
   npm run start:dev
   ```

### Web Frontend Setup

1. **Navigate to web directory**
   ```bash
   cd web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Add your API base URL
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

### Mobile App Setup

1. **Navigate to mobile directory**
   ```bash
   cd mobile
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Expo CLI globally**
   ```bash
   npm install -g @expo/cli
   ```

4. **Start Expo development server**
   ```bash
   npx expo start
   ```

## 📱 Usage

### Web Application
1. Open [http://localhost:3000](http://localhost:3000)
2. Register a new account or login
3. Complete your profile setup
4. Start swiping and matching!

### Mobile Application
1. Install Expo Go on your device
2. Scan the QR code from the Expo development server
3. Register/login and start dating!

### API Documentation

The backend provides a comprehensive REST API with the following main endpoints:

#### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

#### Users
- `GET /users/profile` - Get user profile
- `PUT /users/profile` - Update user profile
- `GET /users/discover` - Get potential matches

#### Matching
- `POST /users/like` - Like a user
- `GET /matches` - Get user matches

#### Messaging
- `GET /messages/:matchId` - Get messages for a match
- `POST /messages` - Send a message

#### Payments
- `POST /payments/subscribe` - Subscribe to premium

## 🔧 Development

### Running Tests
```bash
# Backend tests
cd backend && npm test

# Web tests (if implemented)
cd web && npm test
```

### Database Management
```bash
# Generate Prisma client
npx prisma generate

# Create migration
npx prisma migrate dev

# View database
npx prisma studio
```

### Code Quality
```bash
# Lint code
npm run lint

# Format code
npm run format
```

## 🚀 Deployment

### Backend Deployment
1. Build the application
   ```bash
   npm run build
   ```

2. Set production environment variables
3. Deploy to your preferred hosting (Heroku, Railway, AWS, etc.)

### Web Deployment
1. Build the application
   ```bash
   npm run build
   ```

2. Deploy to Vercel, Netlify, or any static hosting

### Mobile Deployment
1. Build for production
   ```bash
   npx expo build
   ```

2. Submit to App Store and Google Play

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with ❤️ for the Ugandan dating community
- Special thanks to the NestJS, Next.js, and React Native communities
- Mobile money integrations powered by MTN and Airtel APIs

## 📞 Support

For support, email support@datingapp-ug.com or join our Discord community.

---

**Happy Dating! 💕**
