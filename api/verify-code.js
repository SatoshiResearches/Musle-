const crypto=require('crypto');
const {cmd}=require('../lib/redis');const U=require('../lib/util');
module.exports=async(req,res)=>{
  if(req.method!=='POST')return U.json(res,405,{ok:false,error:'method'});
  if(!U.configOk())return U.json(res,500,{ok:false,error:'server'});
  const b=U.body(req),id=U.normId(b.id),code=String(b.code||'').replace(/\D/g,'');
  if(!id||code.length!==6)return U.json(res,400,{ok:false,error:'invalid_id'});
  const email=id+'@'+U.DOMAIN();
  try{
    const stored=await cmd('GET','code:'+email);
    if(!stored)return U.json(res,400,{ok:false,error:'expired'});
    const t=await cmd('INCR','try:'+email);if(t===1)await cmd('EXPIRE','try:'+email,U.TTL());
    if(t>U.MAXTRY()){await cmd('DEL','code:'+email);return U.json(res,429,{ok:false,error:'too_many'})}
    const a=Buffer.from(stored),c=Buffer.from(U.hashCode(email,code));
    if(a.length!==c.length||!crypto.timingSafeEqual(a,c))return U.json(res,400,{ok:false,error:'wrong',left:Math.max(0,U.MAXTRY()-t)});
    await cmd('DEL','code:'+email);await cmd('DEL','try:'+email);   // one-time use
    return U.json(res,200,{ok:true,key:process.env.CONTENT_KEY,days:U.SESSION_DAYS()});
  }catch(e){console.error(e.message);return U.json(res,500,{ok:false,error:'server'})}
};
