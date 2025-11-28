
const { applicantCreateToken } = require("../../middleware/applicantAuthMiddleware");
const sessionAuth = require("../../middleware/sessionAuth");
const { newApplicant } = require("../../model/applicant")
const bcrypt=require('bcrypt')
const multer=require('multer')


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage }) 
const applicantSignup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const newApplication = await newApplicant.create({
      username,
      email,
      password,
    });

    return res.status(201).json({
      success: true,
      message: "Signup successful",
      data: newApplication,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// const applicantLogin=async(req,res)=>{
//     try {
//         const{email,password}=req.body 
//         const applicant=await newApplicant.findOne({email})
//         if(!applicant){
//             return res.status(400).json("invalid credential")
//         }
//         const validPassword=await bcrypt.compare(password,applicant.password)
//         if(!validPassword){
//             return res.status(400).json("invalid credential")
//         }
//         const token=applicantCreateToken(applicant)
//         res.status(200).json({message:'new applicant create',token})
//     } catch (error) {
//         console.log(error);
        
//         res.status(500).json({message:"server error"})
//     }
// }

const applicantLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const applicant = await newApplicant.findOne({ email });
    if (!applicant)
      return res.status(400).json({ message: "Invalid credentials" });

    const validPassword = await bcrypt.compare(password, applicant.password);
    if (!validPassword)
      return res.status(400).json({ message: "Invalid credentials" });

    // ✅ Create session object
    const token=applicantCreateToken(applicant)
    res.status(200).json({
      message: "Applicant login successful",
      username:applicant.username,
      token
    });
  } catch (error) {
    console.error("Applicant Login Error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};


const updateApplicant = async (req, res) => {
  try {
    const { applicantId } = req.params;

    const updateData = { ...req.body };
    if (req.file) {
      updateData.resume = req.file.filename; // store uploaded file name
    }

    const updatedApplicant = await newApplicant.findByIdAndUpdate(
      applicantId,
      updateData,
      { new: true }
    );

    if (!updatedApplicant) {
      return res.status(404).json({ message: "Applicant not found" });
    }

    return res.status(200).json({ data: updatedApplicant });
  } catch (error) {
    console.error("Error updating applicant:", error);
    res.status(500).json({ message: "Server error" });
  }
};

 // ✅ Get applicant by ID (for profile view/edit)
const getUpdateApplicant = async (req, res) => {
  try {
    const { applicantId } = req.params;

    // ✅ find applicant by ID
    const applicant = await newApplicant.findById(applicantId);

    if (!applicant) {
      return res.status(404).json({ message: "Applicant not found" });
    }

    // ✅ return full applicant data
    res.status(200).json(applicant);
  } catch (error) {
    console.error("Error fetching applicant profile:", error);
    res.status(500).json({ message: "Server error" });
  }
};


const deleteApplicant=async(req,res)=>{
  try {
    const{id}=req.params 
   
    const deleteApplicant=await newApplicant.findByIdAndDelete(id)
    return res.status(200).json({data:deleteApplicant})
  } catch (error) {
    res.status(500).json({message:"server error"})
  }
}



const applicantLogout=(req,res)=>{
     req.session.destroy(() => {
    res.clearCookie("applicant_sid");
    return res.status(200).json({ message: "Applicant logged out successfully" });
  });
}
module.exports={applicantSignup,applicantLogin,updateApplicant,deleteApplicant,applicantLogout,getUpdateApplicant,upload}