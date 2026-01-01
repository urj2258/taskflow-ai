import 'dotenv/config';
import { db } from './firebase';

async function resetReminders() {
    console.log("Resetting sentReminders for pending tasks...");

    try {
        const snapshot = await db.collection('tasks')
            .where('completed', '==', false)
            .get();

        const batch = db.batch();
        let count = 0;

        snapshot.forEach(doc => {
            const data = doc.data();
            if (data.sentReminders && data.sentReminders.length > 0) {
                batch.update(doc.ref, { sentReminders: [] });
                count++;
            }
        });

        if (count > 0) {
            await batch.commit();
        }

        console.log(`Reset ${count} tasks. Next cron job run should trigger emails immediately.`);
    } catch (error) {
        console.error("Error resetting reminders:", error);
    }
}

resetReminders();
