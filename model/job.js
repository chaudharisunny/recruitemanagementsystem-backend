const mongoose=require('mongoose')
const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  recruiter: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Recruiter", 
    required: true 
  },
  description: { type: String, required: true },
  location: { type: String, required: true },
  jobType: {
    type: String,
    enum: ["full-time", "part-time", "internship", "contract", "remote"],
    default: "full-time",
  },
  salary: { type: String, required: true },
  skills: { type: [String], default: [] }
}, { timestamps: true });

const newJob = mongoose.model("Job", jobSchema);
module.exports = { newJob };
