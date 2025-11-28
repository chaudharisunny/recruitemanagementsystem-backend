// const express = require('express')

// const { recruiterSignup, recruiterLogin, recruiterEditProfile, recruiterLogout } = require('../controller/Auth/recruiterAuthController')
// const { applicantSignup, updateApplicant, applicantLogin, applicantLogout, getUpdateApplicant, upload } = require('../controller/Auth/ApplicantController')
// const { adminSignup, adminLogin, adminEditProfile, adminLogout } = require('../controller/Auth/adminController')
// const {  userSignup, userLogin, userProfile, userLogout, listApplicant, listRecruiter, recruiterProfile, recruiterInfo, adminRecruiterInfo } = require('../controller/Auth/authUser')


// const routes = express.Router()

// routes.post('/signup',userSignup)
// routes.post('/login',userLogin)
// routes.put('/profile/:id',userProfile)
// routes.get('/logout',userLogout)

// routes.post('/admin/signup',adminSignup)
// routes.post('/admin/login',adminLogin)
// routes.put('/admin/profile/:id',adminEditProfile)
// routes.get('/admin/logout',adminLogout)

// routes.get('/allApplicant',listApplicant)
// routes.get('/admin/allApplicant',listApplicant)
// routes.post('/applicant/signup',applicantSignup)
// routes.put('/applicant/profile/:applicantId',upload.single("resume"),updateApplicant)
// routes.get('/applicant/profile/:applicantId',getUpdateApplicant)
// routes.post('/applicant/login',applicantLogin)
// routes.get('/applicant/logout',applicantLogout)

// routes.get('/allRecruiter',listRecruiter)
// routes.post('/recruiter/signup',recruiterSignup)
// routes.post('/recruiter/login',recruiterLogin)
// routes.put('/recruiter/profile/:id',recruiterEditProfile)
// routes.get('/admin/recruiterprofile/:recruiterId',recruiterProfile)
// routes.get("/admin/recruiterinfo/:recruiterId",recruiterInfo)
// routes.get('/recruiter/logout',recruiterLogout)

// module.exports=routes 
          
// const express = require('express');
// const {
//   recruiterSignup,
//   recruiterLogin,
//   recruiterEditProfile,
//   recruiterLogout,
// } = require('../controller/Auth/recruiterAuthController');
// const {
//   applicantSignup,
//   updateApplicant,
//   applicantLogin,
//   getUpdateApplicant,
//   upload,
//   applicantLogout,
// } = require('../controller/Auth/ApplicantController');
// const {
//   adminSignup,
//   adminLogin,
//   adminEditProfile,
//   adminLogout,
// } = require('../controller/Auth/adminController');
// const {
//   userSignup,
//   userLogin,
//   userProfile,
//   listApplicant,
//   listRecruiter,
//   recruiterProfile,
//   recruiterInfo,
//   adminRecruiterInfo,
//   sessionCheck,
// } = require('../controller/Auth/authUser');
// const { applicantDashboard, sessionAuth } = require('../middleware/sessionAuth');

// const router = express.Router();

// /* ===============================
//    ✅ COMMON AUTH ROUTES
// ================================*/
// router.post('/signup', userSignup);
// router.post('/login', userLogin);
// router.put('/profile/:id', userProfile);

// /* ===============================
//    ✅ ADMIN AUTH
// ================================*/
// router.post('/admin/signup', adminSignup);
// router.post('/admin/login', adminLogin);
// router.put('/admin/profile/:id', adminEditProfile);
// router.get('/logout',adminLogout);
// router.get('/session-check',sessionCheck)
// /* ===============================
//    ✅ APPLICANT AUTH
// ================================*/
// router.post('/signup', applicantSignup);
// router.post('/login', applicantLogin);
// router.put('/profile/:applicantId', upload.single('resume'), updateApplicant);
// router.get('/profile/:applicantId', getUpdateApplicant);
// router.get('/logout',applicantLogout);
// router.get('/dashboard',sessionAuth("applicant"),applicantDashboard)
// router.get('/session-check',sessionCheck)
// /* ===============================
//    ✅ RECRUITER AUTH
// ================================*/
// router.post('/recruiter/signup', recruiterSignup);
// router.post('/recruiter/login', recruiterLogin);
// router.put('/recruiter/profile/:id', recruiterEditProfile);
// router.get('/admin/recruiterprofile/:recruiterId', recruiterProfile);
// router.get('/admin/recruiterinfo/:recruiterId', recruiterInfo);
// router.get('/logout',recruiterLogout)
// router.get('/session-check',sessionCheck)
// /* ===============================
//    ✅ LIST ROUTES
// ================================*/
// router.get('/allApplicant', listApplicant);
// router.get('/admin/allApplicant', listApplicant);
// router.get('/allRecruiter', listRecruiter);

// /* ===============================
//    ✅ SINGLE LOGOUT (for all roles)
// ================================*/
// router.post('/logout', (req, res) => {
//   if (!req.session) {
//     return res.status(400).json({ message: 'No active session' });
//   }

//   req.session.destroy(() => {
//     // Clear all session cookies at once
//     res.clearCookie('applicant_sid');
//     res.clearCookie('recruiter_sid');
//     res.clearCookie('admin_sid');
//     res.json({ message: 'Logged out successfully' });
//   });
// });

// module.exports = router;


const express = require("express");
const routes = express.Router();

// Controllers
const {
  recruiterSignup,recruiterLogin,recruiterEditProfile,
  recruiterLogout,} = require("../controller/Auth/recruiterAuthController");

const {
  applicantSignup,updateApplicant,applicantLogin,
  applicantLogout,getUpdateApplicant,upload,} = require("../controller/Auth/ApplicantController");

const {adminSignup,adminLogin,adminEditProfile,
  adminLogout,} = require("../controller/Auth/adminController");

const {userSignup,userLogin,userProfile,
  userLogout,listApplicant,listRecruiter,
  recruiterProfile,recruiterInfo,adminRecruiterInfo,
  Authme,
  getUserProfile,} = require("../controller/Auth/authUser");

/* ===========================
            USER
=========================== */

routes.post("/signup", userSignup);
routes.post("/login", userLogin);
routes.put("/profile/:id", userProfile);
routes.get('/profile/:id',getUserProfile)
routes.get("/logout", userLogout);

/* ===========================
            ADMIN
=========================== */

routes.post("/signup", adminSignup);
routes.post("/login", adminLogin);
routes.put("/admin/profile/:id", adminEditProfile);
routes.get("/admin/logout", adminLogout);

// Admin – Applicant Management
routes.get("/admin/allApplicant", listApplicant);

// Admin – Recruiter Management
routes.get("/admin/recruiterprofile/:recruiterId", recruiterProfile);
routes.get("/admin/recruiterinfo/:recruiterId", recruiterInfo);

/* ===========================
          APPLICANT
=========================== */

routes.get("/allApplicant", listApplicant);
routes.post("/signup", applicantSignup);
routes.post("/login", applicantLogin);
routes.put(
  "/profile/:applicantId",
  upload.single("resume"),
  updateApplicant
);
routes.get("/profile/:applicantId", getUpdateApplicant);
routes.get("/applicant/logout", applicantLogout);

/* ===========================
          RECRUITER
=========================== */

routes.get("/allRecruiter", listRecruiter);
routes.post("/recruiter/signup", recruiterSignup);
routes.post("/recruiter/login", recruiterLogin);
routes.put("/recruiter/profile/:id", recruiterEditProfile);
routes.get("/recruiter/logout", recruiterLogout);

/* (Duplicate? Not used above)
   Maybe needed for Admin to retrieve recruiter info
*/
routes.get("/admin/recruiterinfo/:recruiterId", adminRecruiterInfo);

module.exports = routes;
