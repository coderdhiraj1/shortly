import crypto from 'crypto';

import { sendInviteSuperadminSchema, sendInviteAdminSchema } from '../validators/invite.validator.js'
import Company from '../models/company.model.js';
import Invite from '../models/invite.model.js';

// import { sendInvite } from '../services/invite.service.js'
import { sendInvitationEmail } from '../services/email.service.js'

const invite = async (req, res) => {

    // check current user role allow superadmin and admin to send invites
    if (![ "superadmin", "admin" ].includes(req.user.role)) {
        return res.status(403).json({
            success: false,
            message: "Access denied. You do not have permission to send invites."
        });
    }

    // validate request body
    let validation;
    if (req.user.role === "superadmin") {
        validation = sendInviteSuperadminSchema.safeParse(req.body);
    } else {
        validation = sendInviteAdminSchema.safeParse(req.body);
    }

    if (!validation.success) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: validation.error.flatten().fieldErrors
        });
    }


    // company id fetch or create company in case of superadmin and for admin get from jwt payload
    if (req.user.role === "superadmin") {   
        // create or find based on companyName
        let company = await Company.findOne({ name: req.body.companyName });
        if (!company) {
            company = await Company.create({ name: req.body.companyName });
        }
        req.body.companyId = company._id;
    } else {
        req.body.companyId = req.user.companyId;
    }

    // checking for any active invite for the same email and company
    const existingInvite = await Invite.findOne({
        emailId: req.body.emailId,
        companyId: req.body.companyId,
        acceptedAt: null,
        expiresAt: { $gt: new Date() }
    });

    if (existingInvite) {
        return res.status(400).json({
            success: false,
            message: "An invite for this email and company is already pending!"
        });
    }

    req.body.role = "admin";
    req.body.invitedBy = req.user._id;

    // unique token
    req.body.token = crypto.randomBytes(32).toString('hex');

    // create invitation 
    const invite = await Invite.create(req.body);

    // send email
    const link = process.env.APP_URL+`?token=`+invite.token;
    await sendInvitationEmail({email: req.body.emailId, companyName: req.body.companyName, inviteLink: link});

    return res.json({
        success: true,
        message: "Invite sent successfully!",
        data: invite
    });
}

export { invite };