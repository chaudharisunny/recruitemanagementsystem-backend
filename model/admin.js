const mongoose=require('mongoose')
const bcrypt=require('bcrypt')
const adminSchema=new mongoose.Schema({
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
        default:"admin"
    }

},{timestamps:true})

adminSchema.pre('save',async function(next){
    if(!this.isModified('password'))return next();

    try {
        const saltRounds=10;
        this.password=await bcrypt.hash(this.password,saltRounds);
        next()
    } catch (error) {
        next(error)
    }
})

adminSchema.methods.comparePassword=async function(candidatePassword){
    return await bcrypt.compare(candidatePassword,this.password)
}
const newadmin=mongoose.model('Admin',adminSchema)
module.exports={newadmin}

