import { body, validationResult }  from 'express-validator';

export const schemeValidation = {
  password: {
    min: 6,
    max: 20,
    key: 'password',
    type: 'string',
  },
  email: {
    regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    type: 'string',
    key: 'email',

  },
  confirmPassword: {
    key: 'confirmPassword',
    type: 'string',
    min: 6,
    max: 20,
  },

}


export const validateUserDataLogin = () => {
  [
    body('email')
      .isEmail()
      .withMessage('Invalid email address'),

    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters')
  ],
   (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }

    next()
  }
}



// const express = require('express');
// const { body, validationResult } = require('express-validator');

// const app = express();
// app.use(express.json());

// app.post('/register',
  [
    body('email')
      .isEmail()
      .withMessage('Invalid email address'),

    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters')
  ],
  (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }

    res.json({ message: 'Registration successful' });
  }


// app.listen(3000);