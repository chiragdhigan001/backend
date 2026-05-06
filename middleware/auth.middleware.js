import jwt from "jsonwebtoken";
import User from "../models/user.model.js";




const protect = async(req, res, next) => {
    try {
        let token;

        // check if token is present in header
        if(
            req.headers.authorization && req.headers.authorization.startsWith('Bearer ')
        ) {
            token = req.headers.authorization.split(' ')[1]
        }

        // no token
        if(!token) {
            return res.status(401).json({ message: 'Not authorized, no token' })
        }

       // verify token
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET)

        // attach user to request 
        req.user = await User.findById(decoded.id).select('-password')
        next()



    } catch (error) {  
        return res.status(401).json({ error: error.message })
    }
}

export default protect;