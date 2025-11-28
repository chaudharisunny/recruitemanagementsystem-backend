const express=require('express')
const routes=express.Router()
const { ApplyJob, findApplication, recruiterApplications, recruiterDashboardStat, updateApplicationStatus, UpdateApplicationResume, appliedList,  } = require('../controller/ApplicationController')
const { applicantVerifyToken } = require('../middleware/applicantAuthMiddleware')
const { recruiterVerifyToken } = require('../middleware/RecruiterAuthMiddleware')
const { updateResume, upload } = require('../controller/Auth/ApplicantController')
const { verifyToken } = require('../middleware/auth')


routes.post('/applyjob/:jobId',upload.single('resume'),applicantVerifyToken,ApplyJob)
routes.put("/apply/:jobId", applicantVerifyToken, upload.single("resume"),UpdateApplicationResume);
routes.get('/appliedlist/:applicantId',appliedList)
routes.get('/:jobId',findApplication)

module.exports=routes 