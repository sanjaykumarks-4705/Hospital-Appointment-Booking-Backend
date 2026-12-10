import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    hospital_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "hospitals"
    },
    doctor_user_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    specialist: {
        type: String,
    },
    status:{
        type: String,
        default: "available"
    }
},{timestamps: true});

const Doctor = mongoose.model("doctors", doctorSchema, "doctors");

export default Doctor