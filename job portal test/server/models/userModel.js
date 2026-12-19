import mongoose from "mongoose";

const UserSchema = mongoose.Schema ({
    username: {
        type:String,
        required: true,
        unique: true
    },
    email: {
        type:String,
        required: true,
        unique: true
    },
    password: {
        type:String,
        required: true,
        },

    role:{
            type:String,
            enum:["employeer","job_seeker"]
        }
})

const userModel = mongoose.model('users',UserSchema)

export default userModel