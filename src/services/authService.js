import User from '../models/userModel.js'; // ES Module Syntax -Ecma Scripts
// const User=require('../models/userModel'); // CJS syntax - common javascript syntax
function getUserByName(email) {
    console.log("email: " + email);
    return User.findOne({ email: email }, {});
}

const getAllUsers = () => User.find(); //SQl Query -Select * from users

const getUserById = (id) => User.findById(id);
const getUserByEmail = (email) => User.findOne({ email: email });
const createUser = (userData) => User.create(userData);

export default {
    getUserByName, getAllUsers, getUserById, getUserByEmail, createUser
}