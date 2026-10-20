import mongoose,{Schema} from "mongoose";
import bcrypt from "bcryptjs";
const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["admin", "user"],
        default:"user"
    },
    address:{
        type:String,
        default:""
    }
},{timestamps:true});
userSchema.pre("save",async function(){
    if(!this.isModified("password")) return;
    const salt = await bcrypt.genSalt(10);
    this.password=await bcrypt.hash(this.password,salt);
});
export const User=mongoose.model("User",userSchema);

