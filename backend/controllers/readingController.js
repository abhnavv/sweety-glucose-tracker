const pool = require('../config/db')

// add glucose reading controller
exports.addReadingController = async (req,res) => {
    try {
        const {reading_date, time_slot, glucose_value} = req.body
        const userId = req.payload.userId
        // fields validation
        if(!reading_date || !time_slot || glucose_value === undefined){
            return res.status(400).json({
                success:false,
                message:"All fields are required",
                data:null
            })
        }
        // glucose value validation
        if(!Number.isInteger(glucose_value) || glucose_value < 40 || glucose_value > 600){
            return res.status(400).json({
                success:false,
                message:"Glucose value must be a whole number between 40 and 600",
                data:null
            })
        }  
        // time slot validation
        const validSlots = [
            'Morning fasting',
            'After breakfast',
            'After launch',
            'After dinner'
        ];
        if(!validSlots.includes(time_slot)){
            return res.status(400).json({
                success:false,
                message:"Invalid Time Slot!",
                data:null
            })
        }   
        // date validation
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/
        if(typeof reading_date !== 'string' || !dateRegex.test(reading_date)){
            return res.status(400).json({
                success:false,
                message:"Date must be in YYYY-MM-DD format",
                data:null
            })
        }
        const [year, month, day] = reading_date.split('-').map(Number)
       
        const selectedDate = new Date(Date.UTC(year,month-1,day))

        const isValidDate = selectedDate.getUTCFullYear() === year && selectedDate.getUTCMonth() === month-1 && selectedDate.getUTCDate() === day;

        if(!isValidDate){
            return res.status(400).json({
                success: false,
                message: "Invalid calendar date",
                data: null
            })
        }
        const today = new Date()
        const todayUTC = Date.UTC(
            today.getFullYear(),
            today.getMonth(),
            today.getDate())
        if(selectedDate.getTime() > todayUTC){
            return res.status(400).json({
                success:false,
                message:"Future dates are not allowed!",
                data:null
            })
        }

        // insert query
        const result = await pool.query(
            `INSERT INTO readings (user_id, reading_date,time_slot,glucose_value) VALUES($1,$2,$3,$4) RETURNING id,user_id,TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date,time_slot,glucose_value`,
            [userId,reading_date,time_slot,glucose_value]
        )
        return res.status(201).json({
            success: true,
            message: "Glucose reading added successfully",
            data: result.rows[0]
        });
    } catch (error) {
        console.error('Error in adding readings:', error);
    
        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: "Reading already exists for this date and time slot",
                data: null
            });
        }
    
        if (error.code === '23514') {
            return res.status(400).json({
                success: false,
                message: "Invalid reading data",
                data: null
            });
        }
    
        return res.status(500).json({
            success: false,
            message: "Adding Failed",
            data: null
        });
    }
}

// get reading controller
exports.getReadingsController = async (req,res) => {
    try {
       const {userId} = req.payload
        //console.log(userId)
       const result = await pool.query(
        `SELECT id,TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date,time_slot,glucose_value,created_at FROM readings WHERE user_id = $1 ORDER BY reading_date DESC, created_at DESC`,[userId]
       )
       return res.status(200).json({
            success: true,
            message: 'Readings Fetched successfully',
            data: result.rows
       })
    } catch (error) {
        console.error('Error fetching readings:', error)
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch readings',
            data: null
        }) 
    }
}

// update readings controller
exports.updateReadingController = async (req,res) => {
    try {
        const {id} = req.params
        const {reading_date,time_slot,glucose_value} = req.body
        const {userId} = req.payload

        // validate parsed id
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid reading ID",
                data: null
            })
        }
        // required field validation
        if (!reading_date || !time_slot || glucose_value === undefined) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
                data: null
            })
        }

        // glucose value validation
        if (!Number.isInteger(glucose_value) ||
                glucose_value < 40 ||
                glucose_value > 600) {
                return res.status(400).json({
                    success: false,
                    message: "Glucose value must be a whole number between 40 and 600",
                    data: null
                })
        }

        // time slot validation
        const validSlots = [
            'Morning fasting',
            'After breakfast',
            'After lunch',
            'After dinner'
        ]

        if (!validSlots.includes(time_slot)) {
            return res.status(400).json({
                success: false,
                message: "Invalid time slot",
                data: null
            })
        }

        // date validation
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/
        if(typeof reading_date !== 'string' || !dateRegex.test(reading_date)){
            return res.status(400).json({
                success:false,
                message:"Date must be in YYYY-MM-DD format",
                data:null
            })
        }
        const [year, month, day] = reading_date.split('-').map(Number)
    
        const selectedDate = new Date(Date.UTC(year,month-1,day))

        const isValidDate = selectedDate.getUTCFullYear() === year && selectedDate.getUTCMonth() === month-1 && selectedDate.getUTCDate() === day;

        if(!isValidDate){
            return res.status(400).json({
                success: false,
                message: "Invalid calendar date",
                data: null
            })
        }
        const today = new Date()
        const todayUTC = Date.UTC(
            today.getFullYear(),
            today.getMonth(),
            today.getDate())
        if(selectedDate.getTime() > todayUTC){
            return res.status(400).json({
                success:false,
                message:"Future dates are not allowed!",
                data:null
            })
        }
        
        // update logic
        const result = await pool.query(
            `UPDATE readings SET reading_date = $1, time_slot = $2, glucose_value = $3 WHERE id = $4 AND user_id = $5 RETURNING id,TO_CHAR(reading_date, 'YYYY-MM-DD') AS reading_date, time_slot, glucose_value`,
            [reading_date,time_slot,glucose_value,id,userId]
        )
        if(result.rows.length === 0){
            return res.status(404).json({
                success:false,
                message:'Readings not found',
                data:null
            })
        }
        return res.status(200).json({
            success: true,
            message: "Reading updated successfully",
            data: result.rows[0]
        })
    } catch (error) {
        console.error("Error updating reading:", error)
    
        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: "Reading already exists for this date and time slot",
                data: null
            })
        }
    
        if (error.code === '23514') {
            return res.status(400).json({
                success: false,
                message: "Invalid reading data",
                data: null
            })
        }
    
        return res.status(500).json({
            success: false,
            message: "Failed to update reading",
            data: null
        })
    }
}

// delete reading controller
exports.deleteReadingController = async (req,res) => {
    try {
        const {id} = req.params
    const {userId} = req.payload

    // Validate reading ID
    if (!/^[1-9]\d*$/.test(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid reading ID",
            data: null
        })
    }

    const result = await pool.query(
        `DELETE FROM readings WHERE id = $1 AND user_id = $2 RETURNING id`,[id,userId]
    )

    // Check whether reading exists
    if (result.rows.length === 0) {
        return res.status(404).json({
            success: false,
            message: "Reading not found",
            data: null
        })
    }

    return res.status(200).json({
        success: true,
        message: "Reading deleted successfully",
        data: result.rows[0]
    })
    } catch (error) {
        console.error("Error deleting reading:", error)

        return res.status(500).json({
            success: false,
            message: "Failed to delete reading",
            data: null
        })
    }

}

