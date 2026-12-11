import Appointment from "../models/appointmentModel.js";
import Doctor from "../models/DoctorModel.js";

export const bookAppointment = async (req,res)=>{
    try {
        const {doctor_id} = req.body;
        const updatedDoctor = await Doctor.findOneAndUpdate(
            { _id: doctor_id, status: "available" },
            { $set: { status: "Booked" } },
            { new: true }
        );
        if(!updatedDoctor){
            return res.status(400).json({
            status: false,
            message: "Doctor not found or Already booked",
            data: []
        });
        }
        const appointment_data = await Appointment.create({doctor_id});
        res.status(200).json({
            status: true,
            message: "Appointment Booked",
            data: appointment_data
        });
        
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
    
}

export const cancelAppointment = async (req,res)=>{
    try {
        const {id}= req.body;
        const data = await Appointment.findById(id);
        if(!data){
            return res.status(400).json({
                status: false,
                message: "Appointment not found",
                data: []
            });
        }
        const update_data = await Doctor.findByIdAndUpdate(
            data.doctor_id, {$set: {status: "available"}},{new: true}
        );
        if(!update_data){
            return res.status(400).json({
                status: false,
                message: "Invalid Appointment",
                data: []
            });
        }
        const state = await Appointment.findByIdAndDelete(id);
        res.status(200).json({
            status: true,
            message: "Appointment Cancelled Successfully",
            data: []
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
}
