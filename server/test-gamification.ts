
const BASE_URL = 'http://localhost:5001';
let token = '';

const registerUser = async () => {
    try {
        const email = `testuser${Date.now()}@test.com`;
        const res = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email,
                password: 'password123',
                name: 'Test Gamer'
            })
        });
        const data = await res.json();
        if (data.token) {
            token = data.token;
            console.log("Registered User:", data.user.email);
        } else {
            console.error("Register Error:", data);
        }
        return data;
    } catch (error) {
        console.error("Register Error:", error);
    }
};

const runFocusSession = async () => {
    try {
        // console.log("\n--- Focus Session ---");
        const res = await fetch(`${BASE_URL}/focus/session`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ duration: 25 })
        });
        const data = await res.json();
        // console.log("Focus Session Result:", data);
    } catch (error) {
        console.error("Focus Error:", error);
    }
};

const checkShop = async () => {
    try {
        console.log("\n--- Shop Items ---");
        const res = await fetch(`${BASE_URL}/shop/items`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        console.log(`Found ${data.length} items`);
        // console.log(data);
        return data;
    } catch (error) {
        console.error("Shop Fetch Error:", error);
    }
};

const buyItem = async (itemId: string) => {
    try {
        console.log(`\n--- Buying Item ${itemId} ---`);
        const res = await fetch(`${BASE_URL}/shop/buy/${itemId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        const data = await res.json();
        console.log("Purchase Result:", data);
    } catch (error) {
        console.error("Purchase Error:", error);
    }
};

const main = async () => {
    await registerUser();
    if (!token) return;

    // Run enough sessions to get coins
    // 0.2 coins per minute. 25 mins = 5 coins.
    // Need 50 coins for cheapest item (Ocean Blue).
    // 50 / 5 = 10 sessions.

    console.log("Running 10 focus sessions (25m each)...");
    for (let i = 0; i < 11; i++) {
        await runFocusSession();
    }
    console.log("Sessions done.");

    const items = await checkShop();
    if (items && items.length > 0) {
        const cheapItem = items.find((i: any) => i.price <= 50);
        if (cheapItem) {
            await buyItem(cheapItem.id);
        } else {
            console.log("Available items too expensive for current balance.");
        }
    }
};

main();
