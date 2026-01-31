import express from 'express';
import { getAllUsers, getUserById, getUserByEmail, createUser, updateUser, deleteUser, deleteUserWithoutAuth, countUser } from '../controllers/UserController.js';
import { verifyCreatePermission, verifyAdminOrSuperuser, verifyToken, verifySession } from '../middleware/authMiddleware.js';
import { validationResult } from 'express-validator';
import { validateUser } from '../middleware/validateInput.js';
import session from 'express-session';

const router = express.Router();
router.get('/', getAllUsers); //Token will not be checked - Authentication is not required
router.get('/secure-users', verifyToken, verifySession, getAllUsers); //Authentication is required
router.get('/count-user-v1', countUser); //without token for debugging
router.get('/count-user', verifyToken, countUser);
router.get('/email', getUserByEmail);
router.get('/:id', getUserById);

router.post(
    '/',
    validateUser,
    verifyCreatePermission, // Handles both token and no-token cases
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    },
    createUser);

router.post(
    '/admin',
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    },
    createUser); 
router.put('/:id', updateUser);
router.patch('/:id', updateUser);
router.delete('/:id', verifyToken, verifySession, deleteUser); //Needs authentication, and authorization
router.delete('/delete/:id', deleteUserWithoutAuth);
// router.delete('/:id', verifyToken, verifyAdminOrSuperuser, deleteUser);
export default router;
 