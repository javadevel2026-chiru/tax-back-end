// config/sessionConfig.js
import session from 'express-session';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import MongoStore from 'connect-mongo';

dotenv.config();

export const configureSession = (app) => {
  app.use(cookieParser());

  app.use(session({
    name: 'sid', // session cookie name
    secret: process.env.SESSION_SECRET || 'dev_seesion_secret_123456', // not the JWT secret; separate
    resave: false,
    saveUninitialized: false, // <- better; save only when you set data
    // saveUninitialized: true,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI, // e.g. mongodb://localhost:27017/yourdb
      ttl: 60 * 60, // 1 hour
    }),
    cookie: {
      maxAge: 60 * 60 * 1000, // 1 hour
      httpOnly: true,
      // If Angular and API are on different origins, use sameSite: 'none' and secure: true with HTTPS.
      // On localhost HTTP, you can temporarily use sameSite: 'lax', secure: false.

      // sameSite: 'none', // 'lax' for same-origin dev; 'none' for cross-site
      // secure: true, // must be true when sameSite:'none' on HTTPS; for localhost dev you can temporarily set false
      sameSite: 'lax', // basic CSRF protection
      secure: false,
    },
  }));
};