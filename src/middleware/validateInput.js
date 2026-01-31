import { body } from "express-validator";

const validateUser=[
    body('name')
    .trim()
    .notEmpty().withMessage('Name is required.')
    .isLength({min: 2}).withMessage("Name must be at least 2 characters")
    .escape(),
    body('email')
    .trim()
    .notEmpty().withMessage('Email is required . Please provide an email')
    .isEmail().withMessage('Invalid email format')
    .normalizeEmail()
    .escape(),
    body('role')
    .trim()
    .optional()
    .isIn(['user','admin', 'superuser']).withMessage('Role must be either user or admin')
    .escape()
];

export {validateUser};