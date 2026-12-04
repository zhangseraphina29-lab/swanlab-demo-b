export function normalizePhone(value){const phone=String(value||'').replace(/[\s()-]/g,'');if(!/^\+?\d{7,15}$/.test(phone))throw Error('请输入有效电话号码');return phone;}
export function resolveIdentity(state,{name,email,phone}){
 name=String(name||'').trim();email=String(email||'').trim().toLowerCase();
 if(!name||name.length>40)throw Error('请填写姓名，最多 40 字符');
 if(state.deploymentMode==='public')phone=normalizePhone(phone);
 else if(phone)phone=normalizePhone(phone);
 const people=state.orgs.flatMap(org=>org.members);
 const existing=phone?people.find(person=>person.phone===phone):people.find(person=>person.email===email);
 if(phone&&email&&people.some(person=>person.email===email&&person.phone&&person.phone!==phone))throw Error('邮箱已关联其他电话号码');
 const application=phone?state.orgs.flatMap(org=>org.joinApplications||[]).find(a=>a.phone===phone):null;
 email=existing?.email||application?.email||email||(phone?'phone-'+phone.replace(/\D/g,'')+'@account.invalid':'');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw Error('请填写有效邮箱');
 return {name,email,phone:phone||existing?.phone,existing};
}
