// Supplemental prototype login flows. Never sends credentials or SMS to a service.
export function validPhone(value, country) {
 const phone=String(value).replace(/[\s()-]/g,'');
 return country==='+86'?/^1[3-9]\d{9}$/.test(phone):/^\d{6,15}$/.test(phone);
}
export function openSupplementalLogin(method,{modal,btn,onSuccess}) {
 const sms=method==='sms';
 const fields=sms?`<label class="field" for="login-phone">手机号<div class="auth-phone-row"><select name="country" aria-label="国家或地区代码"><option>+86</option><option>+852</option><option>+853</option><option>+886</option><option>+1</option><option>+81</option><option>+82</option><option>+44</option><option>+65</option></select><input id="login-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="请输入您的手机号" required></div></label><div class="auth-code-row"><label class="field" for="login-code">短信验证码<input id="login-code" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" placeholder="请输入验证码" required></label><button type="button" id="send-login-code">发送验证码</button></div>`:`<label class="field" for="login-identity">手机号 / 邮箱<input id="login-identity" name="identity" autocomplete="username" placeholder="手机号或邮箱" required></label><label class="field" for="login-password">密码<input id="login-password" name="password" type="password" autocomplete="off" placeholder="请输入演示密码，请勿使用真实密码" required></label>`;
 modal(sms?'短信验证码登录':'密码登录',`<form id="supplemental-login-form">${fields}<p class="auth-login-notice">${sms?'本地演示，不发送真实短信':'本地演示，不验证或保存真实密码'}</p><p id="supplemental-login-status" role="status" aria-live="polite"></p><p id="supplemental-login-error" role="alert"></p></form>`,btn('取消','close')+'<button class="primary" type="submit" form="supplemental-login-form">登录</button>',dialog=>{
  const form=dialog.querySelector('form'),error=dialog.querySelector('#supplemental-login-error'),status=dialog.querySelector('#supplemental-login-status');
  let sentPhone='';
  const phoneKey=()=>form.elements.country.value+form.elements.phone.value.replace(/[\s()-]/g,'');
  if(sms){
   dialog.querySelector('#send-login-code').onclick=()=>{
    error.textContent='';
    if(!validPhone(form.elements.phone.value,form.elements.country.value)){error.textContent='请输入有效的手机号';form.elements.phone.focus();return;}
    sentPhone=phoneKey();status.textContent='演示验证码：123456（未发送短信）';form.elements.code.focus();
   };
   for(const field of [form.elements.phone,form.elements.country])field.addEventListener('input',()=>{sentPhone='';status.textContent='';form.elements.code.value='';});
  }
  form.onsubmit=event=>{
   event.preventDefault();error.textContent='';
   if(sms){
    if(!sentPhone||sentPhone!==phoneKey()){error.textContent='请先获取验证码';return;}
    if(form.elements.code.value!=='123456'){error.textContent='验证码不正确';return;}
   }else{
    const value=form.elements.identity.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)&&!/^\+?[0-9\s()-]{6,18}$/.test(value)){error.textContent='请输入有效的手机号或邮箱';return;}
    if(!form.elements.password.value.trim()){error.textContent='请输入演示密码';return;}
   }
   form.reset();onSuccess();
  };
 });
}

export function loginMethodIcon(method) {
 if(method==='github')return '<svg class="auth-provider-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .297C5.37.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.237 1.838 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.467-1.334-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.135-.303-.54-1.524.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.045.138 3.003.404 2.28-1.552 3.285-1.23 3.285-1.23.645 1.652.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>';
 return '<svg class="auth-provider-logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>';
}
