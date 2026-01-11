const admin = require('firebase-admin');

// TODO: Perform these steps to get your Service Account Key:
// 1. Go to Firebase Console > Project Settings > Service Accounts.
// 2. Click "Generate new private key".
// 3. Save the JSON file as 'serviceAccountKey.json' in this 'server' directory.

let db;
let auth;

try {
    const serviceAccount = require('./serviceAccountKey.json');

    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });

    db = admin.firestore();
    auth = admin.auth();
    console.log("Firebase Admin Initialized");
} catch (error) {
    console.warn("WARNING: 'serviceAccountKey.json' not found or invalid.");
    console.warn("Server will start but Firebase calls will fail until configured.");
    // Mock DB for development so server doesn't crash
    const mockCollection = {
        add: async () => ({ id: 'mock-id' }),
        get: async () => ({ docs: [] }),
        doc: () => ({
            update: async () => { },
            get: async () => ({ exists: false, data: () => ({}) })
        }),
        where: function () { return this; },
        orderBy: function () { return this; },
        limit: function () { return this; }
    };
    db = {
        collection: () => mockCollection
    };
    auth = {
        verifyIdToken: async () => ({ uid: 'mock-uid' }),
        getUser: async () => ({ uid: 'mock-uid', email: 'mock@example.com' })
    };
}

module.exports = { db, auth };
