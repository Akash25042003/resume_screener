import mongoose, { Schema } from "mongoose";

const candidateSchema = new mongoose.Schema(
    {
        name:{
            type:String
        },
        resume_url:{
            type:String,
            required:true
        },
         candidate_info: {
      email: { type: String, default: null },
      phone: { type: String, default: null },
      linkedin: { type: String, default: null },
      github: { type: String, default: null },
      portfolio: { type: String, default: null },
      name: { type: String, default: null },
      job_title: { type: String, default: null },
      location: { type: String, default: null },
      years_of_experience: { type: Number, default: null },
    },
        jobId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Job"
        }
    },
    {
        timestamps:true
    }
)
export default mongoose.model("Candidate",candidateSchema)