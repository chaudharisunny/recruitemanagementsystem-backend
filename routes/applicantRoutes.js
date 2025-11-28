const express=require('express')
const routes=express()
const { applicantSignup, applicantLogin, updateApplicant, getUpdateApplicant, upload } = require('../controller/Auth/ApplicantController')
const { appliedList } = require('../controller/ApplicationController')


routes.post('/signup',applicantSignup)
routes.post('/login',applicantLogin)
routes.put("/profile/:applicantId",upload.single("resume"),updateApplicant);
routes.get("/profile/:applicantId", getUpdateApplicant);
routes.get('/appliedlist/:applicantId',appliedList)
module.exports=routes 