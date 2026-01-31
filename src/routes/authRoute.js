import express from 'express';
import { login , logout } from '../controllers/authController.js';
const router = express.Router();
//router.post('/', getUserRecordByName); //login process
router.post('/login', login); 
router.post('/logout', logout);

router.get('/session-check',(req,res)=> {
    console.log('Session Data', req.session.username);
    res.json({session: req.session, sessionUser: req.session.username, "dummy": "dummyMsg"});

});
export default router;