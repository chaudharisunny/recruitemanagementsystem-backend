const express=require('express')
const { createJob, updateJob, deleteJob, allJobs, findJob, getUpdateJob } = require('../controller/jobController')
const { recruiterVerifyToken } = require('../middleware/RecruiterAuthMiddleware')
const {  recruiterJoblist } = require('../controller/ApplicationController')
const { authRecruiterVerifyToken, verifyToken } = require('../middleware/auth')


const routes=express.Router()

routes.get('/alljob',allJobs)
routes.post('/newjob',recruiterVerifyToken,createJob)
routes.put('/editjob/:id',recruiterVerifyToken,updateJob)
routes.get('/editjob/:id',recruiterVerifyToken,getUpdateJob)
routes.get('/findjob/:id',recruiterVerifyToken,findJob)
routes.delete('/deletejob/:id',recruiterVerifyToken,deleteJob)
routes.get('/recruiterjoblist',recruiterVerifyToken,recruiterJoblist)

module.exports=routes     

// const express = require("express");
// const {
//   createJob,
//   updateJob,
//   deleteJob,
//   allJobs,
//   findJob,
//   getUpdateJob,
// } = require("../controller/jobController");

// const {
//   recruiterApplication,
//   recruiterJoblist,
// } = require("../controller/ApplicationController");

// const { verifyToken, allowRoles } = require("../middleware/auth");
// const { recruiterVerifyToken } = require("../middleware/RecruiterAuthMiddleware");

// const routes = express.Router();

// // PUBLIC ROUTE
// routes.get("/alljob", allJobs);

// // RECRUITER PROTECTED ROUTES
// routes.post("/newjob",recruiterVerifyToken , createJob);

// routes.put("/editjob/:id", verifyToken, allowRoles("recruiter"), updateJob);

// routes.get("/editjob/:id", verifyToken, allowRoles("recruiter"), getUpdateJob);

// routes.get("/findjob/:id",  findJob);

// routes.delete("/deletejob/:id", verifyToken, allowRoles("recruiter"), deleteJob);

// routes.get("/recruiterjoblist",verifyToken,recruiterJoblist);

// module.exports = routes;
