const mongoose=require('mongoose')
const bcrypt=require('bcrypt')
const recruiterSchema=new mongoose.Schema({
    username:{
        type:String,
        require:true
    },
    email:{
        type:String,
        unique:true,
        require:true
    },
    password:{
        type:String,
        require:true
    },
    role:{
        type:String,
        default:"recruiter"
       
    },
    bio:{
        type:String,
        default:''
    },
    designation:{
        type:String 
    },
    companyName: { 
        type: String 
    },
    companyWebsite: { 
        type: String 
    } 

},{timestamps:true})

recruiterSchema.pre('save',async function(next){
    if(!this.isModified('password'))return next();

    try {
        const saltRounds=10;
        this.password=await bcrypt.hash(this.password,saltRounds);
        next()
    } catch (error) {
        next(error)
    }
})

recruiterSchema.methods.comparePassword=async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password)
}
const newRecruiter=mongoose.model('Recruiter',recruiterSchema)
module.exports={newRecruiter}

