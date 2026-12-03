const pool = require('../config/db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
// registration controller
exports.registerUserController = async (req,res) => {
    try {
        const {name,email,password} = req.body
        // validate fields
        if(typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !name.trim() ||
            !email.trim() ||
            !password.trim()){
            return res.status(400).json({
                success:false,
                message:"All fields are required",
                data:null})
        }
        const normalizedEmail = email.trim().toLowerCase()
        const normalizedName = name.trim();
        // email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if(!emailRegex.test(normalizedEmail)){
            return res.status(400).json({
                success:false,
                message:"Invalid Email Format!",
                data:null
            })
        }
        // passowrd validation
        if(password.length < 6){
            return res.status(400).json({
                success:false,
                message:"Password must be atleast 6 characters!",
                data:null
            })
        }
        // checks already registered email
        const existingUser = await pool.query(`SELECT id FROM users WHERE email = $1`,[normalizedEmail])
        // console.log(existingUser)
        if(existingUser.rows.length>0){
            return res.status(409).json({
                success:false,
                message:"Email Already Registered!",
                data:null
        })}
        
        // password hashing
        const hashed_password = await bcrypt.hash(password,10)
        const result = await pool.query(
            `INSERT INTO users (name, email, hashed_password) VALUES ($1, $2, $3) RETURNING id, name, email`,
            [normalizedName, normalizedEmail, hashed_password]
        )
        return res.status(201).json({
            success:true,
            message:"User registered successfully",
            data : result.rows[0]
        })
        
    } catch (error) {
        console.error("Registration Error:", error);
        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'Email already registered, Please Login !',
                data: null
            });
        }
        res.status(500).json({
            success:false,
            message:'Registration Failed',
            data:null
        })
        
    }
}

// login controller
exports.loginController = async(req,res) => {
    try {
        const {email,password} = req.body
        if(typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password.trim()){
            return res.status(400).json({
                success:false,
                message:"Email and Password are required!",
                data:null
            })
        }

        const normalizedEmail = email.trim().toLowerCase()
        
        const result = await pool.query(`SELECT id, name, email, hashed_password FROM users WHERE email = $1`,[normalizedEmail])

        const existingUser = result.rows[0]

        if(existingUser){
            const isPasswordMatch = await bcrypt.compare(password,existingUser.hashed_password)
            if(isPasswordMatch){
                const token = jwt.sign(
                    {userId:existingUser.id},
                    process.env.JWT_SECRET,
                    {expiresIn:'1d'})
                    const {hashed_password,...user} = existingUser
                return res.status(200).json({
                    success:true,
                    message:"Login successful",
                    data:{user,token}     
                })
            }else{
                return res.status(401).json({
                    success:false,
                    message:"Invalid email or password",
                    data:null
                })
            }
        }else{
            return res.status(401).json({
                success:false,
                message:'Invalid email or password',
                data:null
            })
        }
    } catch (error) {
        console.error('Login Error : ',error)
        return res.status(500).json({
            success:false,
            message:'Login Failed...Please try again!',
            data:null
        })

    }
}