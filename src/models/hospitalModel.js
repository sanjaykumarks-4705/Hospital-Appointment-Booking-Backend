import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
    hospital_id:{
        type: String,
        unique: true
    },
    name: {
        type: String
    },
    location:{
        type: String
    }
},{timestamps: true});

const Hospital = mongoose.model("hospitals", hospitalSchema, "hospitals");
export default Hospital