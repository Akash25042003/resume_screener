import mongoose from"mongoose"

const connectDB= async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI,{
            useNewUrlParser: true,
            useUnifiedTopology: true,
        })
        console.log("mongodb is connected successfully")
    } catch (error) {
        console.log("mongodb connection error")
    }
}
export default connectDB;