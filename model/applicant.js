const mongoose=require('mongoose')
const bcrypt=require('bcrypt')
const applicantSchema=new mongoose.Schema({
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
        default:"applicant"
    },
    bio:{
        type:String,
        default:''
    },
    graduation:{
        type:String,
    },
    company:{
        type:String,
    },
    profession:{
        type:String,
    },
    experience:{
        type:Number,
        default:0 
    },
    skills: { 
        type: [String],
        default: [] 
    },
    resume:{
        type:String
    }

},{timestamps:true})

applicantSchema.pre('save',async function(next){
    if(!this.isModified('password'))return next();

    try {
        const saltRounds=10;
        this.password=await bcrypt.hash(this.password,saltRounds);
        next()
    } catch (error) {
        next(error)
    }
})

applicantSchema.methods.comparePassword=async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password)
}
const newApplicant=mongoose.model('Applicant',applicantSchema)
module.exports={newApplicant}

