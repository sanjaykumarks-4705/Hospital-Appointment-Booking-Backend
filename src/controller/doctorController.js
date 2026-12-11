import mongoose from "mongoose";
import Doctor from "../models/DoctorModel.js";
import Hospital from "../models/hospitalModel.js";
import User from "../models/userModel.js";

export const adddoctor = async (req,res)=>{
    try {
        const {hospital_id,doctor_user_id,specialist,status} = req.body;
        const exist1 = await User.findById(doctor_user_id);
        const exist2 = await Hospital.findById(hospital_id);
        if(!exist1 || !exist2){
            return res.status(400).json({
                status: false,
                message: "User or Hospital not exists",
                data: []
            });
        }
        else if(exist1.role === "doctor"){
            const data = await Doctor.create({hospital_id,doctor_user_id,specialist,status});
            return res.status(200).json({
                status: true,
                message: "Doctor Details Created",
                data: data
            });
        }
        else{
            return res.status(400).json({
                status: false,
                message: "Invalid Role to create",
                data: []
            });
        }
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
}

export const editdoctor = async (req,res)=>{
    try {
        const {id,hospital_id,doctor_user_id,specialist,status} = req.body;
        const exist1 = await User.findById(doctor_user_id);
        const exist2 = await Hospital.findById(hospital_id);
        if(!exist1 || !exist2){
            return res.status(400).json({
                status: false,
                message: "User or Hospital not exists",
                data: []
            });
        }
        else if(exist1.role === "doctor"){
            const data = await Doctor.findByIdAndUpdate(id,{hospital_id,doctor_user_id,specialist,status},
                {new: true, runValidators: true, setDefaultsOnInsert: true});
            return res.status(200).json({
                status: true,
                message: "Doctor Details Updated",
                data: data
            });
        }
        else{
            return res.status(400).json({
                status: false,
                message: "Invalid role to Update",
                data: []
            });
        }
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
}

    // retrive by hospital_id
export const getdoctors = async (req,res)=>{
    try {
        const {id} = req.body;
        const data = await Doctor.aggregate([
            {
                $match:{
                    hospital_id: new mongoose.Types.ObjectId(id),
                    status: "available"
                }
            },
            {
                $lookup:{
                    from: "users",
                    localField: "doctor_user_id",
                    foreignField: "_id",
                    as: "UserDetails"
                }
            },{
                $unwind: "$UserDetails"    
            },
            {
                $project:{
                    Doctor_name: "$UserDetails.name",
                    hospital_id: 1,
                    specialist: 1,
                    status: 1
                }
            }
        ])
        if(data.length === 0){
            return res.status(400).json({
                status: false,
                message: "No Doctors Found",
                data: []
            });
        }
        res.status(200).json({
            status: true,
            message: "Doctors Details",
            data: data
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
}

    // get single doctor
export const getdoctor = async (req,res)=>{
    try {
        const {id} = req.body;
        const data = await Doctor.aggregate([
            {
                $match:{
                    _id: new mongoose.Types.ObjectId(id)
                }
            },
            {
                $lookup:{
                    from: "users",
                    localField: "doctor_user_id",
                    foreignField: "_id",
                    as: "UserDetails"
                }
            },{
                $unwind: "$UserDetails"    
            },
            {
                $project:{
                    Doctor_name: "$UserDetails.name",
                    hospital_id: 1,
                    doctor_user_id: 1,
                    specialist: 1,
                    status: 1
                }
            }
        ]);
        if(data.length === 0){
            return res.status(400).json({
                status: false,
                message: "No Doctor Found",
                data: []
            });
        }
        res.status(200).json({
            status: true,
            message: "Doctor Details",
            data: data
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
}
