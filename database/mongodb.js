import mongoose from "mongoose";
import { DATABASE_URL, NODE_ENV} from "../config/env.js";

if(!DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in environment variables");
}

const connectToDb = async () => {
    try {
        await mongoose.connect(DATABASE_URL)
        console.log("DB connections successful")
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

export default connectToDb