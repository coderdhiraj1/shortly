import jwt from 'jsonwebtoken';
import { loginSchema } from '../validators/auth.validator.js'
import { loginUser } from '../services/auth.service.js'

const login = async (req, res) => {

    const { emailId, password } = req.body;

    // body validation
    const validation = loginSchema.safeParse(req.body);
    if (!validation.success) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: validation.error.flatten().fieldErrors
        });
    }

    // login check
    const user = await loginUser(req.body);
    if(!user){
        return res.status(401).json({
            success: false,
            message: "Email or password is invalid!",
        });
    }

    const payload = {
        "_id": user._id,
        "name": user.name,
        "emailId": user.emailId,
        "role": user.role,
        "companyId": user.companyId
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_TOKEN_EXPIRY
    });
    
    return res.json({
        success: true,
        message: "Login successful!",
        data: {
            user,
            token: token
        }
    });
}




export { login };