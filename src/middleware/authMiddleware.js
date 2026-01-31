//Filepath: src/middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import session from 'express-session';
dotenv.config();

const secret = process.env.TOKEN_SECRET;

const verifyToken = (req, res, next) => {
  // console.log();
  const authHeader = req.headers.authorization;
  console.log(authHeader);
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(403).json({ message: 'No token provided or malformed header' });
  }

  const token = authHeader.split(' ')[1];
  // const token = req.headers.authorization?.split(' ')[1]; // Bearer <token>
  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

  try {
    const decodedToken = jwt.verify(token, secret);
    console.log("Decoded Token:::: ", decodedToken)
    req.user = decodedToken; // optionally attach user
    next();
  } catch (err) {
    console.log("error in verifyToken"+err)
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

const verifyCreatePermission = (req, res, next) => {
  const newUserRole = req.body.role || 'user';

  // If no token provided
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    // Allow only ordinary user registration without token
    if (newUserRole === 'user') {
      return next();
    }
    return res.status(403).json({ message: 'Token required to create admin or superuser' });
  }

  // If token exists, verify it
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(403).json({ message: 'Malformed Authorization header' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, secret);
    req.user = decoded; // { id, email, role }
    console.log("decode token:", decoded);

    const loggedInRole = decoded.role;
    console.log(`loggedInRole: ${loggedInRole}, newUserRole: ${newUserRole}`);

    if (loggedInRole === 'admin') {
      return next(); // admin can create anyone
    }
    if (loggedInRole === 'superuser' && newUserRole === 'user') {
      return next(); // superuser can create user only
    }
    if (loggedInRole === 'user' && newUserRole === 'user') {
      return next(); // user can create another user
    }

    return res.status(403).json({ message: 'Permission denied' });
  } catch (err) {
    console.log(err);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// verifySession checks req.session.username, which depends on express-session’s cookie (sid) and store.
const verifySession = (req, res, next) => {
  console.log('req.session :: ', req.session);
  console.log('req.session.username:: ', req.session.username);
  if (req.session?.username) {
    next();
  } else {
    res.status(401).json({ message: 'Unauthorized. Session does not exist' });
  }
};


const verifyAdminOrSuperuser = (req, res, next) => {
  if(req.body.role== 'admin' || req.body.role== 'superuser'){
    // res.json({message:'You are authorized'});
    next();
  }
  else{
    res.json({message:'You are not authorized'});
  }
};

const verifyAdmin = (req, res, next) => {
  if(req.body.role== 'admin'){    
    next();
  }
  else{
    res.json({message:'You are not admin and you are not authorized'});
  }
};


export {verifyToken, verifyCreatePermission, verifySession, verifyAdminOrSuperuser, verifyAdmin};
 