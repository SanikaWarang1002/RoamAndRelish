import User from "../models/user.model";
import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import { randomBytes } from "crypto";

// Register

export const createUser = async(req, res) =>{
    try{
        const{ username, password, email, phone, role } = req.body;

        console.log("BODY:", req.body);

        if(!username || !password || !email || !phone || !role ){
            return res.status(400).json({message: "All fields are required"});
        }

        if(phone.length !== 10){
            return res.status(400).json({message: "Invalid phone number"});
        }

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: "Email already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({ username, password: hashedPassword, email, phone, role});

        const userResponse = {
            _id: user._id,
            username: user.username,
            email: user.email,
            phone: user.phone,
            role: user.role,
            createdAt: user.createdAt,
        }

        return res.status(201).json({message: "User registered successfully", user})
    }catch(err){
        return res.status(500).json({message: err.message})
    }
};

// Login

// export const loginUser = async(req, res) =>{
//     try{
//         const { username, password } = req.body;

//         const user = await User.findOne({ username });

//         if(!user){
//             return res.status(400).json({message: "Invalid credentials"});
//         }

//         const isMatch = await bcrypt.compare(password, user.password);

//         console.log("Entered password:", password);
//         console.log("Password match: ", isMatch);
//         if(!isMatch){
//             return res.status(400).json({message: "Invalid credentials"});
//         }

//         const token = jwt.sign(
//             {id: user._id, role: user.role},
//             process.env.TOKEN_SECRET_KEY,
//             {expiresIn: "1d"}
//         );

//         res.json({
//             token, role: user.role
//         });

//         return res.status(200).json({
//             message: "Login Successful",
//             token,
//         });
//     }catch(err){
//         return res.status(500).json({message: err.message});
//     }
// }


//Get users

export const getAllUsers = async(req, res) =>{
    try{
        const user = await User.find().select("-password");
        if(!user) return res.status(404).json({message: "User not found"});

        return res.status(200).json(user);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

//Update user

export const updateUser = async(req, res) =>{
    try{
        const {username} = req.body;

        const user = await User.findByIdAndUpdate(req.params.id, {username}, {new:true}).select("-password");

        if(!user) return res.status(404).json({message: "User not found"});

        return res.status(200).json(user);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

//Delete user

export const deleteUser = async(req, res) =>{
    try{
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user) return res.status(404).json({message: "User not found"});

        return res.status(200).json({message: "User deleted successfully"});
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};




