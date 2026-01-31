import mongoose from 'mongoose';

const userSchema=new mongoose.Schema({
    name: {type: String,
        required: [true,'Name is required'],
        minlength: [2, 'Name mustbe at least 2 characters!!!'],
        maxlength: [50,'Name must be less than 50 Characters'],
        trim: true
    },
    email:{
        type: String,
        required: [true,'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/\S+@\S+\.\S+/, 'Email is invalid']
    },
    password: 
    {type: String,
        required: [true,'Password is required'],
        minlength: [6,'Password must be at least 6 characters']
    },
    role:{
        type: String,
        enum: ['user','superuser','admin'],
        default: 'user'
    }
    },{ timestamps:true});

const User=mongoose.model('user',userSchema);
export default User;