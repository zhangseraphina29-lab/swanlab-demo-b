export function setupUserHoverCards(root,{person,esc,openProfile}) {
 root.querySelectorAll('[data-user-card]').forEach(trigger=>{
  if(trigger.dataset.cardReady||trigger.closest('#account-trigger'))return;
  const user=person(trigger.dataset.userCard);if(!user)return;
  trigger.dataset.cardReady='true';trigger.tabIndex=0;trigger.setAttribute('aria-label',`${user.name}的用户信息`);
  const card=document.createElement('section');card.className='user-hover-card';card.setAttribute('popover','manual');card.setAttribute('aria-label',`${user.name}的用户信息`);
  card.innerHTML=`<div class="user-card-identity"><span class="avatar">${user.avatar?`<img src="${esc(user.avatar)}" alt="">`:esc(user.avatarInitial)}</span><div><strong>${esc(user.name)}</strong><p>@${esc(user.username)}</p></div></div>${user.role?`<div class="user-card-role">${esc(user.role)}</div>`:''}${user.frozen?'<span class="badge red">已冻结</span>':''}<button type="button" class="user-card-profile" data-variant="text">查看个人主页</button>`;
  (trigger.closest('dialog')||trigger.closest('.content')||trigger.closest('.shell')||trigger.parentElement).append(card);
  let timer;
  const hide=()=>{clearTimeout(timer);card.hidePopover();};
  const show=()=>{clearTimeout(timer);card.showPopover();const r=trigger.getBoundingClientRect(),c=card.getBoundingClientRect();card.style.left=Math.max(8,Math.min(innerWidth-c.width-8,r.left))+'px';card.style.top=(r.bottom+c.height+8<innerHeight?r.bottom+6:Math.max(8,r.top-c.height-6))+'px';};
  const later=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!card.matches(':hover')&&!trigger.matches(':hover')&&!card.contains(document.activeElement)&&document.activeElement!==trigger)hide();},180);};
  trigger.addEventListener('mouseenter',show);trigger.addEventListener('mouseleave',later);trigger.addEventListener('focus',show);trigger.addEventListener('blur',later);
  card.addEventListener('mouseenter',()=>clearTimeout(timer));card.addEventListener('mouseleave',later);card.addEventListener('focusout',later);
  const key=e=>{if(e.key==='Escape'){hide();e.stopPropagation();}};trigger.addEventListener('keydown',key);card.addEventListener('keydown',key);
  card.addEventListener('click',e=>e.stopPropagation());
  card.querySelector('button').onclick=()=>{hide();openProfile(user.id);};
 });
}
