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

    res.status(200).json({
      data: jobs,
      total: totalJobs,
      page: Number(page),
      totalPages: Math.ceil(totalJobs / limit),
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};


module.exports={allJobs}