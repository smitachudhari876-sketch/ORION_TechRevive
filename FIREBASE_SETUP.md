# Firebase Setup Instructions

To fully enable the database and hosting features, follow these steps:

## 1. Create a Firebase Project
1. Go to [console.firebase.google.com](https://console.firebase.google.com/).
2. Click **Add project** and follow the prompts.
3. Enable **Firestore Database** (start in Test Mode).
4. Enable **Authentication** (Email/Password provider).

## 2. Get Client Configuration
1. In your project settings, click the **</>** icon to add a Web App.
2. Copy the `firebaseConfig` object.
3. Update `client/.env` with these values:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

## 3. Get Server Service Account
1. Go to **Project Settings** > **Service accounts**.
2. Click **Generate new private key**.
3. Save the file as `serviceAccountKey.json` in the `server/` directory.

## 4. Deploy
Once configured, you can deploy your security rules and frontend:
```bash
npm install -g firebase-tools
firebase login
firebase init
# Select Hosting and Firestore
npm run build --prefix client
firebase deploy
```
