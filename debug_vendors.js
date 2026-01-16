import mongoose from 'mongoose';
import User from './AI-MALL-Backend/models/User.js';
import dotenv from 'dotenv';

dotenv.config({ path: './AI-MALL-Backend/.env' });

const checkVendors = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB');

        const vendors = await User.find({ isVendor: true });
        console.log('Total Vendors found:', vendors.length);
        vendors.forEach(v => {
            console.log(`- ${v.name} (${v.email}): Status='${v.vendorStatus}'`);
        });

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkVendors();
