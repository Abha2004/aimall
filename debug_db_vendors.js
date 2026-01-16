import mongoose from 'mongoose';
// Hardcoded fallback since we can't read .env easily in this env logic overlap
// Try to grab from process if possible, otherwise rely on common local if undefined (but user likely uses Atlas)

// HACK: I will attempt to read the .env file content using fs manually to find the URI, 
// because importing it might fail if dependencies aren't set up for this standalone script.
// OR I will just copy the connection logic.

import fs from 'fs';
import path from 'path';

const envPath = path.resolve('AI-MALL-Backend', '.env');
let mongoUri = '';

try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/MONGODB_ATLAS_URI=(.*)/);
    if (match) {
        mongoUri = match[1].trim();
        // Remove quotes if present
        mongoUri = mongoUri.replace(/^["'](.*)["']$/, '$1');
    }
} catch (e) {
    console.error("Could not read .env:", e);
}

if (!mongoUri) {
    console.error("No MONGO_URI found in .env");
    process.exit(1);
}

// Minimal User Schema
const userSchema = new mongoose.Schema({
    isVendor: Boolean,
    vendorStatus: String,
    name: String,
    email: String
});
const User = mongoose.model('User', userSchema);

console.log("Connecting to:", mongoUri.substring(0, 20) + "...");

mongoose.connect(mongoUri)
    .then(async () => {
        console.log("Connected to DB");

        console.log("Fetching ALL vendors...");
        const vendors = await User.find({ isVendor: true });
        console.log(`Found ${vendors.length} vendors.`);

        vendors.forEach(v => {
            console.log(`- ${v.name} (${v.email}): Status='${v.vendorStatus}'`);
        });

        console.log("Fetching APPROVED vendors specifically...");
        const approved = await User.find({ isVendor: true, vendorStatus: 'approved' });
        console.log(`Found ${approved.length} APPROVED vendors.`);

        process.exit(0);
    })
    .catch(err => {
        console.error("DB Error:", err);
        process.exit(1);
    });
