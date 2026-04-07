import express from 'express';
import urlRoute from './routes/url.js';
import connectToMongoDb from './connect.js';
import URL from './models/url.js';

import path from 'path';
import staticRoute from './routes/staticRouter.js';
import userRoute from './routes/user.js';
import cookieParser from 'cookie-parser';
//import { restrictToLoggedinUserOnly,checkAuth } from './middlewares/auth.js';
import {checkForAuthentication,restrictTo} from './middlewares/auth.js';



const app=express();
const PORT=8001;
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
//server side rendering
app.set('view engine','ejs');
app.set('views',path.resolve('./views'));
app.use(express.static(path.resolve('./public')));

// app.get('/test',async(req,res)=>{
//     const allUrls=await URL.find({});
//     res.render('home',{
//       urls:allUrls,
//       //name:"Ayush"
//     });
//     // return res.end(`
//     //     <html>
//     //     <head> </head>
//     //     <body>
//     //     <ol>
//     //     ${allUrls.map(url=>`<li>${url.shortId}-${url.redirectUrl}-${url.visitHistory.length} visits</li>`).join("")}
//     //     </ol>
//     //      </body>
//     //     </html>
//     //     `)
// });

app.use(checkForAuthentication);
app.use("/url",restrictTo(['NORMAL','ADMIN']),urlRoute);
app.use("/user",userRoute);
app.use("/",staticRoute);

app.get('/url/:shortId', async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    },
    { new: true }
  );

  if (!entry) {
    return res.status(404).send('URL not found');
  }

  res.redirect(entry.redirectUrl);
});


connectToMongoDb("mongodb://localhost:27017/shorturl").then(()=>console.log("MongoDB connected"));
app.listen(PORT,()=>console.log(` Server running at http://localhost:${PORT}`));    
