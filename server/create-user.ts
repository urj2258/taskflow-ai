import { db } from './firebase';
import bcrypt from 'bcryptjs';

async function createTestUser() {
    try {
        const email = 'umer@test.com';
        // Check if user already exists
        const snapshot = await db.collection('users').where('email', '==', email).get();

        if (!snapshot.empty) {
            console.log('✅ User already exists:', email);
            console.log('User ID:', snapshot.docs[0].id);
            return;
        }

        // Create new user
        const hashedPassword = await bcrypt.hash('password123', 10);
        const newUser = {
            email,
            password: hashedPassword,
            name: 'UMER',
            points: 0,
            streak: 0,
            activeTheme: 'theme_default',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            writingStreak: 0,
            lastWritten: null,
            unlockedItemIds: []
        };

        const res = await db.collection('users').add(newUser);

        console.log('✅ Test user created successfully!');
        console.log('Email:', email);
        console.log('Password: password123');
        console.log('User ID:', res.id);
    } catch (error) {
        console.error('❌ Error:', error);
    }
}

createTestUser();
