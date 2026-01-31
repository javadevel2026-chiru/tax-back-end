import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectMongoDatabase from './config/db.js';

import { configureSession } from'./config/sessionConfig.js';


import taxRouter from './routes/taxRoute.js'
import userRouter from './routes/UserRoute.js';
import authRouter from './routes/authRoute.js';

import cors from 'cors';
import requestLogger from './middleware/requestLogger.js';
import errorLogger from './middleware/errorLogger.js';
// import requestLogger from './middleware/requestLogger.js';
import limiter from './middleware/rateLimiter.js';

dotenv.config();
const PORT = process.env.PORT || 4001;
// const PORT = 5000;
console.log("Port number", PORT);

connectMongoDatabase();

const app = express();

// app.use(cors());

app.use(cors({
  origin: ['http://localhost:4200'],
  credentials: true, // <-- REQUIRED to allow cookies to be sent
}));

// Apply the rate limiting middleware to all requests.
app.use(limiter);

app.use(express.json());//To access req.body data
//In the older version of nodejs, we need to use body-parser
configureSession(app);

app.use(requestLogger);

app.use((req, res, next) => {
  console.log("First Middleware");
  next();
});
app.use((req, res, next) => next());

//Routing
// app.get('/api/tax', (req,res)=> {
//   res.send('I am in API/TAX');
// });
app.use('/api/tax/', taxRouter);
app.use('/api/user/', userRouter);
app.use('/api/auth/', authRouter);

app.get('/', (req, res) => {  // localhost:5000/ //root route
  // res.send("Correct response");
  // res.send("Finished");  //Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client

  // res.write("Correct response one");
  // res.write("Correct response two");
  // res.end("Finished"); 

  // res.send("<h1>Welcome</h1><p>Thanks</p>");

  res.json({ msg: "Completed successfully", data: ["ele", "ele2"] });

  console.log("Get function");
});
app.get('/second', async(req, res) => {
  console.log("Second get request");

  const data = await res.status(203).send("Second get request");
  console.log(data);
});
app.get('/second', (req, res) => {
  console.log("This will not be executed");
  res.status(203).send("This will not be executed");
});

app.get('/stream', async (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  res.write('Step 1...\n');
  await new Promise(r => setTimeout(r, 1000));

  res.write('Step 2...\n');
  await new Promise(r => setTimeout(r, 1000));

  res.end('Done!\n');
});

//http://localhost:4000/custom/error/occur
app.get('/custom/error/occur', (req,res)=>{
  throw new Error("Error occurred because of ");
});

app.get('/:id', (req, res) => {
  console.log("Third Method");
  res.status(200).send("Third Method");
});

app.get("/html/output", (req, res) => {
  // const filepath = fileURLToPath(import.meta.url);
  // console.log("My filepath is:", filepath);
  // const dirname = path.dirname(filepath);
  // console.log("My dir is:", dirname);

  // res.end("<h1>Welcome</h1><p>para1</p>");
  // res.sendFile(path.join(dirname, 'myhtml.html'));
  res.sendFile('C:\\Projects\\nodejsProjects\\tax-backend\\src\\myhtml.html');
});

//http://localhost:5000/Regular/456?key1=vv  v&key2=vv
app.get('/:cat/:subcat', (req, res) => {
  const { subcat, cat } = req.params;
  console.log("Query string data: ", req.query);
  console.log(typeof req.params);
  console.log(typeof req.params.cat);
  console.log(typeof req.params.subcat);
  console.log(typeof 656);
  console.log("Fourth Method:::::::" + cat);
  console.log(req.body);
  let finalResponse = "Fourth Method." + " Category is: " + cat + ", Sub category is: " + subcat;
  finalResponse += ", Req.body data:" + req.body.name + "->" + req.body.mobileNumber;
  finalResponse += ", Query string data: " + req.query.key1 + ", Key2: " + req.query.key2;
  res.status(200).send(finalResponse);
});



app.use(errorLogger);

export default app;

//start server
// app.listen(PORT, () => {
//   console.log("localhost is running on " + PORT);
// });

// export default app;