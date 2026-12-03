import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import User from "../models/user.model.js";


export const loginUser = async (data) => {
    const {emailId, password} = data;

    const user = await User.findOne({"emailId": emailId});

    if(user){
        const isMatch = await bcrypt.compare(password, user.password);
        if(isMatch){
            return user;
        }
    }

    return false;
}