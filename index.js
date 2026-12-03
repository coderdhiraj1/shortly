import express from 'express';
import dotenv from 'dotenv';

import connectDB from "./src/config/database.js";

import authRoutes from "./src/routes/auth.route.js";
import inviteRoutes from "./src/routes/invite.route.js";

import { validateUser } from './src/middleware/auth.middleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// static for public
app.use(express.static("public"));

// routes
app.use("/api/v1/auth",authRoutes);
app.use("/api/v1/invitation", inviteRoutes);

app.get("/api/v1/healthcheck", (req, res) => {
    res.status(200).json({ message: "Server is healthy" });
});

connectDB((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
})


