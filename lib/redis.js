// Minimal Upstash Redis REST client (no npm dependency). Works with the Upstash integration of Vercel.
exports.cmd=async(...args)=>{
  const url=process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL;
  const token=process.env.UPSTASH_REDIS_REST_TOKEN||process.env.KV_REST_API_TOKEN;
  if(!url||!token)throw new Error('redis_not_configured');
  const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(args)});
  const j=await r.json();if(j.error)throw new Error('redis: '+j.error);return j.result};
