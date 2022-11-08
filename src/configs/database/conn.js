import mongoose from 'mongoose';

const connectMongo = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log('Database connected');
    } catch (err) {
        console.log(err);
        process.exit(1);
    }
}

/* const connectMongo = async () => {
    try {
        const { connection } = await mongoose.connect(process.env.MONGO_URL);

        if(connection.readyState == 1){
            return Promise.resolve(true)
            
        }
    } catch (error) {
        return Promise.reject(error)
    }
}
 */
export default connectMongo;