const express = require('express')
const router = express.Router()
const authController = require('../controllers/authController')
const authMiddleware = require('../middleware/authMiddleware')
const readingController = require('../controllers/readingController')
const reportController = require('../controllers/reportController')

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

// daily report route
router.get(`/reports/daily`,authMiddleware,reportController.getDailyReportController)

// month to date report route
router.get(`/reports/current-month`,authMiddleware,reportController.getMonthToDateReportController)

//prev month report route
router.get(`/reports/previous-month`,authMiddleware,reportController.getPreviousMonthReportController)


module.exports = router