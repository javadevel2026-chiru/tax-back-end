import authService from '../services/authService.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();



export async function login(req, res) {
  try {
    console.log("I am in authController - login");
    const result = await authService.getUserByEmail(req.body.email);
    console.log("Result:", result);

    if (!result) {
      return res.status(400).json({ error: 'Invalid email' });
    }

    const passwordMatch = await bcrypt.compare(req.body.password, result.password);
    if (!passwordMatch) {
      return res.status(400).json({ error: 'Invalid password' });
    }

    const payload = {
      userId: result._id,
      role: result.role,
      email: result.email
    };

    const token = jwt.sign(payload, process.env.TOKEN_SECRET, {
      expiresIn: process.env.EXPIRES_IN || '1h'
    });

    // Regenerate to prevent session fixation and get a fresh session
    req.session.regenerate((err) => {
      if (err) {
        console.error('Session regenerate error:', err);
        return res.status(500).json({ message: 'Could not start a session' });
      }

      req.session.username = result.email.split('@')[0];
      req.session.userId = String(result._id);
      req.session.role = result.role;

      // Explicitly save the session to the store before responding
      req.session.save((saveErr) => {
        if (saveErr) {
          console.error('Session save error:', saveErr);
          return res.status(500).json({ message: 'Could not persist session' });
        }

        // Optional: remove custom debug cookie; use only session cookie
        // res.cookie('my_cookie_email', result.email, { httpOnly: true, maxAge: 60 * 60 * 1000 });

        console.log('session after login:', req.session);
        return res.status(200).json({
          success: 'Login successful',
          session: req.session.username,
          token,
          role: result.role,
          email: result.email
        });
      });
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).send({ message: err.message });
  }
}



export async function loginOLD(req, res) {
    try {
        console.log("I am in authController - login")
        const result = await authService.getUserByEmail(req.body.email);
        console.log("Result:", result);
        if (!result) {
            res.status(400).json({ error: 'Invalid email' });
        }        
        const passwordMatch = await bcrypt.compare(req.body.password, result.password);
        if (passwordMatch) {
            // The payload contains the claims (user data) you want to include in the token
            const payload = {
                userId: result._id,
                role: result.role,
                email: result.email
            };
            // Options for signing the token, such as expiration time
            const signOptions = {
                expiresIn: process.env.EXPIRES_IN, // Token expires in 1 hour
                // algorithm: "HS256" // Default algorithm is HMAC SHA256
            };
            // Generate the token
            const token = jwt.sign(payload, process.env.TOKEN_SECRET, signOptions);
            req.session.username = req.body.email.split('@')[0]; //To create a session
            console.log('email:', req.body.email);
            res.cookie('my_cookie_email', req.body.email, { httpOnly: true, maxAge: 60*60*1000 } ); 
            //XSS attack
            // httpOnly: false - accessible via client-side script - for dev and testing purpose only
            // res.cookie('my-cookie-email', ...) //is not the session cookie. It’s just a separate cookie you set.
            // verifySession checks req.session.username, which depends on express-session’s cookie (sid) and store.
            res.status(200).json({ success: 'Login successful', session: req.session.username, 'token': token, role: result.role, email: result.email });
        } else {
            res.status(400).json({ error: 'Invalid password' });
        }
    }
    catch (err) {
        console.log(err.message);
        res.status(500).send({ message: err.message });
    }
}


export async function logout(req, res){
  console.log("I am in logout", req.session);
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send('Logout failed');
    }
    res.clearCookie('cookie-username');  
    res.clearCookie('sid');    
    res.json({ message: 'Logged out successfully' });
  });
}