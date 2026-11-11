const crypto=require('crypto');
exports.DOMAIN=()=>(process.env.ALLOWED_DOMAIN||'edu.nishiyamato.ed.jp').toLowerCase();
exports.TTL=()=>parseInt(process.env.CODE_TTL_SEC||'300',10);          // code lifetime: 5 minutes
exports.COOLDOWN=()=>parseInt(process.env.RESEND_COOLDOWN_SEC||'30',10);
exports.MAXTRY=()=>parseInt(process.env.MAX_TRIES||'5',10);
exports.SESSION_DAYS=()=>parseInt(process.env.SESSION_DAYS||'30',10);
exports.json=(res,status,obj)=>{res.statusCode=status;res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');res.end(JSON.stringify(obj))};
exports.body=req=>{const b=req.body;if(!b)return {};if(typeof b==='string'){try{return JSON.parse(b)}catch(e){return {}}}if(Buffer.isBuffer(b)){try{return JSON.parse(b.toString('utf8'))}catch(e){return {}}}return b};
exports.clientIp=req=>String((req.headers['x-forwarded-for']||req.headers['x-real-ip']||(req.socket&&req.socket.remoteAddress)||'unknown')).split(',')[0].trim();
// only the part before "@": letters, digits, ".", "_", "-"
exports.normId=v=>{const s=String(v==null?'':v).trim().toLowerCase();return /^[a-z0-9][a-z0-9._-]{0,63}$/.test(s)?s:null};
exports.hashCode=(email,code)=>crypto.createHmac('sha256',process.env.AUTH_SECRET||'').update(email+':'+code).digest('hex');
exports.configOk=()=>/^[0-9a-f]{64}$/i.test(process.env.CONTENT_KEY||'')&&(process.env.AUTH_SECRET||'').length>=16;
