const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/userModel');

dotenv.config();

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/hms';
        console.log(`Connecting to: ${uri}`);
        const conn = await mongoose.connect(uri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        console.log(`Database Name: ${conn.connection.name}`);
        
        // Create a test user
        const testUser = {
            name: 'Test Verify User',
            email: `testverify_${Date.now()}@example.com`,
            password: 'password123',
            role: 'patient'
        };

        const user = await User.create(testUser);
        console.log('User created successfully:', user);

        // Verify it exists
        const foundUser = await User.findOne({ email: testUser.email });
        if (foundUser) {
            console.log('User found in DB:', foundUser);
        } else {
            console.log('User NOT found in DB after creation!');
            console.log('This suggests a transaction issue or silent failure.');
        }

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

connectDB();
