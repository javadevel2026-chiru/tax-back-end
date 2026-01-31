import userService from '../services/userService.js';
import { logout } from './authController.js';
import bcrypt from 'bcrypt';

export async function getAllUsers(req, res) {
  // throw Error("Custom Error occurred in getAllUserRecords");
  try {
    // console.log(req);
    const result = await userService.getAllUsers();
    res.send(result);
  }
  catch (err) {
    console.log(err.message);
    next(err);
    // res.send({message: err.message});
  }
}

export async function getUserById(req, res) {
  try {
    const result = await userService.getUserById(req.params.id);
    res.send(result);
  }
  catch (err) {
    console.log(err.message);
    next(err);
    // res.send({message: err.message});
  }
}

export async function getUserByEmail(req, res) {
  try {
    const result = await userService.getUserByEmail(req.body.email);
    res.send(result);
  }
  catch (err) {
    console.log(err.message);
    next(err);
    // res.send({message: err.message});
  }
}

export async function createUser(req, res) {
  try {
    const userFound = await userService.getUserByEmail(req.body.email);
    if (userFound) return res.status(404).json({ message: 'Email Id is already taken' });

    const input = req.body;
    const salt = await bcrypt.genSalt(10);
    input.password = await bcrypt.hash(input.password, salt);
    const result = await userService.createUser(input);
    res.status(201).send(result);
  }
  catch (err) {
    console.log(err.message);
    res.status(400).send({ message: err.message });
  }
}

export async function updateUser(req, res) {
  try {
    const updatedUser = await userService.updateUser(req.params.id, req.body);
    if (!updatedUser) return res.status(404).json({ message: 'User not found' });
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export async function patchUser(req, res) {
  try {
    const patchedUser = await userService.patchUser(req.params.id, req.body);
    if (!patchedUser) return res.status(404).json({ message: 'User not found' });
    res.json(patchedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


export async function deleteUserWithoutAuth(req, res) {
  try {
    const userToDelete = await userService.getUserById(req.params.id);
    console.log(userToDelete);
    if (!userToDelete) return res.status(404).json({ message: 'User not found' });
    await userService.deleteUser(req.params.id);
    return res.json({ message: 'User deleted successfully', "deletedId": userToDelete._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


//Role based access
//Only admin, superuser can delete the users
// any user can delete himself/herself - WIP
export async function deleteUser(req, res) {
  try {
    // const loggedInRole = req.user.role; 
    console.log('I am in userController-> deleteUser');
    console.log('req.session ::',req.session);
    // const loggedInRole = req.body.role;
    const loggedInRole = req.session.role;
    console.log('loggedInRole::',loggedInRole);
    const userToDelete = await userService.getUserById(req.params.id);
    if (!userToDelete) return res.status(404).json({ message: 'User not found' });

    // Role-based checks
    else if (loggedInRole === 'admin') {
      await userService.deleteUser(req.params.id);
      return res.json({ message: 'User deleted successfully', "deletedId": userToDelete._id });
    }

    else if (loggedInRole === 'superuser' && userToDelete.role === 'user') {
      await userService.deleteUser(req.params.id);
      return res.json({ message: 'User deleted successfully', "deletedId": userToDelete._id });
    }

    //  console.log('req.session.userIds::', req.session.userId , ",,, userToDelete._id:::", userToDelete._id);
    else if (loggedInRole === 'superuser' && req.session.userId == userToDelete._id) {
      console.log('superuser is deleting himself');

      await userService.deleteUser(req.params.id);
      //We have to destroy the session

      logout(req, res);
      // return res.json({ message: 'User deleted successfully', "deletedId": userToDelete._id });
    }
    else{
      return res.status(403).json({ message: 'Permission denied' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


export async function countUser(req, res) {
  console.log("UserController.js file, countUser function")
  try {
    const countUser = await userService.countUser();
    console.log("countUser:", countUser);
    if (!countUser) return res.status(404).json({ message: 'No User' });
    return res.json({ 'Total Users': countUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
 