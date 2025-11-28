const { newJob } = require("../model/job")


const allJobs = async (req, res) => {
  try {
    const {
      title,
      location,
      jobType,
      minSalary,
      maxSalary,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    // 🔍 Title search (case-insensitive, partial match)
    if (title) {
      filter.title = { $regex: title, $options: "i" };
    }

    // 📍 Location filter (case-insensitive, partial match)
    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    // 💼 Job type filter
    if (jobType) {
      filter.jobType = jobType;
    }

    // 💰 Salary filter (range)
    if (minSalary || maxSalary) {
      filter.salary = {};
      if (minSalary) filter.salary.$gte = Number(minSalary);
      if (maxSalary) filter.salary.$lte = Number(maxSalary);
    }

    const skip = (Number(page) - 1) * Number(limit);

    const jobs = await newJob
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const totalJobs = await newJob.countDocuments(filter);

    return res.status(200).json({
      data: jobs,
      total: totalJobs,
      page: Number(page),
      totalPages: Math.ceil(totalJobs / limit),
      sucess:true
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};
const findJob = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Job ID not provided" });
    }

    const job = await newJob.findById(id); // ✅ correct query

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    return res.status(200).json({ job }); // ✅ clean response
  } catch (error) {
    console.error("Error finding job:", error);
    res.status(500).json({ message: "Server error" });
  }
};


const createJob = async (req, res) => {
  try {
    // ✅ Verify recruiter token first in route middleware
   const recruiter = req.recruiter.id;


    if (!recruiter) {
      return res.status(403).json({ error: "Unauthorized: recruiterId missing" });
    }

    const { title, description, location, jobType, salary, skills } = req.body;

    if (!title || !description || !location || !jobType || !skills) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // ✅ Create the job linked to recruiterId
    const createJob = await newJob.create({
      recruiter, // link recruiter
      title,
      description,
      location,
      jobType,
      salary,
      skills,
    });

    res.status(201).json({
      message: "Job created successfully",
      sucess:true,
      data: createJob,
    });
  } catch (error) {
    console.error("Create Job Error:", error);
    res.status(500).json({ error: "Server error while creating job" });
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

const getUpdateJob=async(req,res)=>{
  try{
    const{id}=req.params

    const getEditJob=await newJob.findById(id)
    return res.status(200).json({data:getEditJob})
  }catch(error){
     console.log(error);
    res.status(500).json({message:"server error"})
  }
}

const deleteJob=async(req,res)=>{
  try {
    const{id}=req.params 
   
    const deleteJob=await newJob.findByIdAndDelete(id)
    return res.status(200).json({data:deleteJob})
  } catch (error) {
    res.status(500).json({message:"server error"})
  }
}
module.exports={createJob,updateJob,getUpdateJob,findJob,deleteJob,allJobs}