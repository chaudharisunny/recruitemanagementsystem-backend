const mongoose=require('mongoose')

const applicationSchema=new mongoose.Schema({
    job:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Job"
    },
    applicant:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Applicant"
    },
    status:{
        type:String,
        enum:["hired","rejected","applied"],
        default:"applied"
    },
    appliedAt:{
        type:Date,
        default:Date.now
    }

},{timestamps:true})

const Application = mongoose.model('Application', applicationSchema);
module.exports = Application;
