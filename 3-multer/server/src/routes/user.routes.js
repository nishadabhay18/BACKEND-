const express=require('express')
const usersController=require('../controllers/user.controller.js')
const upload = require('../config/multer.config.js')

const router=express.Router()

// for single file uploading
// router.post('/create', upload.single('file') ,usersController.createUsersController)

// for multiple file uploading
router.post('/create', upload.array('file', 5) ,usersController.createUsersController)


module.exports=router
