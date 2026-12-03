import mongoose from "mongoose";
import { Schema } from "mongoose";

const inviteSchema = new mongoose.Schema(
    {
        emailId: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ['admin', 'member'],
            required: true
        },
        companyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Company',
            required: true
        },
        expiresAt: {
            type: Date,
            default: () => new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours from now
        },
        acceptedAt: {
            type: Date,
            default: null
        },
        token: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Invite = mongoose.model("Invite", inviteSchema);

export default Invite;