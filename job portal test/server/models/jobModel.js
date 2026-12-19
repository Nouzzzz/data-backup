import mongoose from "mongoose";

const jobSchema = mongoose.Schema ({
 
    title: {
        type:String,
        required: true
    },
    description: {
        type:String,
        required: true
    }
    

})

const jobModel = mongoose.model('jobs', jobSchema)

export default jobModel