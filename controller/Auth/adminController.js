const bcrypt=require('bcrypt')
const mongoose=require('mongoose')
const { newadmin } = require('../../model/admin')
const { adminCreateToken } = require('../../middleware/adminAuthMiddleware')

const adminSignup=async(req,res)=>{
    try {
        const{username,email,password}=req.body 
        if(!username || !email || !password){
            return res.status(400).json("all fields are required")
        }
        const createRecruiter=await newadmin.create({username,email,password})
        res.status(201).json({data:createRecruiter})
    } catch (error) {
        console.log(error)
        res.status(500).json({error:"server error"})
    }
}

// const adminLogin=async(req,res)=>{
//     try {
//     const{email,password}=req.body
//     if(!email || !password){
//         return res.status(400).json({error:"all fields are required"})
//     }
//     const admin=await newadmin.findOne({email})
//     if(!admin){
//         return res.status(400).json({error:"invalid credential"})
//     }
//     const validPassword=await bcrypt.compare(password, admin.password)
//     if(!validPassword){
//         return res.status(402).json({error:"invalid credential"})
//     }
//         const token=adminCreateToken(admin)
//     return res.status(200).json({message:"login successfully",token})
//     } catch (error) {
//         console.log(error);
        
//         res.status(500).json({error:"server error"})
//     }
        
// }

const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const admin = await newadmin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const validPassword = await bcrypt.compare(password, admin.password);
    if (!validPassword) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = adminCreateToken(admin);

    return res.status(200).json({
      message: "Login successful",
      role: "admin",
      token,
      admin: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
      }
    });

  } catch (error) {
    console.log("Admin Login Error:", error);
    res.status(500).json({ error: "Server error" });
  }
};



const adminEditProfile=async(req,res)=>{
    try {
        const{id}=req.params

        if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid recruiter ID" });
        }
        const updateProfile=await newadmin.findByIdAndUpdate(id,req.body,{new:true})
       return res.status(201).json({data:updateProfile})
    } catch (error) {
        console.log(error)
        res.status(500).json({error:'server error'})
    }
}

const adminLogout=(req,res)=>{
    req.session.destroy(() => {
    res.clearCookie("admin_sid");
    return res.status(200).json({ message: "Admin logged out successfully" });
  });
}
module.exports={adminSignup,adminLogin,adminEditProfile,adminLogout}