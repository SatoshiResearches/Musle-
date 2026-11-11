// Sends the verification mail. MAIL_PROVIDER = "resend" (needs your own domain) or "smtp" (e.g. Gmail app password).
const TTL_MIN=()=>Math.round(parseInt(process.env.CODE_TTL_SEC||'300',10)/60);
exports.sendMail=async(to,code)=>{
  const subject='【Muscle英単語】認証コード '+code;
  const text=['Muscle英単語の認証コードです。','','    '+code,'','このコードは'+TTL_MIN()+'分間だけ有効です。','心当たりがない場合は、このメールを無視してください。'].join('\n');
  const html='<div style="font-family:sans-serif;line-height:1.7;color:#20231F"><p>Muscle英単語の認証コードです。</p><p style="font-size:32px;font-weight:800;letter-spacing:.3em;margin:16px 0">'+code+'</p><p style="color:#666;font-size:13px">このコードは'+TTL_MIN()+'分間だけ有効です。心当たりがない場合は、このメールを無視してください。</p></div>';
  const from=process.env.MAIL_FROM||'Muscle英単語 <onboarding@resend.dev>';
  if((process.env.MAIL_PROVIDER||'resend').toLowerCase()==='smtp'){
    const nodemailer=require('nodemailer');
    const t=nodemailer.createTransport({host:process.env.SMTP_HOST||'smtp.gmail.com',port:parseInt(process.env.SMTP_PORT||'465',10),secure:(process.env.SMTP_PORT||'465')==='465',auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}});
    await t.sendMail({from:process.env.MAIL_FROM||process.env.SMTP_USER,to,subject,text,html});return}
  const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],subject,text,html})});
  if(!r.ok)throw new Error('resend '+r.status+' '+(await r.text()).slice(0,200));
};
