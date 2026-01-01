import { db } from './firebase';

async function checkUser() {
    try {
        // Replace with a valid ID from your Firestore or create one first
        // For testing, let's search by email or use a hardcoded ID if known.
        // I will search by email 'umer@test.com' for consistency with create-user

        const snapshot = await db.collection('users').where('email', '==', 'umer@test.com').get();

        if (snapshot.empty) {
            console.log("❌ User umer@test.com does NOT exist in database!");
            return;
        }

        const userDoc = snapshot.docs[0];
        console.log("User found:", userDoc.data());

        // Try creating a task without subtasks
        const newTask = {
            title: "Simple Test",
            description: "No subtasks",
            date: "2025-12-18",
            time: "12:00",
            priority: "Medium",
            category: "Personal",
            feeling: "Neutral",
            completed: false,
            reminders: [],
            sentReminders: [],
            pointReward: 50,
            createdAt: Date.now(),
            userId: userDoc.id,
            subtasks: []
        };

        const taskRef = await db.collection('tasks').add(newTask);
        console.log("✅ Simple task created:", { id: taskRef.id, ...newTask });

    } catch (error: any) {
        console.error("❌ Error:", error.message);
    }
}

checkUser();
