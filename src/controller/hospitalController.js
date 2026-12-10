import Hospital from "../models/hospitalModel.js";

export const addHospital = async (req,res)=>{
    try {
        const {hospital_id,name,location} = req.body;
        const exist = await Hospital.findOne({hospital_id});
        if(exist){
            return res.status(400).json({
                status: false,
                message: "Hospital-ID already exists",
                data: []
            });
        }
        const data = await Hospital.create({hospital_id,name,location});
        res.status(200).json({
            status: true,
            message: "Hospital Created",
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

export const getHospitals = async (req,res) =>{
    try {
        const data = await Hospital.find();
        if(!data){
           res.status(400).json({
            status: false,
            message: "No Hospitals found",
            data: []
        }); 
        }
        res.status(200).json({
            status: true,
            message: "Hospitals Details Retrieved",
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