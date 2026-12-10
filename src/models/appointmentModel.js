import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
    doctor_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "doctors"
    }
},{timestamps: true});

const Appointment = mongoose.model("appointments", appointmentSchema, "appointments");

export default Appointment