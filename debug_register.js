// Native fetch in Node 18+
// Just standard JS
async function testRegister() {
    const email = `abha${Math.floor(Math.random() * 1000)}@gmail.com`;
    console.log("Testing with email:", email);

    // Try localhost and 127.0.0.1
    const urls = [
        'http://localhost:5000/api/vendor/register',
        'http://127.0.0.1:5000/api/vendor/register'
    ];

    for (const url of urls) {
        console.log(`Trying URL: ${url}`);
        const data = {
            vendorName: "Abha",
            email: email,
            companyName: "AIBAZAAR",
            companyType: "Startup",
            password: "password123"
        };
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            console.log(`Status: ${response.status}`);
            const text = await response.text();
            console.log(`Response: ${text}`);
            if (response.ok) break; // Stop if success
        } catch (e) {
            console.error(`Fetch failed for ${url}:`, e.cause || e.message);
        }
    }
}

testRegister();
