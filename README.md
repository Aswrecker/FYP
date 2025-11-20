# FYP Project

A full-stack application built with React.js, Node.js/Express, and Firebase.

## Tech Stack

- **Frontend**: React.js (Vite)
- **Backend**: Node.js with Express
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth (Email/Google login)

## Project Structure

```
FYP/
├── frontend/          # React.js frontend application
│   ├── src/
│   │   ├── config/    # Firebase configuration
│   │   ├── contexts/   # React contexts (AuthContext)
│   │   ├── pages/     # Page components
│   │   └── ...
│   └── package.json
├── backend/           # Node.js/Express backend
│   ├── server.js      # Main server file
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase project with Firestore and Authentication enabled

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Enable **Authentication**:
   - Go to Authentication > Sign-in method
   - Enable Email/Password
   - Enable Google sign-in provider
4. Enable **Firestore Database**:
   - Go to Firestore Database
   - Create database in production mode (or test mode for development)
   - Choose a location for your database

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables template:
   ```bash
   copy .env.example .env
   ```

4. Fill in your Firebase configuration in `.env`:
   - Go to Firebase Console > Project Settings > General
   - Scroll down to "Your apps" section
   - If you don't have a web app, click "Add app" and select Web (</>) icon
   - Copy the config values and paste them into your `.env` file

### 3. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables template:
   ```bash
   copy .env.example .env
   ```

4. Get Firebase Service Account Key:
   - Go to Firebase Console > Project Settings > Service Accounts
   - Click "Generate new private key"
   - Download the JSON file
   - Copy the entire JSON content and paste it as a single-line string in `backend/.env` as `FIREBASE_SERVICE_ACCOUNT_KEY`

### 4. Running the Application

#### Start the Backend Server

From the `backend` directory:
```bash
npm run dev
```
The server will run on `http://localhost:5000`

#### Start the Frontend Development Server

From the `frontend` directory:
```bash
npm run dev
```
The frontend will run on `http://localhost:3000`

## API Endpoints

- `GET /api/health` - Health check endpoint
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post

## Authentication

The app supports two authentication methods:
- Email/Password authentication
- Google Sign-In

Users can sign up or sign in using either method.

## Development

- Frontend uses Vite for fast development
- Backend uses Express with CORS enabled
- Firebase Firestore is used for real-time data storage
- Firebase Auth handles all authentication

## Next Steps

- Implement chat functionality using Firestore real-time listeners
- Add more API endpoints as needed
- Customize the UI components
- Add error handling and loading states
- Implement proper routing and protected routes

