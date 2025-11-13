import mongoose from "mongoose"

export const connectDB = () => {
    const uri = process.env.MONGO_URI || process.env.MONGO_UR;
    if (!uri) {
        console.warn('MONGO_URI not set — skipping DB connection');
        return;
    }
    // Return the mongoose connect promise so callers can await if needed
    return mongoose.connect(uri, {
        // use the new unified topology and URL parser by default in modern mongoose
    });
};