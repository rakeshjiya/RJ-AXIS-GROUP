// Vercel serverless handler; shares the same validated OpenAI implementation.
import { answerChat, publicError, safeOrigin } from '../server/chat.js';

const visitors=new Map();
function limited(req) {
  // Best-effort per-instance limit. Configure durable edge/WAF limiting for production traffic.
  const ip=String(req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress||'unknown').split(',')[0].trim();
  const now=Date.now();
  for(const [key,item] of visitors)if(item.expires<=now)visitors.delete(key);
  if(visitors.size>10000)return true;
  const entry=visitors.get(ip)||{count:0,expires:now+60_000};
  entry.count+=1;visitors.set(ip,entry);return entry.count>12;
}
export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed.'});}
  if(!safeOrigin(req))return res.status(403).json({error:'Please use AKSHA directly from the RJ Axis Group website.'});
  if(limited(req))return res.status(429).json({error:'Too many messages. Please wait a minute and try again.'});
  let body=req.body;
  try{
    if(typeof body==='string'){if(Buffer.byteLength(body)>32768)return res.status(413).json({error:'Your message is too large.'});body=JSON.parse(body);}
    if(Buffer.byteLength(JSON.stringify(body||{}))>32768)return res.status(413).json({error:'Your message is too large.'});
  }catch{return res.status(400).json({error:'Invalid request.'});}
  try{return res.status(200).json(await answerChat(body));}catch(error){const result=publicError(error);return res.status(result.status).json(result.body);}
}
