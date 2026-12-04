import {setExplicitAccess} from './project-access-selection.js';
import {allowedProjectRoles,groupsFor} from './permission-groups.js';

export function mountProjectAccessPicker({form,org,state,esc,icon,canAuthorize,onChange,permissionsOnly=false,projectName,onCancel}){
 const direct=form.querySelector('#project-member-roles'),groupFields=form.querySelector('.pg-project-groups');
 direct.classList.add('project-access-source-fields');
 groupFields?.classList.add('project-access-source-fields');
 const editor=document.createElement('section');editor.className='project-access-editor';
 direct.before(editor);
 const members=org.members.filter(m=>m.status==='active');
 const groups=groupsFor(org).filter(g=>form.querySelector(`[name="pgroup"][value="${CSS.escape(g.id)}"]`));
 const field=(name)=>form.elements.namedItem(name);
 const memberInput=id=>[...form.querySelectorAll('[name="pmember"]')].find(el=>el.value===id);
 const groupInput=id=>[...form.querySelectorAll('[name="pgroup"]')].find(el=>el.value===id);
 const inSpecifiedScope=()=>field('scope').value==='MEMBERS';
 const person=id=>members.find(m=>m.id===id);
 const group=id=>groups.find(g=>g.id===id);
 const label=(kind,id)=>kind==='baseline'?id==='public'?'所有人':org.name+id:kind==='governance'?org.name+'管理员':kind==='group'?group(id)?.name:state.profiles[id]?.name||person(id)?.name;
 const avatar=(kind,id)=>`<span class="avatar ${kind==='group'?'access-group-avatar':''}" aria-hidden="true">${kind==='group'?icon('users'):esc(Array.from(label(kind,id)||'?')[0])}</span>`;
 const snapshot=()=>({direct:new Map(members.filter(m=>memberInput(m.id).checked).map(m=>[m.id,field('role-'+m.id).value])),groups:new Map(groups.filter(g=>groupInput(g.id).checked).map(g=>[g.id,field('grole-'+g.id).value]))});
 const included=draft=>new Set(groups.filter(g=>draft.groups.has(g.id)).flatMap(g=>g.memberIds));
 const memberName=(member,candidate=false)=>`<span class="access-member-name"><strong>${esc(state.profiles[member.id]?.name||member.name)}</strong>${candidate&&member.role==='Owner'?'':`<span class="access-org-role">${esc(member.role)}</span>`}${member.status==='disabled'?'<span class="access-frozen">已冻结</span>':''}</span>`;
 const identity=(kind,id)=>['governance','baseline'].includes(kind)?`<strong title="${esc(label(kind,id))}">${esc(label(kind,id))}</strong>`:kind==='group'?`<strong>${esc(label(kind,id))}</strong><small>自定义角色</small>`:memberName(person(id));
 const governors=members.filter(m=>['Owner','管理员'].includes(m.role));
 const rows=(draft,specified=inSpecifiedScope())=>[{kind:'governance',id:org.id,role:'管理'}].concat([...draft.groups].map(([id,role])=>({kind:'group',id,role})).concat(specified?[...draft.direct].filter(([id])=>!governors.some(m=>m.id===id)).map(([id,role])=>({kind:'member',id,role})):[]));
 const scopeRows=(draft,scope)=>scope==='MEMBERS'?rows(draft,true):[...rows({direct:new Map(),groups:new Map()},false),{kind:'baseline',id:'贡献者',role:'写入'},{kind:'baseline',id:'查看者',role:'查看'},...(scope==='PUBLIC_READONLY'?[{kind:'baseline',id:'public',role:'查看'}]:[]),...rows(draft,true).filter(row=>row.kind!=='governance')];
 function summary(){
  const draft=snapshot(),items=scopeRows(draft,field('scope').value),preserved=inSpecifiedScope()?[...draft.direct.keys()].filter(id=>included(draft).has(id)).length:0;
  editor.hidden=false;
  editor.innerHTML=`<header class="access-heading"><h3>项目授权 <span>${items.length}</span></h3><button type="button" class="small" data-access-open ${canAuthorize?'':'disabled'}>${icon('plus')} 添加授权对象</button></header><p class="access-help">${inSpecifiedScope()?'选择组织成员或自定义角色，为当前项目配置权限。':'组织身份提供基础权限，可通过自定义角色增加授权。'}</p><div class="access-summary">${items.map(({kind,id,role})=>`<div class="access-summary-row">${avatar(kind,id)}<div class="access-identity">${identity(kind,id)}</div><span class="access-role-label">可${role==='查看'?'查看':role==='贡献'?'贡献':role==='写入'?'写入':'管理'}</span></div>`).join('')||'<p class="access-empty">尚未添加额外授权</p>'}</div>${preserved?`<p class="access-help">${preserved} 位成员的既有个人授权保留，与自定义角色权限取高。</p>`:''}`;
  editor.querySelector('[data-access-open]').onclick=open;
 }
 function open(){
  const original=snapshot(),draft={direct:new Map(original.direct),groups:new Map(original.groups)};let scope=field('scope').value,query='',drill=null,feedback='';
  const body=form.parentElement,footer=body.parentElement.querySelector('.modalfoot'),dialog=form.closest('dialog');
  const panel=document.createElement('section');panel.className='project-access-picker';panel.setAttribute('aria-label','选择项目授权对象');panel.setAttribute('role','region');
  form.hidden=true;if(footer)footer.hidden=true;editor.hidden=true;
  body.append(panel);dialog?.classList.add('has-access-picker');
  const cancelEvent=e=>{e.preventDefault();dismiss();};
  dialog?.addEventListener('cancel',cancelEvent);
  function dismiss(cancelled=true){dialog?.removeEventListener('cancel',cancelEvent);dialog?.classList.remove('has-access-picker');panel.remove();form.hidden=false;if(footer)footer.hidden=false;summary();editor.querySelector('[data-access-open]')?.focus();if(cancelled&&permissionsOnly)onCancel();}
  function select(kind,id,checked){
   const next=setExplicitAccess(draft,kind,id,checked,kind==='group'?field('grole-'+id).value:field('role-'+id).value);
   draft.direct=next.direct;draft.groups=next.groups;
   feedback=checked?'':scope==='MEMBERS'?'已移除此项独立授权，其他授权来源保留':'已移除此项额外授权，范围内的基础权限保留';
  }
  function render(preferred){
   const scrollPositions=[...panel.querySelectorAll('.access-picked-list,.access-candidate-list')].map(el=>[el.className,el.scrollTop]);
   const selected=scopeRows(draft,scope),q=query.trim().toLowerCase();
   const candidates=drill?group(drill).memberIds.map(id=>org.members.find(m=>m.id===id)).filter(Boolean).map(item=>({item,kind:'member'})):[...groups.map(item=>({item,kind:'group'})),...members.map(item=>({item,kind:'member'}))];
   const matches=candidates.filter(({item})=>(item.name+' '+(item.email||'')+' '+(state.profiles[item.id]?.username||item.username||'')).toLowerCase().includes(q));
   panel.innerHTML=`<header class="access-picker-heading"><div><h3>${permissionsOnly?'管理项目权限':'选择授权对象'}</h3><p class="access-help">${permissionsOnly?esc(projectName):'确认后回到项目设置，保存项目才会生效。'}</p></div><button type="button" class="small ghost" data-access-cancel aria-label="${permissionsOnly?'关闭权限管理':'返回项目设置'}">${icon('close')}</button></header>${permissionsOnly?`<label class="access-scope-control">可见范围<select data-access-scope aria-label="项目可见范围">${[['MEMBERS','指定成员'],['SPACE','组织'],['PUBLIC_READONLY','公开']].map(([value,name])=>`<option value="${value}" ${value===scope?'selected':''}>${name}</option>`).join('')}</select></label>`:''}<div class="access-picker-columns"><section class="access-candidates"><h4 class="access-candidates-title">管理授权对象</h4><label class="search">${icon('search')}<input type="search" aria-label="搜索授权对象" placeholder="搜索姓名、邮箱或自定义角色" value="${esc(query)}"></label>${drill?`<nav class="access-breadcrumb" aria-label="授权对象层级">`+ `<button type="button" data-access-back>返回</button><span aria-hidden="true">/</span><strong>${esc(group(drill).name)}</strong></nav>`:''}<div class="access-candidate-list">${matches.map(({item,kind})=>{
    const id=item.id,map=kind==='group'?draft.groups:draft.direct,fixed=kind==='member'&&(memberInput(id)?.disabled||['Owner','管理员'].includes(item.role));
    const checked=map.has(id),disabled=fixed||kind==='member'&&item.status!=='active'||kind==='group'&&groupInput(id).disabled,existingRole=(kind==='group'?draft.groups:draft.direct).get(id);
    return `<div class="access-candidate-row"><label class="access-choice"><input type="checkbox" data-access-pick="${esc(id)}" data-kind="${kind}" ${checked?'checked':''} ${disabled?'disabled':''}><span class="avatar" aria-hidden="true">${kind==='group'?icon('users'):esc(Array.from(item.name||'?')[0])}</span><span class="access-identity">${kind==='group'?`<strong>${esc(item.name)}</strong>`:memberName(item,true)}</span></label><div class="access-candidate-actions">${kind==='group'?`<button type="button" class="small ghost" data-access-drill="${esc(id)}" aria-label="查看${esc(item.name)}的下级成员" >下级 ${icon('chevron')}</button>`:''}${existingRole?`<small class="access-existing-permission">已授予${esc(existingRole)}权限</small>`:''}</div></div>`;
   }).join('')||'<p class="access-empty">没有匹配的对象</p>'}</div></section><section class="access-picked"><div class="access-picked-list">${selected.map(({kind,id,role},index)=>{
    if(['governance','baseline'].includes(kind))return `<div class="access-picked-row access-governance-row"><span class="avatar access-group-avatar" aria-hidden="true">${icon(id==='public'?'globe':'users')}</span><div class="access-identity">${identity(kind,id)}</div><span class="access-role-label">可${esc(role)}</span></div>`;
    const fixed=kind==='member'?memberInput(id).disabled||['Owner','管理员'].includes(person(id).role):groupInput(id).disabled,roles=kind==='group'?['查看','贡献','管理']:allowedProjectRoles(person(id));
    return `<div class="access-picked-row">${avatar(kind,id)}<div class="access-identity">${identity(kind,id)}</div><select data-access-role="${esc(id)}" data-kind="${kind}" aria-label="${esc(label(kind,id))}的项目权限" ${kind==='member'&&roles.length===1||kind==='group'&&fixed?'disabled':''}>${roles.map(r=>`<option value="${r}" ${r===role?'selected':''}>可${r==='查看'?'查看':r==='贡献'?'贡献':'管理'}</option>`).join('')}</select><button type="button" class="small ghost" data-access-remove="${esc(id)}" data-kind="${kind}" aria-label="移除${esc(label(kind,id))}" ${fixed?'disabled':''}>${icon('close')}</button></div>`;
   }).join('')||'<p class="access-empty">从右侧选择成员或自定义角色</p>'}</div></section></div><footer class="access-picker-footer"><span class="access-feedback" role="status">${esc(feedback)}</span><div class="row"><button type="button" data-access-cancel>取消</button><button type="button" class="primary" data-access-apply>${permissionsOnly?'保存权限':'确认选择'}</button></div></footer>`;
   const columns=panel.querySelector('.access-picker-columns');const picked=columns.querySelector('.access-picked');columns.prepend(picked);const scopeControl=panel.querySelector('.access-scope-control');if(scopeControl){
    picked.prepend(scopeControl);const source=form.querySelector('.scope-picker');
    if(source){const menu=source.cloneNode(true);menu.removeAttribute('id');menu.open=false;menu.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));const trigger=menu.querySelector('summary');trigger.removeAttribute('aria-labelledby');trigger.setAttribute('aria-label','项目可见范围');trigger.setAttribute('data-access-scope-trigger','');trigger.querySelector('span').textContent=scope==='MEMBERS'?'指定成员':scope==='SPACE'?'组织':'公开';menu.querySelectorAll('[data-scope-choice]').forEach(button=>{button.setAttribute('aria-pressed',String(button.dataset.scopeChoice===scope));button.onclick=()=>{scope=button.dataset.scopeChoice;feedback='';drill=null;query='';render('scope');};});scopeControl.replaceWith(Object.assign(document.createElement('div'),{className:'access-scope-control'}));const control=picked.querySelector('.access-scope-control');control.innerHTML='<span>可见范围</span>';control.append(menu);menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){e.preventDefault();e.stopPropagation();menu.open=false;trigger.focus();}});}
   }
   for(const [className,top] of scrollPositions){const list=panel.querySelector('.'+className);if(list)list.scrollTop=top;}
   const search=panel.querySelector('input[type="search"]');
   search.oninput=()=>{const cursor=search.selectionStart;query=search.value;render('search');const next=panel.querySelector('input[type="search"]');next.setSelectionRange(cursor,cursor);};
   panel.querySelectorAll('[data-access-cancel]').forEach(button=>button.onclick=()=>dismiss());
   panel.querySelector('[data-access-scope]')?.addEventListener('change',e=>{scope=e.target.value;feedback='';drill=null;query='';render('scope');});
   panel.querySelector('[data-access-back]')?.addEventListener('click',()=>{drill=null;query='';render();});
   panel.querySelectorAll('[data-access-drill]').forEach(button=>button.onclick=()=>{drill=button.dataset.accessDrill;query='';render('back');});
   panel.querySelectorAll('[data-access-pick]').forEach(input=>input.onchange=()=>{select(input.dataset.kind,input.dataset.accessPick,input.checked);render(input.dataset.accessPick);});
   panel.querySelectorAll('[data-access-remove]').forEach(button=>button.onclick=()=>{select(button.dataset.kind,button.dataset.accessRemove,false);render('search');});
   panel.querySelectorAll('[data-access-role]').forEach(input=>input.onchange=()=>{(input.dataset.kind==='group'?draft.groups:draft.direct).set(input.dataset.accessRole,input.value);render('role:'+input.dataset.accessRole);});
   panel.querySelector('[data-access-apply]').onclick=()=>{
    for(const m of members){const input=memberInput(m.id);if(!input.disabled)input.checked=draft.direct.has(m.id);if(draft.direct.has(m.id))field('role-'+m.id).value=draft.direct.get(m.id);}
    for(const g of groups){const input=groupInput(g.id);if(!input.disabled){input.checked=draft.groups.has(g.id);if(draft.groups.has(g.id))field('grole-'+g.id).value=draft.groups.get(g.id);}}
    field('scope').value=scope;const selectedScope=form.querySelector('#scope-selected');if(selectedScope)selectedScope.textContent=scope==='MEMBERS'?'指定成员':scope==='SPACE'?'组织':'公开';onChange();dismiss(false);if(permissionsOnly)form.requestSubmit();
   };
   if(preferred?.startsWith('role:'))[...panel.querySelectorAll('[data-access-role]')].find(el=>el.dataset.accessRole===preferred.slice(5))?.focus({preventScroll:true});else if(preferred==='scope')panel.querySelector('[data-access-scope-trigger], [data-access-scope]')?.focus({preventScroll:true});else if(preferred==='back')panel.querySelector('[data-access-back]')?.focus({preventScroll:true});else if(preferred==='search')search.focus({preventScroll:true});else if(preferred){[...panel.querySelectorAll('[data-access-pick]')].find(el=>el.dataset.accessPick===preferred)?.focus({preventScroll:true});if(!panel.contains(document.activeElement))search.focus({preventScroll:true});}else panel.querySelector('[data-access-back], input')?.focus();
  }
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dismiss();}});
  render();
 }
 form.addEventListener('project-access-change',summary);form.addEventListener('project-access-open',open);summary();if(permissionsOnly)queueMicrotask(open);
}
