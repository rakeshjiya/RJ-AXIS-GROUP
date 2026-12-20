import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { resolve } from 'node:path';
import { answerChat, publicError, safeOrigin } from './chat.js';

const app=express();
const port=Number(process.env.PORT)||3001;
app.disable('x-powered-by');
app.use(helmet({contentSecurityPolicy:{directives:{defaultSrc:["'self'"],scriptSrc:["'self'"],styleSrc:["'self'","'unsafe-inline'","https://fonts.googleapis.com"],fontSrc:["'self'","https://fonts.gstatic.com"],imgSrc:["'self'","data:"],connectSrc:["'self'"]}},crossOriginEmbedderPolicy:false}));
app.use('/api', (req,res,next)=>{res.set('Cache-Control','no-store');next();});
app.get('/api/health', (_req,res)=>res.json({status:'ok',akshaConfigured:Boolean(process.env.OPENAI_API_KEY)}));
app.use('/api/chat',rateLimit({windowMs:60_000,limit:12,standardHeaders:'draft-7',legacyHeaders:false,message:{error:'Too many messages. Please wait a minute and try again.'}}));
app.post('/api/chat',express.json({limit:'32kb'}),async(req,res)=>{
  if(!safeOrigin(req))return res.status(403).json({error:'Please use AKSHA directly from the RJ Axis Group website.'});
  try{return res.json(await answerChat(req.body));}catch(error){const result=publicError(error);return res.status(result.status).json(result.body);}
});
app.use('/api',(req,res)=>res.status(404).json({error:'API endpoint not found.'}));
app.use(express.static(resolve('dist')));
app.get('/',(req,res)=>res.sendFile(resolve('dist/index.html')));
app.use((err,req,res,next)=>{
  if(res.headersSent)return next(err);
  if(err.type==='entity.too.large')return res.status(413).json({error:'Your message is too large.'});
  if(err instanceof SyntaxError)return res.status(400).json({error:'Invalid request.'});
  return res.status(500).json({error:'Something went wrong.'});
});
app.listen(port,()=>console.log(`RJ Axis API running on http://localhost:${port}. AKSHA: ${process.env.OPENAI_API_KEY?'configured':'add OPENAI_API_KEY to .env'}`));
