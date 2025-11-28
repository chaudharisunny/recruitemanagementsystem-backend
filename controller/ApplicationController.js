const { newApplicant } = require('../model/applicant');
const Application=require('../model/application');
const { newJob } = require('../model/job');
const mongoose=require('mongoose')

const ApplyJob=async(req,res)=>{
    try {
        const applicantId=req.applicant.applicantId
        const {jobId}=req.params

        const existing = await Application.findOne({ job: jobId, applicant: applicantId });
    if (existing) {
      return res.status(400).json({ message: "You have already applied to this job" });
    }

    const newapplication = await Application.create({
      job: jobId,
      applicant: applicantId,
    });

    res.status(201).json({
      message: "Job application submitted successfully",
      data: newapplication
    });
  
    } catch (error) {
        console.log(error)
        res.status(500).json({message:'server error'})
    }
}

const UpdateApplicationResume = async (req, res) => {
  try {
    const applicantId = req.applicant.applicantId;
    const { jobId } = req.params;

    // find the existing application for that applicant & job
    const existingApp = await Application.findOne({ job: jobId, applicant: applicantId });
    if (!existingApp) {
      return res.status(404).json({ message: "Application not found for this job" });
    }

    // check if new resume file provided
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a new resume file" });
    }

    // update the resume file in the application
    existingApp.resume = req.file.filename;
    await existingApp.save();

    res.status(200).json({
      message: "Resume updated successfully for this job application",
      data: existingApp,
    });
  } catch (error) {
    console.error("Error updating resume:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

const findApplication=async(req,res)=>{
  try {
  const {jobId}=req.params
  const findJob=await newJob.findById(jobId)
  return res.status(200).json({data:findJob})  
  } catch (error) {
    res.status(500).json({message:'server error'})
  }
  
}

const updateApplicationStatus = async (req, res) => {
  try {
    const recruiterId = req.recruiter.recruiterId; // from recruiterVerifyToken
    const { id } = req.params; // application ID
    const { status } = req.body; // "hired" or "rejected"

    // ✅ Validate status
    if (!["hired", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    // ✅ Find the application and verify recruiter owns the job
    const application = await Application.findById(id).populate("job");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    // ✅ Ensure recruiter owns this job
    if (application.job.recruiter.toString() !== recruiterId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // ✅ Update status
    application.status = status;
    await application.save();

    // ✅ If rejected → delete the application (remove from recruiter job list)
    if (status === "rejected") {
      await Application.findByIdAndDelete(id);
      return res.status(200).json({
        success: true,
        message: "Application rejected and removed from recruiter job list",
        removedId: id,
      });
    }

    // ✅ If hired → keep it in the list
    res.status(200).json({
      success: true,
      message: "Applicant hired successfully",
      updated: application,
    });
  } catch (error) {
    console.error("❌ Error updating application status:", error);
    res.status(500).json({ message: "Server error" });
  }
};


const appliedList = async (req, res) => {
  try {
    const { applicantId } = req.params;

    const listedApplied = await Application.find({ applicant: applicantId })
      .populate("job"); // make sure field names match your schema

    return res.status(200).json({
      success: true,
      data: Array.isArray(listedApplied) ? listedApplied : [], // ✅ Always array
    });
  } catch (error) {
    console.error("Applied list error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


const recruiterJoblist=async(req,res)=>{
try {
    const recruiterId = req.recruiter.id;
    
    // Convert recruiterId string → ObjectId for matching
    const jobs = await newJob
      .find({ recruiter: new mongoose.Types.ObjectId(recruiterId) })
      .sort({ createdAt: -1 });

        

    if (!jobs.length) {
      return res.status(404).json({ message: "No jobs found for this recruiter" });
    }

    res.status(200).json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    console.error("Error fetching recruiter jobs:", error);
    res.status(500).json({ message: "Server error" });
  }
}

// const recruiterApplications = async (req, res) => {
//   try {
//     const recruiterId =  req.recruiter.id;
//     console.log("Recruiter ID:", recruiterId);

//     // ✅ Find all jobs posted by this recruiter
//     const jobs = await newJob.find({ recruiter: recruiterId }).select('_id');
//     console.log(jobs)
//     if (!jobs.length) {
//       return res.status(404).json({ message: "No jobs found for this recruiter" });
//     }

//     const jobIds = jobs.map(job => job._id);
//     console.log(jobIds)
//     // ✅ Find all applications for these jobs with full details
//     const applications = await Application.find({ job: { $in: jobIds } })
//       .populate('applicant', 'username email bio resume experience')
//       .populate('job', 'title category jobType location salary') // ← Added more job fields
//       .sort({ createdAt: -1 });
//       console.log(applications)
//     res.status(200).json({
//       success: true,
//       count: applications.length,
//       data: applications,
//     });
//   } catch (error) {
//     console.log(error)
//     res.status(500).json({ message: "Server error" });
//   }
// };




const recruiterDashboardStat = async (req, res) => {
  try {
    const { recruiterId } = req.params;

    // ✅ Find all jobs by recruiter
    const recruiterJobs = await newJob.find({ recruiter: recruiterId }).select("title status");

    if (!recruiterJobs.length) {
      return res.status(200).json({
        jobs: 0,
        applications: 0,
        hired: 0,
        availablePosts: [],
      });
    }

    const jobIds = recruiterJobs.map((job) => job._id);

    // ✅ Count total applications for these jobs
    const applicationCount = await Application.countDocuments({ job: { $in: jobIds } });

    // ✅ Count hired applicants
    const hiredCount = await Application.countDocuments({
      job: { $in: jobIds },
      status: "hired",
    });

    // ✅ Filter available jobs (you can define availability by status, or just all jobs)
    const availablePosts = recruiterJobs
      .filter((job) => job.status !== "closed") // adjust if you track status
      .map((job) => job.title);

    res.status(200).json({
      jobs: recruiterJobs.length,
      applications: applicationCount,
      hired: hiredCount,
      availablePosts, // send job titles
    });
  } catch (error) {
    console.error("❌ Error fetching recruiter stats:", error);
    res.status(500).json({ message: "Server Error" });
  }
};


module.exports={ApplyJob,findApplication,appliedList,updateApplicationStatus,recruiterJoblist, recruiterDashboardStat,UpdateApplicationResume}