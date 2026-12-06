import transporter from "../config/mailer.js";
import ejs from "ejs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const sendInvitationEmail = async ({
    email,
    companyName,
    inviteLink
}) => {

    console.log("Sending invitation email to:", email, "for company:", companyName, "with invite link:", inviteLink);

    const templatePath = path.join(
        __dirname,
        "../templates/emails/invitation.ejs"
    );

    const html = await ejs.renderFile(templatePath, {
        companyName,
        inviteLink
    });

    return await transporter.sendMail({
        from: `"${process.env.MAIL_FROM_NAME}" <${process.env.MAIL_FROM_EMAIL}>`,
        to: email,
        subject: `You're invited to join ${companyName} on Shortly`,
        html
    });
};