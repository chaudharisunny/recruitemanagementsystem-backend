const mongoose=require('mongoose')
const bcrypt=require('bcrypt')
const userSchema=new mongoose.Schema({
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
        enum:["admin","recruiter","applicant"], 
        default:"applicant"
    }

},{timestamps:true})

userSchema.pre('save',async function(next){
    if(!this.isModified('password'))return next();

    try {
        const saltRounds=10;
        this.password=await bcrypt.hash(this.password,saltRounds);
        next()
    } catch (error) {
        next(error)
    }
})

userSchema.methods.comparePassword=async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password)
}
const newUser=mongoose.model('Admin',userSchema)
module.exports={newUser}

