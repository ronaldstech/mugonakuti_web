# Firebase Setup Instructions

## Step 1: Install Firebase Tools

```bash
npm install -g firebase-tools
```

## Step 2: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `mugonakuti`
4. Follow the setup wizard

## Step 3: Enable Authentication

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Enable **Email/Password** provider
3. Enable **Google** provider
   - Add your app's domain (for local: `localhost`)
   - Add authorized domains for production

## Step 4: Enable Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click "Create database"
3. Start in **test mode** (for development)
4. Choose a location closest to your users

## Step 5: Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the web icon `</>`
4. Register your app with nickname: `mugonakuti-web`
5. Copy the Firebase configuration object

## Step 6: Add Configuration to Your App

Create a `.env` file in the project root:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

Or directly update `src/config/firebase.config.js` with your values.

## Step 7: Update Firestore Security Rules

In Firebase Console → Firestore Database → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      // Users can read and write their own data
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Other collections can be added here
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Step 8: Test Authentication

1. Run the app: `npm run dev`
2. Navigate to `/register`
3. Try signing up with Google
4. Complete your profile
5. Verify user data is saved in Firestore

## Troubleshooting

### Error: "auth/unauthorized-domain"
- Add your domain to authorized domains in Firebase Console → Authentication → Settings → Authorized domains

### Error: "Firebase: Error (auth/popup-blocked)"
- Allow popups for localhost in your browser
- Or use redirect method instead of popup

### Error: "Missing or insufficient permissions"
- Update Firestore security rules as shown in Step 7

## Production Deployment

Before deploying to production:

1. Update Firestore rules to be more restrictive
2. Add production domain to authorized domains
3. Use environment variables for Firebase config
4. Enable Firebase App Check for additional security
