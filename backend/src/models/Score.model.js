import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema(
    {
        candidateId:{
            type:mongoose.Schema.Types.ObjectId,
             ref:"Candidate"
        },
        JobId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Job"
        },
        Score:{
            type:Number
        },
        matchingSkills:{
            type:[String]
        }
    },
    {
        timestamps:true
    }
)

export default mongoose.model("Score",scoreSchema)