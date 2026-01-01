import admin from 'firebase-admin';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Initialize Firebase
// We expect GOOGLE_APPLICATION_CREDENTIALS to be set in .env or default credentials to be available
// If the user provides a service account key file later, they can point to it.
// For now, we'll try to initialize with applicationDefault() or no args.

try {
    const serviceAccountKey = {
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    };



    if (serviceAccountKey.projectId && serviceAccountKey.clientEmail && serviceAccountKey.privateKey) {
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccountKey)
        });
        console.log("Firebase initialized with Service Account");
    } else {
        console.warn("Missing FIREBASE_... env vars, falling back to applicationDefault");
        admin.initializeApp({
            credential: admin.credential.applicationDefault()
        });
        console.log("Firebase initialized with Application Default");
    }

} catch (error) {
    if (!admin.apps.length) {
        console.error("Firebase initialization failed completely:", error);
    }
}

export const db = admin.firestore();
