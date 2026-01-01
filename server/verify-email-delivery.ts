
import 'dotenv/config';
import { sendEmail } from './services/emailService';

async function verifyDelivery() {
    console.log("Sending verification emails...");

    // Email 1: The 'correct' spelling
    const email1 = "umerliaqat2259@gmail.com";
    console.log(`Sending to ${email1}...`);
    try {
        await sendEmail(email1, "Verification Test 1", "<h1>Test 1</h1><p>Sent to umerliaqat2259@gmail.com</p>");
        console.log(`✅ Sent to ${email1}`);
    } catch (e) { console.error(`❌ Failed to ${email1}`, e); }

    // Email 2: The 'missing t' spelling found in DB
    const email2 = "umerliaqa2259@gmail.com";
    console.log(`Sending to ${email2}...`);
    try {
        await sendEmail(email2, "Verification Test 2", "<h1>Test 2</h1><p>Sent to umerliaqa2259@gmail.com</p>");
        console.log(`✅ Sent to ${email2}`);
    } catch (e) { console.error(`❌ Failed to ${email2}`, e); }
}

verifyDelivery();
