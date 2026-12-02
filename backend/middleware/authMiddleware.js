
const jwt = require('jsonwebtoken')

const authMiddleware = (req,res,next) => {
    try {
       const authHeader  =  req.headers.authorization;
       if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({
            success:false,
            message:'Access Denied.Please Login First',
            data:null
        })
       } 
       const token = authHeader.split(' ')[1]
       const jwtResponse = jwt.verify(token,process.env.JWT_SECRET)
       req.payload = jwtResponse
       next()
    } catch (error) {
        return res.status(401).json({
            success:false,
            message:'Invalid or Expired Token',
            data:null
        })
    }
}

module.exports = authMiddleware