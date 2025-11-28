const express=require('express');
const { listRecruiter, recruiterProfile } = require('../controller/Auth/authUser');
const { recruiterSignup, recruiterLogin, recruiterLogout, recruiterApplications, updateJob } = require('../controller/Auth/recruiterAuthController');
const { updateApplicationStatus, recruiterDashboardStat } = require('../controller/ApplicationController');
const { recruiterVerifyToken } = require('../middleware/RecruiterAuthMiddleware');
const { upload } = require('../controller/Auth/ApplicantController');
const routes=express.Router()

routes.put('/recruiter/application/:id',recruiterVerifyToken,updateApplicationStatus)
routes.get("/allRecruiter", listRecruiter);
routes.post("/signup", recruiterSignup);
routes.post("/login", recruiterLogin);
routes.put("/recruiter/profile/:id", recruiterProfile);
routes.get("/recruiter/logout", recruiterLogout);
routes.get('/appliedApplication', recruiterVerifyToken, recruiterApplications);
routes.get('/stats/:recruiterId',recruiterVerifyToken,recruiterDashboardStat)
routes.put('/editjob/:id',recruiterVerifyToken,updateJob)
module.exports=routes 