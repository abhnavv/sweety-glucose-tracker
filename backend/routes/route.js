const express = require('express')
const router = express.Router()
const authController = require('../controllers/authController')
const authMiddleware = require('../middleware/authMiddleware')
const readingController = require('../controllers/readingController')
// registration route
router.post('/register',authController.registerUserController)

// login route
router.post('/login',authController.loginController)

// add reading route
router.post('/add',authMiddleware, readingController.addReadingController)

// get reading route
router.get('/readings',authMiddleware, readingController.getReadingsController)

// update readings route
router.put(`/edit/:id`,authMiddleware,readingController.updateReadingController)

// delete readings route
router.delete(`/delete/:id`,authMiddleware,readingController.deleteReadingController)


module.exports = router