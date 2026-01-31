import User from '../models/userModel.js'

function getAllUsers() {
    console.log("I am in user srvice");
    return User.find();
    //throw Error("Error from userServicd");
}

const getUserById = (id) => User.findById(id);

const getUserByEmail = (email) => User.findOne({ email: email });



 const  createUser = (data) => User.create(data);

const updateUser = (id, userData) => User.findByIdAndUpdate(id, userData, { new: true });

const patchUser = (id, userData) => User.findByIdAndUpdate(id, { $set: userData }, { new: true });
const deleteUser = (id) => User.findByIdAndDelete(id);

export default {
    getAllUsers, getUserById, getUserByEmail,
    createUser, updateUser, patchUser, deleteUser

}

