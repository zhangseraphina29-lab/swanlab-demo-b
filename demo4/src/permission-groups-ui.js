import {permissionGroupHistory} from './permission-group-history.js';
import * as G from './permission-groups.js';
export function createPermissionGroupsUI({state,org,model,esc,btn,badge,head,empty,modal,close,render,save,toast,formError,icon,date}) {
 let selected=null,draft=null,search='',refreshRevision=0,base='',nameError='',saveError='';
 const username=m=>state().profiles?.[m.id]?.username||m.username||m.email?.split('@')[0]||m.id;
 const changed=()=>draft&&JSON.stringify(draft)!==base;
 const groupLink=g=>btn(esc(g.name),'pg-open','small ghost',`data-id="${esc(g.id)}"`);
 const sources=items=>items.map(x=>x.kind==='group'?groupLink({id:x.id,name:x.name})+`<span class="muted"> · ${esc(x.role)}</span>`:`<span>${esc(x.name)} · ${esc(x.role)}</span>`).join('、')||'无其他授权';
 function open(id){if(changed()&&!window.confirm('权限组尚未保存，放弃更改？'))return;selected=id||null;nameError='';saveError='';draft=G.groupDraft(org(),id);base=JSON.stringify(draft);close();state().page='permissionGroup';render();}
 function impactTable(rows){return rows.length?`<div class="tablewrap permission-impact"><table><thead><tr><th>成员 / 项目</th><th>有效权限变化</th><th>操作后授权来源</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.member)}<small>${esc(r.project)}</small></td><td>${esc(r.before)} → ${esc(r.after)}</td><td>${r.sources.map(x=>esc(x.name)+' · '+esc(x.role)).join('、')||'无其他授权'}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">没有成员的项目授权发生变化。</p>';}
 function page(detail=false){const o=org();if(!model.isManager(state()))return empty('无权限','仅组织 Owner / 管理员可维护权限组。');
 if(!detail)return head('权限组','',`<div class="row">${btn(icon('plus')+' 新建权限组',o.paid?'pg-new':'pg-upgrade','primary')}</div>`)+`<p class="muted">统一管理一组成员在多个项目中的权限；每个项目可设置不同角色。</p>${!o.paid?'<div class="note">权限组为付费能力。已有授权不会因套餐变化直接清空，存量处理与到期限制待定。</div>':''}<div class="toolbar projects-toolbar pg-toolbar"><label class="search pg-search">${icon('search')}<input type="search" id="pg-search" aria-label="搜索权限组" placeholder="搜索权限组…" value="${esc(search)}"></label></div>`+(G.groupsFor(o).filter(g=>g.name.toLowerCase().includes(search.toLowerCase())).length?`<div class="tablewrap"><table><thead><tr><th>权限组</th><th>成员数</th><th>授权项目数</th><th>最近更新</th><th>操作</th></tr></thead><tbody>${G.groupsFor(o).filter(g=>g.name.toLowerCase().includes(search.toLowerCase())).map(g=>`<tr><td>${groupLink(g)}</td><td>${g.memberIds.filter(id=>G.activeMember(o,id)).length}</td><td>${Object.keys(g.projects).filter(id=>o.projects.some(p=>p.id===id)).length}</td><td>${date(g.updatedAt)}</td><td><div class="pg-table-actions">${btn('管理','pg-open','small ghost',`data-id="${esc(g.id)}" data-variant="text"`)}${btn('记录','pg-history','small ghost',`data-id="${esc(g.id)}" data-variant="text"`)}${btn('删除','pg-delete','small ghost danger',`data-id="${esc(g.id)}" data-variant="text"`)}</div></td></tr>`).join('')}</tbody></table></div>`:empty(search?'没有匹配的权限组':'暂无权限组','新建权限组，按项目配置角色，再添加组织成员。'));
 if(!draft){draft=G.groupDraft(o,selected);base=JSON.stringify(draft);}
 const projects=[...o.projects,...(o.recycle||[]).filter(p=>draft.projects[p.id])];
 const avatar=m=>`<span class="avatar">${state().profiles?.[m.id]?.avatar?`<img src="${esc(state().profiles[m.id].avatar)}" alt="">`:esc((m.name||m.id).slice(-2))}</span>`;
 const members=draft.memberIds.map(id=>{const m=o.members.find(m=>m.id===id)||{id,name:id},custom=Object.keys(draft.memberProjectRoles?.[id]||{}).length;return `<tr><td><div class="row">${avatar(m)}<span><strong>${esc(m.name)}</strong><small>@${esc(username(m))}</small></span></div></td><td><span class="${custom?'pg-custom-role':'muted'}">${custom?'单独设置 · '+custom+' 个项目':'继承组角色'}</span>${m.status==='disabled'?badge('已冻结','red'):''}</td><td><div class="row pg-row-actions">${btn('设置权限','pg-personal-roles','small ghost',`data-id="${esc(id)}" ${Object.keys(draft.projects).length?'':'disabled title="请先添加项目"'}`)}${btn('移除','pg-unselect-member','small ghost',`data-id="${esc(id)}" aria-label="移除成员${esc(m.name)}"`)}</div></td></tr>`;}).join('');
 const projectRows=Object.entries(draft.projects).map(([id,role])=>{const p=projects.find(p=>p.id===id);return `<tr><td><strong>${esc(p?.name||id)}</strong>${p&&!o.projects.includes(p)?'<small>已归档</small>':''}</td><td><select data-pg-role="${esc(id)}" aria-label="${esc(p?.name||id)}的组项目角色">${G.PROJECT_ROLES.map(r=>`<option ${r===role?'selected':''}>${r}</option>`).join('')}</select></td><td>${btn('移除','pg-unselect-project','small ghost',`data-id="${esc(id)}" aria-label="移除项目${esc(p?.name||id)}"`)}</td></tr>`;}).join('');
 return head(selected?'管理权限组':'新建权限组','',selected?btn('变更记录','pg-history','',`data-id="${esc(selected)}"`):'')+`<div class="pg-form-layout"><form id="pg-form" class="pg-intro" novalidate><label class="field">权限组名称<input id="pg-name" aria-describedby="pg-name-error" aria-invalid="${!!nameError}" value="${esc(draft.name)}" maxlength="80" required placeholder="例如：算法一组"><span id="pg-name-error" class="field-error" aria-live="polite" ${nameError?'':'hidden'}>${esc(nameError)}</span></label><p id="pg-save-error" class="error" role="alert" ${saveError?'':'hidden'}>${esc(saveError)}</p><p class="muted">将一组成员关联到多个项目，统一设置项目角色。组织角色保持独立。</p></form><section class="pg-main-section" aria-labelledby="pg-members-heading"><header class="pg-section-heading"><div><h3 id="pg-members-heading">成员 <span>${draft.memberIds.length}</span></h3><p>默认继承项目角色，也可为成员单独设置。</p></div>${btn(icon('plus')+' 添加成员','pg-picker-open','small', 'data-panel="members"')}</header>${members?`<div class="tablewrap pg-main-table"><table><thead><tr><th>成员 / 用户名</th><th>权限设置</th><th>操作</th></tr></thead><tbody>${members}</tbody></table></div>`:'<div class="pg-form-empty">尚未选择成员<p>添加需要共享项目授权的组织成员。</p></div>'}</section><section class="pg-main-section" aria-labelledby="pg-projects-heading"><header class="pg-section-heading"><div><h3 id="pg-projects-heading">项目授权 <span>${Object.keys(draft.projects).length}</span></h3><p>设置此组在每个项目中的默认角色。</p></div>${btn(icon('plus')+' 添加项目','pg-picker-open','small','data-panel="projects"')}</header>${projectRows?`<div class="tablewrap pg-main-table"><table><thead><tr><th>项目</th><th>组默认角色</th><th>操作</th></tr></thead><tbody>${projectRows}</tbody></table></div>`:'<div class="pg-form-empty">尚未授权项目<p>添加项目后，组内成员将获得相应角色。新增项目不会自动加入。</p></div>'}</section><p class="muted pg-footnote">移出成员或项目仅撤销该组来源，其他组及个人直接授权继续生效。</p><footer class="pg-editor-footer"><span role="status">${draft.memberIds.length} 位成员 · ${Object.keys(draft.projects).length} 个项目</span><div class="row">${btn('取消','pg-list')}${btn('预览并保存','pg-review','primary','type="submit" form="pg-form"')}</div></footer></div>`;

 }
 function openPicker(panel){
  const members=panel!=='projects',o=org(),picked=new Set(),existing=new Set(members?draft.memberIds:Object.keys(draft.projects));let query='';
  const trigger=document.activeElement;
  const candidates=()=>members?o.members.filter(m=>m.status==='active'):o.projects;
  const allowed=item=>o.paid&&(members||G.canAuthorize(o,item,state().user));
  const draw=(focusId,cursor,scrollTop=0)=>{
   const items=candidates().filter(item=>(members?item.name+' '+username(item):item.name).toLowerCase().includes(query.trim().toLowerCase())),eligible=items.filter(item=>!existing.has(item.id)&&allowed(item)),count=eligible.filter(item=>picked.has(item.id)).length;
   modal(members?'添加成员':'添加项目',`<div class="pg-picker-intro"><p>${members?'选择要加入权限组的组织成员。':'选择要授权的项目，添加后可设置项目角色。'}</p><span>已添加 ${existing.size} 项 · 待添加 <strong>${picked.size}</strong> 项</span></div><label class="search pg-drawer-search">${icon('search')}<input id="pg-picker-search" placeholder="${members?'搜索姓名或用户名':'搜索项目名称'}" aria-label="${members?'搜索成员姓名或用户名':'搜索项目名称'}" value="${esc(query)}"></label><div class="tablewrap pg-picker-results"><table><thead><tr><th><label class="checkrow"><input id="pg-picker-all" type="checkbox" aria-label="全选当前搜索结果" ${eligible.length&&count===eligible.length?'checked':''} ${eligible.length?'':'disabled'}><span>${members?'成员 / 用户名':'项目'}</span></label></th><th>${members?'组织角色':'状态'}</th></tr></thead><tbody>${items.map(item=>{const added=existing.has(item.id),disabled=added||!allowed(item);return `<tr class="${picked.has(item.id)?'pg-candidate-selected':''}"><td><label class="checkrow"><input type="checkbox" data-pg-pick="${esc(item.id)}" ${picked.has(item.id)||added?'checked':''} ${disabled?'disabled':''}><span>${esc(item.name)}${members?`<small>@${esc(username(item))}</small>`:''}</span></label></td><td>${added?'已添加':!allowed(item)?'无授权管理权':members?esc(item.role):'可添加'}</td></tr>`;}).join('')||'<tr><td colspan="2" class="pg-search-empty">没有匹配结果，请调整搜索词。</td></tr>'}</tbody></table></div>`,btn('取消','close')+btn(`确认添加${picked.size?' · '+picked.size:''}`,'pg-picker-confirm','primary',picked.size?'':'disabled'),dialog=>{
    dialog.classList.add('role-drawer','pg-picker-drawer');
    const input=dialog.querySelector('#pg-picker-search'),all=dialog.querySelector('#pg-picker-all');all.indeterminate=count>0&&count<eligible.length;
    const redraw=(focus,cursor)=>draw(focus,cursor,dialog.querySelector('.pg-picker-results').scrollTop);
    input.oninput=()=>{query=input.value;redraw('pg-picker-search',input.selectionStart);};
    all.onchange=()=>{for(const item of eligible)all.checked?picked.add(item.id):picked.delete(item.id);redraw('pg-picker-all');};
    dialog.querySelectorAll('[data-pg-pick]').forEach(box=>box.onchange=()=>{box.checked?picked.add(box.dataset.pgPick):picked.delete(box.dataset.pgPick);redraw(box.dataset.pgPick);});
    dialog.querySelector('[data-action="pg-picker-confirm"]').onclick=()=>{
     const valid=candidates().filter(item=>picked.has(item.id)&&allowed(item));
     if(members)for(const item of valid){if(!draft.memberIds.includes(item.id))draft.memberIds.push(item.id);}
     else for(const item of valid)draft.projects[item.id]??='查看';
     close();refreshEditor(`[data-action="pg-picker-open"][data-panel="${members?'members':'projects'}"]`);
    };
   });
   const dialog=document.querySelector('#modal');dialog.querySelector('.pg-picker-results').scrollTop=scrollTop;
   if(focusId){const target=dialog.querySelector('#'+focusId)||[...dialog.querySelectorAll('[data-pg-pick]')].find(el=>el.dataset.pgPick===focusId);target?.focus({preventScroll:true});if(cursor!==undefined)target?.setSelectionRange(cursor,cursor);}
  };
  draw();document.querySelector('#modal').addEventListener('close',()=>trigger?.isConnected&&trigger.focus({preventScroll:true}),{once:true});
 }
 function personalRoles(id){
  const m=org().members.find(m=>m.id===id);if(!m||!draft.memberIds.includes(id))return;
  const roles={...(draft.memberProjectRoles?.[id]||{})};
  modal('设置成员权限',`<p><strong>${esc(m.name)}</strong> <span class="muted">@${esc(username(m))}</span></p><p class="pg-personal-help">默认继承组角色。单独设置只影响此成员在该项目中的组授权，不修改组织角色及其他授权来源。</p><div class="tablewrap"><table><thead><tr><th>项目</th><th>此成员的角色</th></tr></thead><tbody>${Object.entries(draft.projects).map(([pid,role])=>{const p=[...org().projects,...(org().recycle||[])].find(p=>p.id===pid);return `<tr><td>${esc(p?.name||pid)}</td><td><select data-pg-personal="${esc(pid)}" aria-label="${esc(p?.name||pid)}的成员角色"><option value="inherit" ${!roles[pid]?'selected':''}>继承组角色 · ${esc(role)}</option>${G.PROJECT_ROLES.map(r=>`<option value="${r}" ${roles[pid]===r?'selected':''}>${r}</option>`).join('')}</select></td></tr>`;}).join('')}</tbody></table></div>`,btn('取消','close')+btn('应用设置','pg-personal-confirm','primary'),dialog=>{
   dialog.classList.add('role-drawer','pg-picker-drawer');
   dialog.querySelectorAll('[data-pg-personal]').forEach(input=>input.onchange=()=>{if(input.value==='inherit')delete roles[input.dataset.pgPersonal];else roles[input.dataset.pgPersonal]=input.value;});
   dialog.querySelector('[data-action="pg-personal-confirm"]').onclick=()=>{draft.memberProjectRoles??={};if(Object.keys(roles).length)draft.memberProjectRoles[id]=roles;else delete draft.memberProjectRoles[id];close();refreshEditor(`[data-action="pg-personal-roles"][data-id="${id}"]`);};
  });
 }

 function unselect(id){draft.memberIds=draft.memberIds.filter(uid=>uid!==id);if(draft.memberProjectRoles)delete draft.memberProjectRoles[id];}
 function unselectProject(id){delete draft.projects[id];for(const roles of Object.values(draft.memberProjectRoles||{}))delete roles[id];}
 function review(){const field=document.querySelector('#pg-name');if(field)draft.name=field.value;showReviewError('');try{const o=org(),value=G.validateGroup(state(),o,draft,selected),rows=G.groupImpact(o,selected,value);modal('确认权限组变更',`<p><strong>${esc(value.name)}</strong> · ${value.memberIds.length} 位成员 · ${Object.keys(value.projects).length} 个项目</p><p>以下展示受影响成员的最终权限及剩余来源。直接授权保持不变。</p>${impactTable(rows)}`,btn('返回编辑','close')+btn('确认保存','pg-commit','primary'),()=>{document.querySelector('[data-action="pg-commit"]').onclick=()=>{try{const g=G.savePermissionGroup(state(),o,value,selected);selected=g.id;draft=G.groupDraft(o,g.id);base=JSON.stringify(draft);save();close();render();toast('权限组已保存')}catch(e){formError(e)}};});}catch(e){showReviewError(e.message);}}
 function remove(id){const o=org(),g=G.groupsFor(o).find(g=>g.id===id);if(!g)return;modal('删除权限组？',`<p>删除「${esc(g.name)}」仅撤销该组授权，保留成员、项目和实验。删除后可在归档的「权限组」中恢复。</p><p>${g.memberIds.length} 位成员 · ${Object.keys(g.projects).length} 个关联项目</p>${impactTable(G.groupImpact(o,id,null))}`,btn('取消','close')+btn('删除权限组','pg-delete-confirm','danger'),()=>{document.querySelector('[data-action="pg-delete-confirm"]').onclick=()=>{try{G.deletePermissionGroup(state(),o,id);draft=null;selected=null;state().page='permissionGroups';save();close();render()}catch(e){formError(e)}};});}
 function restore(id){try{
  const o=org(),value=G.previewGroupRestore(state(),o,id);
  modal('恢复权限组？',`<p>恢复「${esc(value.name)}」，重新授予 ${value.memberIds.length} 位有效成员在 ${Object.keys(value.projects).length} 个项目中的权限。</p><p class="muted">已离开或冻结的成员、已转移或彻底删除的项目不恢复关联；原有个人及其他组授权保留。</p>${impactTable(G.groupImpact(o,null,value))}`,btn('取消','close')+btn('确认恢复','pg-restore-confirm','primary'),()=>{document.querySelector('[data-action="pg-restore-confirm"]').onclick=()=>{try{G.restorePermissionGroup(state(),o,id);save();close();render();toast('权限组已恢复');}catch(e){formError(e)}};});
 }catch(e){toast(e.message);}}
 function history(id){
  if(!model.isManager(state()))return;
  const entries=permissionGroupHistory(org(),id);
  modal('权限组变更记录',`<p class="pg-history-context">${id?esc(G.groupsFor(org()).find(g=>g.id===id)?.name||entries[0]?.groupName||'权限组'):'当前组织的全部权限组'}</p>${entries.length?`<ol class="pg-history-list">${entries.map(e=>`<li><header><strong>${esc(e.title)}</strong><time datetime="${esc(e.at)}">${esc(date(e.at))}</time></header><p>${esc(e.actorName)} <span class="muted">· ${esc(e.actor)} · ${esc(e.groupName)}</span></p>${e.details.length?`<ul>${e.details.map(detail=>`<li>${esc(detail)}</li>`).join('')}</ul>`:'<p class="muted">未调整成员或项目角色。</p>'}</li>`).join('')}</ol>`:'<div class="billing-empty">暂无变更记录<p class="muted">权限组保存、删除或恢复后，记录将在这里展示。</p></div>'}`, '');
  document.querySelector('#modal').classList.add('role-drawer','pg-history-drawer');
 }
 function memberPermissions(id){const o=org(),m=o.members.find(m=>m.id===id);if(!m||!model.isManager(state()))return;const projects=o.projects.filter(p=>G.permissionSources(o,p,id).length);modal('成员的项目权限',`<p>${esc(m.name)} · ${esc(m.email)}</p><h3>所属权限组</h3><div class="pg-chips">${G.memberGroups(o,id).map(groupLink).join('')||'<span class="muted">未加入权限组</span>'}</div><h3>有效权限与来源</h3><div class="tablewrap"><table><thead><tr><th>项目</th><th>有效角色</th><th>全部来源</th></tr></thead><tbody>${projects.map(p=>{const permission=G.effectivePermission(o,p,id);return `<tr><td>${esc(p.name)}</td><td>${permission.role}</td><td>${sources(permission.sources)}</td></tr>`}).join('')}</tbody></table></div>`, '');document.querySelector('#modal').classList.add('role-drawer','project-permissions-drawer');}
 function projectPermissions(p){const o=org();return `<section class="pg-effective"><h3>有效成员与授权来源</h3><p class="muted">成员按明确授权去重；组织默认可见和治理权限单独说明。</p><div class="tablewrap"><table><thead><tr><th>成员</th><th>有效角色</th><th>来源 / 整理</th></tr></thead><tbody>${G.projectMemberIds(o,p).map(id=>{const m=G.activeMember(o,id),permission=G.effectivePermission(o,p,id);return `<tr><td>${esc(m.name)}</td><td>${permission.role}</td><td>${sources(permission.sources)}${p.members[id]&&G.memberGroups(o,id).some(g=>g.projects[p.id])?btn('替换直接授权','pg-replace','small ghost',`data-id="${esc(p.id)}" data-member="${esc(id)}"`):''}</td></tr>`}).join('')}</tbody></table></div><p class="muted">${p.scope==='SPACE'?'组织有效成员还可按组织角色访问此项目。':p.scope==='PUBLIC_READONLY'?'互联网访客只能查看公开摘要与数值。':'仅明确授权成员及组织治理者可访问。'}组织治理身份不自动授予项目授权管理权。</p></section>`;}
 function groupFields(p){const o=org();return `<section class="pg-project-groups"><h3>权限组授权</h3><p class="muted">关联已有组将设置本项目的组默认角色；成员已设置的单独角色保留。</p>${!o.paid?'<p class="note">新增权限组授权为付费能力。已有授权保留，存量处理待定。</p>':''}${G.groupsFor(o).map(g=>`<div class="checkrow"><label class="row"><input type="checkbox" name="pgroup" value="${esc(g.id)}" ${g.projects[p?.id]?'checked':''} ${!model.isManager(state())||!o.paid&&!g.projects[p?.id]?'disabled':''}>${esc(g.name)} <small>${g.memberIds.length} 位成员</small></label><select name="grole-${esc(g.id)}" aria-label="${esc(g.name)}的项目角色" ${!model.isManager(state())?'disabled':''}>${G.PROJECT_ROLES.map(role=>`<option ${role===(g.projects[p?.id]||'查看')?'selected':''}>${role}</option>`).join('')}</select></div>`).join('')||'<p class="muted">暂无权限组，请在组织管理中创建。</p>'}</section>`;}
 function replace(pid,uid){const o=org(),p=o.projects.find(p=>p.id===pid);if(!p)return;const copy=structuredClone(p);delete copy.members[uid];const before=G.effectivePermission(o,p,uid),after=G.effectivePermission(o,copy,uid);modal('替换直接授权',`<p>移除 ${esc(G.activeMember(o,uid)?.name)} 在「${esc(p.name)}」的个人直接授权，保留权限组授权。</p>${impactTable([{member:G.activeMember(o,uid)?.name,project:p.name,before:before.role,after:after.role,sources:after.sources}])}`,btn('取消','close')+btn('确认替换','pg-replace-confirm','primary'),()=>{document.querySelector('[data-action="pg-replace-confirm"]').onclick=()=>{try{G.replaceDirectGrant(state(),o,p,uid);save();close();render();toast('直接授权已明确移除，组授权保留')}catch(e){formError(e)}};});}
 function showReviewError(message){
  const isName=message.includes('名称');nameError=isName?message:'';saveError=isName?'':message;
  const field=document.querySelector('#pg-name'),name=document.querySelector('#pg-name-error'),error=document.querySelector('#pg-save-error');
  if(name){name.textContent=nameError;name.hidden=!nameError;}
  if(error){error.textContent=saveError;error.hidden=!saveError;}
  if(field){field.setAttribute('aria-invalid',String(!!nameError));if(nameError)field.focus();}
  if(saveError){error?.setAttribute('tabindex','-1');error?.focus();}
 }
 function refreshEditor(preferredFocus){
  if(typeof window==='undefined'||typeof document.querySelectorAll!=='function'){render();return;}
  const pageX=window.scrollX,pageY=window.scrollY;
  const positions=[...document.querySelectorAll('.main,#content,[data-pg-scroll]')].map(el=>({selector:el.dataset.pgScroll?`[data-pg-scroll="${el.dataset.pgScroll}"]`:el.id?'#'+el.id:'.main',top:el.scrollTop,left:el.scrollLeft}));
  const active=document.activeElement;
  const actionFocus=active?.dataset.action;
  const actionId=active?.dataset.id;
  const focusSelector=preferredFocus||(active?.id?'#'+active.id:active?.dataset.pgMember?`[data-pg-member="${CSS.escape(active.dataset.pgMember)}"]`:active?.dataset.pgProject?`[data-pg-project="${CSS.escape(active.dataset.pgProject)}"]`:active?.dataset.pgAll?`[data-pg-all="${active.dataset.pgAll}"]`:active?.dataset.pgRole?`[data-pg-role="${CSS.escape(active.dataset.pgRole)}"]`:actionFocus?`[data-action="${CSS.escape(actionFocus)}"]${actionId?`[data-id="${CSS.escape(actionId)}"]`:''}`:null);
  const revision=++refreshRevision;
  render();
  const restore=()=>{if(revision!==refreshRevision||state().page!=='permissionGroup')return;
   if(focusSelector){const target=document.querySelector(focusSelector)||document.querySelector('[data-action="pg-picker-open"]');target?.focus({preventScroll:true});}
   for(const p of positions){const el=document.querySelector(p.selector);if(el){el.scrollTop=p.top;el.scrollLeft=p.left;}}
   window.scrollTo(pageX,pageY);
  };
  restore();requestAnimationFrame(restore);
 }
 function bind(root){
  const form=root.querySelector('#pg-form');if(form)form.onsubmit=e=>{e.preventDefault();review();};
  const field=root.querySelector('#pg-name');if(field)field.oninput=e=>{draft.name=e.target.value;if(nameError){const value=draft.name.trim();showReviewError(!value||value.length>80?'权限组名称必填，最多 80 字符':G.groupsFor(org()).some(g=>g.id!==selected&&g.name===value)?'组织内已有同名权限组':'');}};
  const searchInput=root.querySelector('#pg-search');if(searchInput)searchInput.oninput=e=>{search=e.target.value;const cursor=e.target.selectionStart;render();const next=document.querySelector('#pg-search');next.focus();next.setSelectionRange(cursor,cursor);};
  root.querySelectorAll('[data-pg-role]').forEach(el=>el.onchange=()=>{draft.projects[el.dataset.pgRole]=el.value;refreshEditor();});
 }
 function action(a,d){
  if(!a.startsWith('pg-'))return false;
  if(a==='pg-picker-open')openPicker(d.panel);
  else if(a==='pg-personal-roles')personalRoles(d.id);
  else if(a==='pg-new')open();else if(a==='pg-open')open(d.id);
  else if(a==='pg-upgrade'){state().page='usage';render();}
  else if(a==='pg-list'){if(changed()&&!window.confirm('权限组尚未保存，放弃更改？'))return true;draft=null;selected=null;state().page='permissionGroups';render();}
  else if(a==='pg-unselect-member'){unselect(d.id);refreshEditor();}
  else if(a==='pg-unselect-project'){unselectProject(d.id);refreshEditor();}
  else if(a==='pg-review')return true;
  else if(a==='pg-delete')remove(d.id);else if(a==='pg-restore')restore(d.id);else if(a==='pg-history')history(d.id);else if(a==='pg-member')memberPermissions(d.id);else if(a==='pg-replace')replace(d.id,d.member);
  return true;
 }

 function discard(){draft=null;selected=null;}
 function breadcrumb(){const name=selected?G.groupsFor(org()).find(g=>g.id===selected)?.name||'权限组详情':'新建权限组';return btn('权限组','pg-list','crumb-link')+'<span>/</span><b aria-current="page">'+esc(name)+'</b>';}
 return {page,bind,action,changed,discard,breadcrumb,memberPermissions,projectPermissions,groupFields,impactTable};
}
