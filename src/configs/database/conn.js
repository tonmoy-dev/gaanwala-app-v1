import mongoose from 'mongoose';

const connectdb = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        // console.log('Database connected');
    } catch (err) {
        console.log(err);
        process.exit(1);
    }
}

export default connectdb;
