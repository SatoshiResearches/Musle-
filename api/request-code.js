const crypto=require('crypto');
const {cmd}=require('../lib/redis');const {sendMail}=require('../lib/mail');
const U=require('../lib/util');
module.exports=async(req,res)=>{
  if(req.method!=='POST')return U.json(res,405,{ok:false,error:'method'});
  if(!U.configOk())return U.json(res,500,{ok:false,error:'server'});
  const id=U.normId(U.body(req).id);
  if(!id)return U.json(res,400,{ok:false,error:'invalid_id'});
  const email=id+'@'+U.DOMAIN();
  try{
    // per-IP limit: 30 requests / hour
    const ip=U.clientIp(req);const ipN=await cmd('INCR','rl:ip:'+ip);if(ipN===1)await cmd('EXPIRE','rl:ip:'+ip,3600);
    if(ipN>30)return U.json(res,429,{ok:false,error:'rate_limit'});
    // per-address cooldown (30 s) and limit (6 mails / hour)
    const cool=await cmd('SET','cool:'+email,'1','NX','EX',U.COOLDOWN());
    if(cool!=='OK')return U.json(res,429,{ok:false,error:'cooldown'});
    const n=await cmd('INCR','rl:em:'+email);if(n===1)await cmd('EXPIRE','rl:em:'+email,3600);
    if(n>6)return U.json(res,429,{ok:false,error:'rate_limit'});
    const code=String(crypto.randomInt(0,1000000)).padStart(6,'0');
    await cmd('SET','code:'+email,U.hashCode(email,code),'EX',U.TTL());
    await cmd('DEL','try:'+email);
    try{await sendMail(email,code)}catch(e){await cmd('DEL','code:'+email);console.error('mail failed:',e.message);return U.json(res,502,{ok:false,error:'send_failed'})}
    return U.json(res,200,{ok:true,ttl:U.TTL(),cooldown:U.COOLDOWN()});
  }catch(e){console.error(e.message);return U.json(res,500,{ok:false,error:'server'})}
};
