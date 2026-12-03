import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

import User from "../models/user.model.js";

dotenv.config();

const seedSuperAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = process.env.SUPERADMIN_EMAIL;
        const password = process.env.SUPERADMIN_PASSWORD;
        const name = process.env.SUPERADMIN_NAME || "Super Admin";

        if (!email || !password) {
        throw new Error("SUPERADMIN_EMAIL and SUPERADMIN_PASSWORD are required");
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
        console.log("Superadmin already exists:", email);
        return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const superadmin = await User.create({
        name,
        emailId: email,
        password: hashedPassword,
        role: "superadmin",
        });

        console.log("Superadmin created successfully!");
        console.log("Email:", superadmin.emailId);
    } catch (error) {
        console.error("Seeder failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedSuperAdmin();