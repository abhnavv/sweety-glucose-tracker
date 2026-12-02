const express = require('express')
const cors = require('cors')
require('dotenv').config()
const router = require('./routes/route')
const pool = require('./config/db')

const server = express()

server.use(cors())
server.use(express.json())
server.use(router)

// test db connection
async function connectDB() {
    try {
        await pool.query('SELECT NOW()');
        console.log('PostgreSQL Connected Successfully');
    } catch (error) {
        console.error('Database Connection Failed:', error.message);
    }
}

connectDB();

// test get request
server.get('/',(req,res) => {
    res.send("<h1>Server is running successfully</h1>")
})


const PORT = process.env.PORT || 5000

server.listen(PORT,() => {
    console.log(`Server running on port ${PORT}`)
})

