import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

function requestLogger(req,res,next){
    const date=new Date();
    const logFileName=date.toISOString().split('T')[0]+"-log.log";
    console.log(logFileName);
    const logData="\n Date:::::"+date+"Host"+req.host+", URL:"+req.url+
    ", Req Method"+req.method;
    console.log(logData);

    const filepath=fileURLToPath(import.meta.url);
    // console.log(" My RL filepath is  : ",filePath);
    const dirname=path.dirname(filepath);

    console.log("My RL filepath is:",dirname);
    const logfilepath= path.join(dirname,'../',logFileName);
    console.log(logfilepath);

    fs.appendFile(logfilepath,logData,(myFileErr)=>{
        if(myFileErr){
            console.error("Error occured in writing a log file",myFileErr);
        }
    });
    next();
}
export default requestLogger;