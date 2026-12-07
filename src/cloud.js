import * as SecureStore from 'expo-secure-store';
const url=(process.env.EXPO_PUBLIC_SUPABASE_URL||'').replace(/\/$/,'');
const key=process.env.EXPO_PUBLIC_SUPABASE_KEY||'';
const PREFIX='wc5.cloud.';
export const configured=/^https:\/\/[^/]+$/.test(url)&&!url.includes('YOUR_PROJECT')&&key.startsWith('sb_publishable_');
class CloudError extends Error{constructor(message,status=0,code=''){super(message);this.status=status;this.code=code;}}
async function request(path,{method='GET',body,token}={}){
 if(!configured)throw new CloudError('Dịch vụ tài khoản chưa sẵn sàng. Vui lòng thử lại sau.',503,'config');
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);
 try{const res=await fetch(url+path,{method,headers:{apikey:key,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)}),signal:controller.signal});const raw=await res.text();let data;try{data=raw?JSON.parse(raw):null;}catch{data=null;}
 if(!res.ok)throw new CloudError('Không thể kết nối dịch vụ.',res.status,data?.error_code||data?.code||'');return data;
 }catch(e){if(e instanceof CloudError)throw e;throw new CloudError('Không có kết nối. Vui lòng thử lại.',0,'network');}finally{clearTimeout(timer);}
}
let session=null,refreshing=null;
async function saveSession(s){if(!s?.access_token||!s?.refresh_token||!s?.user?.id)throw new CloudError('Vui lòng xác nhận email rồi đăng nhập.',400,'confirmation');
 const meta={uid:s.user.id,expires:Date.now()+Math.max(0,(s.expires_in||3600)-45)*1000};
 await SecureStore.setItemAsync(PREFIX+'refresh',s.refresh_token);await SecureStore.setItemAsync(PREFIX+'meta',JSON.stringify(meta));session={...meta,access:s.access_token,refresh:s.refresh_token,user:s.user};return session;}
export async function authenticate(mode,name,email,password){email=email.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(email)||password.length<6||(mode==='register'&&!name.trim()))throw Error('Kiểm tra tên, email và mật khẩu (ít nhất 6 ký tự).');
 try{const s=await request(mode==='register'?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{method:'POST',body:{email,password,...(mode==='register'?{data:{name:name.trim()}}:{})}});
 if(!s?.access_token){if(mode==='register'&&Array.isArray(s?.user?.identities)&&s.user.identities.length===0)throw new CloudError('Hãy đăng nhập nếu bạn đã có tài khoản, hoặc xác nhận email nếu đang chờ.',400,'signup_recover');throw new CloudError('Vui lòng kiểm tra email xác nhận, sau đó đăng nhập.',400,'confirmation');}return await saveSession(s);
 }catch(e){if(e.code==='email_not_confirmed')throw new CloudError('Vui lòng xác nhận email trước khi đăng nhập.',400,'confirmation');if(['confirmation','network','config','signup_recover'].includes(e.code))throw e;
 if(mode==='register'&&['user_already_exists','email_exists','user_already_registered'].includes(e.code))throw new CloudError('Hãy đăng nhập nếu bạn đã có tài khoản, hoặc xác nhận email nếu đang chờ.',400,'signup_recover');
 if(['email_address_not_authorized','over_email_send_rate_limit','email_provider_disabled'].includes(e.code)&&mode==='register')throw new CloudError('Chưa thể gửi thư xác nhận. Thử đăng nhập nếu đã đăng ký, hoặc gửi lại mã khi dịch vụ email khả dụng.',e.status,'signup_recover');
 if(e.status===429)throw Error('Bạn đã thử quá nhiều lần. Vui lòng thử lại sau.');if(e.status>=500)throw Error('Dịch vụ tài khoản đang bận. Vui lòng thử lại.');throw Error(mode==='register'?'Không thể tạo tài khoản. Kiểm tra email hoặc đăng nhập nếu đã có tài khoản.':'Email hoặc mật khẩu chưa đúng.');}}
export async function cachedSession(){const raw=await SecureStore.getItemAsync(PREFIX+'meta');const refresh=await SecureStore.getItemAsync(PREFIX+'refresh');if(!raw||!refresh)return null;try{const meta=JSON.parse(raw);session={...meta,refresh,access:null};return session;}catch{return null;}}
export async function token(uid){if(!session||session.uid!==uid)throw new CloudError('Vui lòng đăng nhập lại.',401,'session');if(session.access&&session.expires>Date.now())return session.access;if(!refreshing){refreshing=(async()=>{const prev=session;const s=await request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:prev.refresh}});if(session!==prev||s?.user?.id!==uid)throw new CloudError('Phiên đăng nhập đã thay đổi.',401,'session');return (await saveSession(s)).access;})().finally(()=>{refreshing=null;});}return refreshing;}
async function authorized(uid,path,opts={}){const access=await token(uid);try{return await request(path,{...opts,token:access});}catch(e){if(e.status!==401)throw e;if(session?.uid===uid&&session.access===access)session.expires=0;return request(path,{...opts,token:await token(uid)});}}
export const push=(uid,events)=>authorized(uid,'/rest/v1/rpc/wordcraft_push',{method:'POST',body:{p_events:events}});
export const pull=(uid,after)=>authorized(uid,`/rest/v1/wordcraft_events?select=seq,event_id,kind,payload&user_id=eq.${encodeURIComponent(uid)}&seq=gt.${after}&order=seq.asc&limit=500`);
export async function clearSession(){session=null;await SecureStore.deleteItemAsync(PREFIX+'meta');await SecureStore.deleteItemAsync(PREFIX+'refresh');}
export const currentUid=()=>session?.uid;

// Verify the signup code in the app, independently of browser redirect URLs.
function validEmail(email){const value=String(email||'').trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(value))throw Error('Vui lòng nhập email hợp lệ.');return value;}
export async function verifySignup(email,otp){email=validEmail(email);const token=String(otp||'').trim();if(!/^\d{6,8}$/.test(token))throw Error('Nhập đủ mã xác nhận trong email.');try{const response=await request('/auth/v1/verify',{method:'POST',body:{email,token,type:'email'}});if(!response?.access_token||!response?.user?.id)throw Error('Chưa thể xác nhận email.');return true;}catch(e){if(e.code==='network'||e.code==='config')throw e;if(e.status===429)throw Error('Bạn đã thử quá nhiều lần. Vui lòng thử lại sau.');if(e.status>=500)throw Error('Dịch vụ tài khoản đang bận. Vui lòng thử lại.');throw Error('Mã không hợp lệ hoặc đã hết hạn. Hãy kiểm tra email hoặc gửi lại mã.');}}
export async function resendSignup(email){email=validEmail(email);try{await request('/auth/v1/resend',{method:'POST',body:{email,type:'signup'}});}catch(e){if(e.code==='network'||e.code==='config')throw e;if(e.status===429||e.code==='over_email_send_rate_limit')throw Error('Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau.');if(e.code==='email_address_not_authorized')throw Error('Dịch vụ email chưa hỗ trợ địa chỉ này. Vui lòng liên hệ người quản lý WordCraft.');throw Error('Chưa thể gửi lại mã. Kiểm tra email và thử lại.');}}

// Verify the old password against Auth without modifying the local learning identity.
// A fresh Auth session satisfies recent-login requirements; no passwords are stored.
export async function changePassword(uid,email,current,next){
 if(!current||typeof next!=='string'||[...next].length<8||next.length>128||!next.trim()||current===next)throw Error('Kiểm tra mật khẩu hiện tại và mật khẩu mới (ít nhất 8 ký tự, phải khác mật khẩu cũ).');
 if(session?.uid!==uid)throw Error('Vui lòng đăng nhập lại.');
 const login=password=>request('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});
 let verified;try{verified=await login(current);}catch(e){if(e.code==='network'||e.code==='config')throw e;if(e.status===429)throw Error('Thử quá nhiều lần. Vui lòng thử lại sau.');if(e.status>=500)throw Error('Dịch vụ tài khoản đang bận.');throw Error('Mật khẩu hiện tại không đúng hoặc tài khoản cần xác thực lại.');}
 if(verified?.user?.id!==uid||!verified.access_token||session?.uid!==uid)throw Error('Tài khoản đã thay đổi. Vui lòng mở lại cài đặt.');
 try{await request('/auth/v1/user',{method:'PUT',token:verified.access_token,body:{password:next,current_password:current}});}catch(e){if(e.code==='network')throw Error('Mất kết nối khi đổi mật khẩu. Chưa xác nhận được kết quả; hãy kiểm tra bằng cách đăng nhập lại.');if(e.code==='weak_password')throw Error('Mật khẩu mới chưa đạt yêu cầu bảo mật của máy chủ.');if(e.status===429)throw Error('Thử quá nhiều lần. Vui lòng thử lại sau.');throw Error('Chưa đổi được mật khẩu. Kiểm tra yêu cầu bảo mật và thử lại.');}
 // Supabase may revoke old sessions after password changes. Obtain a new session.
 try{const fresh=await login(next);if(session?.uid!==uid||fresh?.user?.id!==uid)throw Error('session changed');await saveSession(fresh);return {reauth:false};}catch{return {reauth:true};}
}
