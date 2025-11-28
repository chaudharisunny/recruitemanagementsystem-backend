
const { recruiterCreateToken } = require("../../middleware/RecruiterAuthMiddleware")

const bcrypt=require('bcrypt')
const { newRecruiter } = require("../../model/recruiter")
const mongoose=require('mongoose')
const { newJob } = require("../../model/job")
const Application = require("../../model/application")

const recruiterSignup=async(req,res)=>{
    try {
        const{username,email,password}=req.body 
        if(!username || !email || !password){
            return res.status(400).json("all fields are required")
        }
        const createRecruiter=await newRecruiter.create({username,email,password})
        res.status(201).json({data:createRecruiter})
    } catch (error) {
        console.log(error)
        res.status(500).json({error:"server error"})
    }
}

const recruiterLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Validate input
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // 2️⃣ Find recruiter
    const recruiter = await newRecruiter.findOne({ email });
    if (!recruiter) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 3️⃣ Compare password
    const validPassword = await bcrypt.compare(password, recruiter.password);
    if (!validPassword) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 4️⃣ Save recruiter session
    req.session.user = {
      id: recruiter._id,
      username: recruiter.username,
      email: recruiter.email,
      role: "recruiter",
    };

    // 5️⃣ Save and respond
    req.session.save((err) => {
      if (err) {
        console.error("Session save error:", err);
        return res.status(500).json({ message: "Failed to create session" });
      }

      return res.status(200).json({
        message: "Recruiter login successful",
        user: req.session.user,
        sessionId: req.sessionID, // helpful for debugging
      });
    });
  } catch (error) {
    console.error("Recruiter Login Error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};

const recruiterEditProfile=async(req,res)=>{
    try {
        const{id}=req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid recruiter ID" });
        }
        const updateProfile=await newRecruiter.findByIdAndUpdate(id,req.body,{new:true})
       return res.status(201).json({data:updateProfile})
    } catch (error) {
        console.log(error)
        res.status(500).json({error:'server error'})
    }
}

const recruiterLogout=(req,res)=>{
    req.session.destroy(() => {
    res.clearCookie("recruiter_sid");
    return res.status(200).json({ message: "recruiter logged out successfully" });
  });
}

const recruiterApplications = async (req, res) => {
  try {
    const recruiterId = req.recruiter.id; // from recruiterVerifyToken
  
    // Find jobs created by recruiter
    const jobs = await newJob.find({ recruiter: recruiterId }).select("_id");
  
    if (!jobs.length) {
      return res.status(404).json({ success: false, message: "No jobs found for this recruiter" });
    }

    const jobIds = jobs.map((job) => job._id);

    // Find applications for those jobs
    const applications = await Application.find({ job: { $in: jobIds } })
      .populate("applicant", "username email resume experience bio") // applicant details
      .populate("job", "title jobType location salary category")       // job details
      .sort({ createdAt: -1 });

  

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });

  } catch (error) {
    console.error("Recruiter Applications Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
const updateJob=async(req,res)=>{
  try {
    const{id}=req.params 
   
    const editJob=await newJob.findByIdAndUpdate(id,req.body,{new:true})
    return res.status(200).json({data:editJob})
  } catch (error) {
    console.log(error);
    res.status(500).json({message:"server error"})
  }
}
module.exports={recruiterSignup,recruiterLogin,recruiterEditProfile,recruiterLogout,recruiterApplications,updateJob}