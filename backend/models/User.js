import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    name:{
        type:String,
        require:true
    },
    lastLogin:{
        type:Date,
        default:Date.now
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    resetPasswordToken: String,// This field will store the token for resetting the password
    resetPasswordExpiresAt: Date, // This field will store the expiration time for the reset password token
    verificationToken: String, // This field will store the verification token for email verification
    verificationTokenExpiresAt: Date // This field will store the expiration time for the verification token
},{timestamps:true})

export const User = mongoose.model('Email-verify',userSchema)
