const pool = require('../config/db')

// daily report controller
exports.getDailyReportController = async (req, res) => {
    try {
        const { userId } = req.payload
        const { date } = req.query
        // check date has value
        if (!date) {
            return res.status(400).json({
                success: false,
                message: 'Date is required',
                data: null
            })
        }
        // checks date format
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/
        if (!dateRegex.test(date)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid date format. Use YYYY-MM-DD',
                data: null
            })
        }
        // calender validation
        const parseDate = new Date(`${date}T00:00:00Z`)
        if (Number.isNaN(parseDate.getTime()) || parseDate.toISOString().slice(0, 10) !== date) {
            return res.status(400).json({
                success: false,
                message: 'Invalid calendar date',
                data: null
            })
        }
        // future date validation
        const today = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Kolkata'
        }).format(new Date())
        if (date > today) {
            return res.status(400).json({
                success: false,
                message: 'Future dates are not allowed',
                data: null
            })
        }

        // fetch report statistics
        const result = await pool.query(
            `SELECT MAX(glucose_value) AS highest,
            MIN(glucose_value) AS lowest,
            ROUND(AVG(glucose_value),1) AS average,
            COUNT(*) AS total_readings
            FROM readings 
            WHERE user_id = $1
            AND reading_date =$2`,
            [userId, date]
        )
        console.log(result.rows[0]);
        if (Number(result.rows[0].total_readings) === 0) {
            return res.status(200).json({
                success: true,
                message: "There is no readings in the current selected date",
                data: {
                    highest: null,
                    lowest: null,
                    average: null,
                    total_readings: 0,
                    readings: []
                }
            })
        }
        const readingsResult = await pool.query(
            `SELECT id,
            TO_CHAR(reading_date,'YYYY-MM-DD') AS reading_date,
            time_slot,
            glucose_value
            FROM readings 
            WHERE user_id = $1 
            AND reading_date = $2
            ORDER BY created_at ASC`,
            [userId, date]
        )
        return res.status(200).json({
            success: true,
            message: "Daily Report fetched successfully",
            data: {
                highest: result.rows[0].highest,
                lowest: result.rows[0].lowest,
                average: result.rows[0].average,
                total_readings: Number(result.rows[0].total_readings),
                readings: readingsResult.rows
            }
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            data: null
        })

    }
}

// monthly to date report controller
exports.getMonthToDateReportController = async (req, res) => {
    try {
        const { userId } = req.payload
        const today = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Kolkata'
        }).format(new Date())
        const startDate = `${today.slice(0, 8)}01`
        const endDate = today
        // query
        const result = await pool.query(
            `SELECT MAX(glucose_value) AS highest,
            MIN(glucose_value) AS lowest,
            ROUND(AVG(glucose_value),1) AS average,
            COUNT(*) AS total_readings
            FROM readings 
            WHERE user_id = $1
            AND reading_date BETWEEN $2 AND $3`,
            [userId, startDate, endDate]
        )
        if (Number(result.rows[0].total_readings) === 0) {
            return res.status(200).json({
                success: true,
                message: 'No readings found for the current month',
                data: {
                    highest: null,
                    lowest: null,
                    average: null,
                    total_readings: 0
                }
            })
        }
        return res.status(200).json({
            success: true,
            message: 'Month-to-Date report fetched successfully',
            data: {
                start_date: startDate,
                end_date: endDate,
                highest: result.rows[0].highest,
                lowest: result.rows[0].lowest,
                average: result.rows[0].average,
                total_readings: Number(result.rows[0].total_readings)
            }
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            data: null
        })
    }
}

// previous full month report controller
exports.getPreviousMonthReportController = async (req, res) => {
    try {
        const { userId } = req.payload
        // today date
        const today = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Kolkata'
        }).format(new Date())
        // extract year and month
        const [year, month] = today.split('-').map(Number)
        // calculate prev month start and end dates
        const startDate = new Date(Date.UTC(year, month - 2, 1)).toISOString().slice(0, 10)
        // calculate prev month start and end dates
        const endDate = new Date(Date.UTC(year, month - 1, 0)).toISOString().slice(0, 10)
        // Fetch report statistics
        const result = await pool.query(
            `SELECT
                MAX(glucose_value) AS highest,
                MIN(glucose_value) AS lowest,
                ROUND(AVG(glucose_value), 1) AS average,
                COUNT(*) AS total_readings
             FROM readings
             WHERE user_id = $1
             AND reading_date BETWEEN $2 AND $3`,
            [userId, startDate, endDate]
        )
        // checking reading has value
        if (Number(result.rows[0].total_readings) === 0) {
            return res.status(200).json({
                success: true,
                message: 'No readings found for the previous month',
                data: {
                    start_date: startDate,
                    end_date: endDate,
                    highest: null,
                    lowest: null,
                    average: null,
                    total_readings: 0
                }
            })
        }
        // success response with data
        return res.status(200).json({
            success: true,
            message: 'Previous Month Report fetched successfully',
            data: {
                start_date: startDate,
                end_date: endDate,
                highest: result.rows[0].highest,
                lowest: result.rows[0].lowest,
                average: result.rows[0].average,
                total_readings: Number(result.rows[0].total_readings)
            }
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: 'Internal Server Error',
            data: null
        })
    }
}
