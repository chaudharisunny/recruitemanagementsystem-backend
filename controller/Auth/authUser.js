const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const { createToken } = require("../../middleware/auth");
const { newadmin } = require("../../model/admin");
const { newApplicant } = require("../../model/applicant");
const { newRecruiter } = require("../../model/recruiter");
const { newJob } = require("../../model/job");
const jwt=require('jsonwebtoken')
const session = require("express-session");
const MongoStore = require("connect-mongo");




const listApplicant=async(req,res)=>{
  try {
    const allApplicants=await newApplicant.find()
    res.status(200).json({data:allApplicants})
  } catch (error) {
    console.log(error) 
  }
}


const listRecruiter=async(req,res)=>{
  try {
    const allRecruiter=await newRecruiter.find()
    res.status(200).json({data:allRecruiter})
  } catch (error) {
    console.log(error) 
  }
}

const recruiterProfile = async (req, res) => {
 try {
    const { recruiterId } = req.params;

    const recruiter = await newRecruiter.findById(recruiterId);
    if (!recruiter) {
      return res.status(404).json({ message: "Recruiter not found" });
    }

    const jobs = await newJob.find({ recruiter: recruiterId }).sort({ createdAt: -1 });

    res.status(200).json({ recruiter, jobs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { recruiterProfile };


const recruiterInfo=async(req,res)=>{
  try {
    const { recruiterId } = req.params;

    // Fetch recruiter
    const recruiter = await Recruiter.findById(recruiterId).select("-password");
    if (!recruiter) {
      return res.status(404).json({ message: "Recruiter not found" });
    }

    // Fetch all jobs posted by this recruiter
    const jobs = await Job.find({ recruiter: recruiterId }).sort({ createdAt: -1 });

    res.json({
      success: true,
      recruiter,
      jobs,
    });
  } catch (error) {
    console.error("Error fetching recruiter info:", error);
    res.status(500).json({ message: "Failed to fetch recruiter info" });
  }
}

const adminRecruiterInfo=async(req,res)=>{
  try {
    const { recruiterId } = req.params;

    const recruiter = await newRecruiter.findById(recruiterId);
    const jobs = await Job.find({ recruiter: recruiterId });

    res.status(200).json({ recruiter, jobs });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
}
// ✅ USER SIGNUP
const userSignup = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let user;

    if (role === "applicant") {
      user = await newApplicant.create({ username, email, password, role });
    } else if (role === "recruiter") {
      user = await newRecruiter.create({ username, email, password, role });
    } else if (role === "admin") {
      user = await newadmin.create({ username, email, password, role });
    } else {
      return res.status(400).json({ message: "Invalid role" });
    }

    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ error: "Server error during signup" });
  }
};


const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // Find across all roles
    const user =
      (await newApplicant.findOne({ email })) ||
      (await newRecruiter.findOne({ email })) ||
      (await newadmin.findOne({ email }));

    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // Compare password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username || user.name || user.fullName,
        email: user.email,
        role: user.role,
      },
    });

  } catch (err) {
    console.log("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};




// ✅ UPDATE PROFILE (for admin example)
const userProfile = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const updatedProfile = await newadmin.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    res.status(200).json({ data: updatedProfile });
  } catch (error) {
    console.error("Profile Update Error:", error);
    res.status(500).json({ error: "Server error updating profile" });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "ID not provided" });
    }

    // Search in all 3 models
    let user =
      (await newApplicant.findById(id)) ||
      (await newadmin.findById(id)) ||
      (await newRecruiter.findById(id));

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      data: user,
    });

  } catch (error) {
    console.error("Profile fetch error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ LOGOUT
const userLogout = (req, res) => {
  try {
    // Destroy session
    req.session.destroy((err) => {
      if (err) {
        console.error("Session destroy error:", err);
        return res.status(500).json({ message: "Logout failed" });
      }

      // Clear all possible cookies
      res.clearCookie("applicant_sid");
      res.clearCookie("recruiter_sid");
      res.clearCookie("admin_sid");
      res.clearCookie("connect.sid");

      return res.status(200).json({
        message: "Logged out successfully. Session cleared."
      });
    });

  } catch (err) {
    console.error("Logout Error:", err);
    res.status(500).json({ message: "Logout error" });
  }
};

const sessionCheck=(req,res)=>{
  if (req.session && req.session.user) {
    res.json({ authenticated: true, user: req.session.user });
  } else {
    res.json({ authenticated: false });
  }
}
module.exports = { userSignup, userLogin, userProfile, userLogout,listApplicant,listRecruiter,recruiterProfile,recruiterInfo,adminRecruiterInfo,sessionCheck,getUserProfile };
