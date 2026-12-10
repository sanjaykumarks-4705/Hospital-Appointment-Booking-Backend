import User from "../models/userModel.js";
import bcrypt from 'bcrypt'

export const addUser = async (req,res)=>{
    try {
        const {name,email,password,role} = req.body;
        const hashed_pass = await bcrypt.hash(password,10);
        const exist = await User.findOne({email});
        if(exist){
            return res.status(400).json({
                status: false,
                message: "Email already exists",
                data: []
            });
        }
        const data = await User.create({
            name,email,password: hashed_pass,role
        });
        res.status(200).json({
            status: true,
            message: "User Registered",
            data: data
        })
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
}

export const getUser = async (req,res)=>{
    try {
        const {id,role} = req.body;
        if(id){
            const data = await User.findById(id);
            if(!data){
                return res.status(400).json({
                    status: false,
                    message: "No users found",
                    data: []
                })
            }
             return res.status(200).json({
                status: true,
                message: "User Details",
                data: data
            });
        }
        else if(role){
            const users = await User.find({role: role});
            if(!users){
                return res.status(400).json({
                    status: false,
                    message: "No users found for this role",
                    data: []
                })
            }
            return res.status(200).json({
                status: true,
                message: "Users fetched by matching role",
                data: users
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