import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    email:{
        type: String,
        unique: true
    },
    password: {
        type: String,
    },
    role:{
        type: String
    }
},{timestamps: true});

const User = mongoose.model("users", userSchema, "users");

export default User