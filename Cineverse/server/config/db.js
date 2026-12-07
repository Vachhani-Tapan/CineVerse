import mongoose from 'mongoose'

const connectDB = async () => {
    try{
        await mongoose.connect(`${process.env.MONGODB_URL}/cineverse`)
        console.log("Connected to MongoDB");
    }   
    catch(Err){
        console.log("Error Occured",Err);
    }
}
export default connectDB;