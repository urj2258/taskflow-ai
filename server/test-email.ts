
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });
import { sendEmail } from './services/emailService';

async function test() {
    console.log("Testing email sending...");
    console.log("User:", process.env.MAIL_AUTH_USER);
    console.log("Host:", process.env.MAIL_HOST);

    try {
        await sendEmail(
            process.env.MAIL_AUTH_USER || "", // Send to self
            "Test Email from Task Manager",
            "<h1>It Works!</h1><p>This is a test email to verify your configuration.</p>"
        );
        console.log("Test script finished successfully.");
    } catch (e) {
        console.error("Test script failed:", e);
    }
}

test();
