
import URL from '../models/url.js';
import shortid from 'shortid';
async function handleGenerateNewShortURL(req,res){
    const body=req.body;
    if(!body.url){
return res.status(400).json({error:"Invalid URL"})  
    }
  const shortId=shortid();
  await URL.create({
    shortId:shortId ,
    redirectUrl:req.body.url,
    visitHistory:[],
    createdBy:req.user._id
})
const allUrls = await URL.find({ createdBy: req.user._id });
return res.render('home',
    {
        id:shortId,
        urls:allUrls,
        user:req.user
    }
)
//return res.json({id:shortId});
}
async function handleGetAnalytics(req,res){
    const shortId=req.params.shortId;
     const result=await URL.findOne({shortId});
     return res.json({totalClicks:result.visitHistory.length,
        analytics:result.visitHistory

});

}
export {handleGenerateNewShortURL, handleGetAnalytics};