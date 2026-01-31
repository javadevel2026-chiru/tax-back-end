//src/middleware/requestLogger.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

function errorLogger(err, req, res, next) {
    const date = new Date();
    const logFileName = date.toISOString().split('T')[0] + "-error-log.log";

    const logData = "\nDate:::::" + date + ",Err Message:" + err.message;
    // console.log(logData); 
    const filepath = fileURLToPath(import.meta.url);
    // console.log("My  RL filepath is:", filepath);
    const dirname = path.dirname(filepath);


    const logDir = path.join(dirname, "..", "logs", "errorlogs"); //Need to keep logs inside /logs folder
    if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
    }
    const logFilePath = path.join(logDir, logFileName);
    console.log(logFilePath);

    // const logfilepath = path.join(dirname, "../", logFileName); //Need to keep logs inside /logs folder
    console.log(logFilePath);
    // fs.appendFile(logfilepath, logData, ()=>true);
    fs.appendFile(logFilePath, logData, (myFileErr) => {
        if (myFileErr) {
            console.error("Error occurred in writing a log file", myFileErr);
        }
    });
    next();
}
export default errorLogger;