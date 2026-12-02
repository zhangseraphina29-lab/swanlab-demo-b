import * as G from './permission-groups.js';
export function createPermissionGroupsUI({state,org,model,esc,btn,badge,head,empty,modal,close,render,save,toast,formError,icon,date,avatarInitial=m=>Array.from(m.name||m.id)[0],avatarUrl=()=>null}) {
 let inspectedMember=null,selected=null,draft=null,search='',refreshRevision=0,base='',nameError='',saveError='';
 const username=m=>state().profiles?.[m.id]?.username||m.username||m.email?.split('@')[0]||m.id;
 const roleLabel=role=>({'管理':'管理员','贡献':'贡献者','查看':'查看者'}[role]||role);
 const changed=()=>draft&&JSON.stringify(draft)!==base;
 const groupLink=g=>btn(esc(g.name),'pg-open','small ghost',`data-id="${esc(g.id)}"`);
 const sources=items=>items.map(x=>x.kind==='group'?groupLink({id:x.id,name:x.name})+`<span class="muted"> · ${esc(x.role)}</span>`:`<span>${esc(x.name)} · ${esc(x.role)}</span>`).join('、')||'无其他授权';
 function open(id){if(changed()&&!window.confirm('自定义角色尚未保存，放弃更改？'))return;selected=id||null;inspectedMember=null;nameError='';saveError='';draft=G.groupDraft(org(),id);base=JSON.stringify(draft);close();state().page='permissionGroup';render();}
 const permissionLabel=(role,actions)=>role==='查看'&&actions&&!actions.includes('media')?'仅公开概览':roleLabel(role);
 function grantEffectMarkup(rows){return `<details class="pg-effective-hint"><summary>最终有效权限 · ${rows.filter(r=>r.unchanged).length} 人无新增权限</summary><ul>${rows.map(r=>`<li><span>${esc(r.name)}</span><span>${esc(permissionLabel(r.after,r.actions))}${r.unchanged?' · 无新增权限':''}</span></li>`).join('')||'<li>暂无有效成员</li>'}</ul></details>`;}
 function impactTable(rows){return rows.length?`<div class="tablewrap permission-impact"><table><thead><tr><th>成员 / 项目</th><th>变更前 → 变更后</th><th>变更后剩余权限 / 来源</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.member)}<small>${esc(r.project)}</small></td><td>${esc(permissionLabel(r.before,r.beforeActions))} → ${esc(permissionLabel(r.after,r.afterActions))}</td><td>${r.sources.map(x=>esc(x.name)+' · '+esc(x.kind==='public'?'仅公开概览':roleLabel(x.role))).join('、')||'无剩余权限'}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">有效权限保持不变</p>';}

 function page(detail=false){const o=org();if(!model.isManager(state()))return empty('无权限','仅组织 Owner / 管理员可维护自定义角色。');
 const avatar=m=>`<span class="avatar" title="${esc(m.name)}">${esc(avatarInitial(m))}</span>`;
 if(!detail){const groups=G.groupsFor(o).filter(g=>g.name.toLowerCase().includes(search.toLowerCase()));return head('自定义角色','',btn(icon('plus')+' 新建自定义角色',(o.deploymentMode?o.deploymentMode==='private':o.paid)?'pg-new':'pg-upgrade','primary'))+`<div class="toolbar pg-toolbar"><label class="search pg-search">${icon('search')}<input type="search" id="pg-search" aria-label="搜索自定义角色" placeholder="搜索自定义角色…" value="${esc(search)}"></label></div>`+(groups.length?`<div class="pg-relations">${groups.map(g=>{const people=g.memberIds.map(id=>G.activeMember(o,id)).filter(Boolean);return `<article class="pg-relation-card"><header><h3>${esc(g.name)}</h3><div class="pg-table-actions">${btn('管理自定义角色','pg-open','small ghost',`data-variant="text" data-id="${esc(g.id)}"`)}${btn('删除','pg-delete','small ghost danger',`data-variant="text" data-id="${esc(g.id)}"`)}</div></header><div class="pg-relation-body"><div class="pg-relation-people"><div class="pg-avatar-stack">${people.slice(0,5).map(avatar).join('')}${people.length>5?`<span class="avatar pg-avatar-overflow" tabindex="0" aria-label="${esc(people.map(m=>m.name).join('、'))}" title="${esc(people.map(m=>m.name).join('、'))}">…</span>`:''}</div><span>${people.length} 位成员</span></div><span class="pg-flow-arrow" aria-hidden="true">→</span><div class="pg-relation-projects">${Object.entries(g.projects).filter(([id])=>o.projects.some(p=>p.id===id)).map(([id,role])=>`<span class="pg-project-grant">${esc(o.projects.find(p=>p.id===id).name)} <span class="badge">${esc(({查看:"可查看",管理:"可管理",贡献:"可贡献"})[role]||role)}</span></span>`).join('')||'<span class="muted">未添加项目</span>'}</div></div></article>`;}).join('')}</div>`:empty(search?'没有匹配的自定义角色':'暂无自定义角色','',search?'':btn('添加成员 → 授权项目','pg-new','primary')));}
 if(!draft){draft=G.groupDraft(o,selected);base=JSON.stringify(draft);}
 if(!draft.memberIds.includes(inspectedMember))inspectedMember=null;
 const inspected=o.members.find(m=>m.id===inspectedMember),projects=[...o.projects,...(o.recycle||[]).filter(p=>draft.projects[p.id])];
 const members=draft.memberIds.map(id=>{const m=o.members.find(m=>m.id===id)||{id,name:id},custom=Object.keys(draft.memberProjectRoles?.[id]||{}).length;return `<div class="pg-member-node ${id===inspectedMember?'is-selected':''}"><button type="button" class="pg-member-select" data-action="pg-inspect" data-id="${esc(id)}" aria-pressed="${id===inspectedMember}">${avatar(m)}<span><strong>${esc(m.name)}</strong><small>@${esc(username(m))}</small></span>${custom?'<span class="badge">单独设置</span>':''}</button>${btn(icon('close'),'pg-unselect-member','small ghost',`data-id="${esc(id)}" aria-label="移除成员${esc(m.name)}"`)}</div>`;}).join('');
 const projectRows=Object.entries(draft.projects).map(([id,role])=>{const p=projects.find(p=>p.id===id),override=inspectedMember&&draft.memberProjectRoles?.[inspectedMember]?.[id];return `<div class="pg-project-node"><div class="pg-project-node-name"><strong>${esc(p?.name||id)}</strong>${p&&!o.projects.includes(p)?'<small>已归档</small>':''}</div>${inspected?`<span class="badge">${esc(G.projectRoleForMember(inspected,override||role))}</span>${override?'<small class="pg-custom-role">单独设置</small>':''}`:`<select data-pg-role="${esc(id)}" aria-label="${esc(p?.name||id)}的组项目角色">${G.PROJECT_ROLES.map(r=>`<option ${r===role?'selected':''}>${r}</option>`).join('')}</select>`}${!inspected?btn(icon('close'),'pg-unselect-project','small ghost',`data-id="${esc(id)}" aria-label="移除项目${esc(p?.name||id)}"`):''}</div>${p?grantEffectMarkup(G.groupGrantEffects(o,p,{...draft,id:selected||'draft-group'})):''}`;}).join('');
 return head(btn(icon('arrowLeft'),'pg-list','small ghost pg-back','aria-label="返回自定义角色"')+(selected?'管理自定义角色':'新建自定义角色'),'')+`<div class="pg-form-layout"><form id="pg-form" class="pg-intro" novalidate><label class="field">自定义角色名称<input id="pg-name" aria-describedby="pg-name-error" aria-invalid="${!!nameError}" value="${esc(draft.name)}" maxlength="80" required placeholder="例如：算法一组"><span id="pg-name-error" class="field-error" aria-live="polite" ${nameError?'':'hidden'}>${esc(nameError)}</span></label><p id="pg-save-error" class="error" role="alert" ${saveError?'':'hidden'}>${esc(saveError)}</p></form><div class="pg-relationship-workspace"><section class="pg-main-section"><header class="pg-section-heading"><h3>成员 <span>${draft.memberIds.length}</span></h3>${btn(icon('plus')+' 成员','pg-picker-open','small','data-panel="members"')}</header><div class="pg-member-nodes">${members||'<div class="pg-form-empty">＋ 添加成员</div>'}</div></section><div class="pg-flow-connector" aria-hidden="true"><span>→</span></div><section class="pg-main-section"><header class="pg-section-heading"><h3>${inspected?esc(inspected.name)+'的项目权限':'项目权限'} <span>${Object.keys(draft.projects).length}</span></h3>${inspected?btn('返回组权限','pg-inspect-clear','small ghost'):btn(icon('plus')+' 项目','pg-picker-open','small','data-panel="projects"')}</header>${inspected?`<div class="pg-inspected-actions"><span class="badge">${Object.keys(draft.memberProjectRoles?.[inspectedMember]||{}).length?'含单独设置':'继承组权限'}</span>${btn('单独设置','pg-personal-roles','small ghost',`data-id="${esc(inspectedMember)}" ${Object.keys(draft.projects).length&&!['Owner','管理员'].includes(inspected.role)?'':'disabled'}`)}</div>`:''}<div class="pg-project-nodes">${projectRows||'<div class="pg-form-empty">＋ 添加项目</div>'}</div></section></div><footer class="pg-editor-footer"><span role="status">${draft.memberIds.length} 位成员 <span aria-hidden="true">→</span> ${Object.keys(draft.projects).length} 个项目</span><div class="row">${btn('取消','pg-list')}${btn('预览并保存','pg-review','primary','type="submit" form="pg-form"')}</div></footer></div>`;
 }
 function openPicker(panel){
  const members=panel!=='projects',o=org(),picked=new Set(),existing=new Set(members?draft.memberIds:Object.keys(draft.projects));let query='';
  const trigger=document.activeElement;
  const candidates=()=>members?o.members.filter(m=>m.status==='active'):o.projects;
  const allowed=item=>(o.deploymentMode?o.deploymentMode==='private':o.paid)&&(members||G.canAuthorize(o,item,state().user));
  const draw=(focusId,cursor,scrollTop=0)=>{
   const items=candidates().filter(item=>(members?item.name+' '+username(item):item.name).toLowerCase().includes(query.trim().toLowerCase())),eligible=items.filter(item=>!existing.has(item.id)&&allowed(item)),count=eligible.filter(item=>picked.has(item.id)).length;
   modal(members?'添加成员':'添加项目',`<div class="pg-picker-intro"><p>${members?'选择要加入自定义角色的组织成员。':'选择要授权的项目，添加后可设置项目角色。'}</p><span>已添加 ${existing.size} 项 · 待添加 <strong>${picked.size}</strong> 项</span></div><label class="search pg-drawer-search">${icon('search')}<input id="pg-picker-search" placeholder="${members?'搜索姓名或用户名':'搜索项目名称'}" aria-label="${members?'搜索成员姓名或用户名':'搜索项目名称'}" value="${esc(query)}"></label><div class="tablewrap pg-picker-results"><table><thead><tr><th><label class="checkrow"><input id="pg-picker-all" type="checkbox" aria-label="全选当前搜索结果" ${eligible.length&&count===eligible.length?'checked':''} ${eligible.length?'':'disabled'}><span>${members?'成员 / 用户名':'项目'}</span></label></th><th>${members?'组织角色':'状态'}</th></tr></thead><tbody>${items.map(item=>{const added=existing.has(item.id),disabled=added||!allowed(item);return `<tr class="${picked.has(item.id)?'pg-candidate-selected':''}"><td><label class="checkrow"><input type="checkbox" data-pg-pick="${esc(item.id)}" ${picked.has(item.id)||added?'checked':''} ${disabled?'disabled':''}><span>${esc(item.name)}${members?`<small>@${esc(username(item))}</small>`:''}</span></label></td><td>${added?'已添加':!allowed(item)?'无授权管理权':members?esc(item.role):'可添加'}</td></tr>`;}).join('')||'<tr><td colspan="2" class="pg-search-empty">没有匹配结果，请调整搜索词。</td></tr>'}</tbody></table></div>`,btn('取消','close')+btn(`确认添加${picked.size?' · '+picked.size:''}`,'pg-picker-confirm','primary',picked.size?'':'disabled'),dialog=>{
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
  if(['Owner','管理员'].includes(m.role))return toast('组织管理员的项目权限固定为管理');
  const roles={...(draft.memberProjectRoles?.[id]||{})};
  modal('设置成员权限',`<p><strong>${esc(m.name)}</strong> <span class="muted">@${esc(username(m))}</span></p><p class="pg-personal-help">默认继承组角色。单独设置只影响此成员在该项目中的组授权，不修改组织角色及其他授权来源。</p><div class="tablewrap"><table><thead><tr><th>项目</th><th>此成员的角色</th></tr></thead><tbody>${Object.entries(draft.projects).map(([pid,role])=>{const p=[...org().projects,...(org().recycle||[])].find(p=>p.id===pid);return `<tr><td>${esc(p?.name||pid)}</td><td><select data-pg-personal="${esc(pid)}" aria-label="${esc(p?.name||pid)}的成员角色"><option value="inherit" ${!roles[pid]?'selected':''}>继承组角色 · ${esc(G.projectRoleForMember(m,role))}</option>${G.allowedProjectRoles(m).map(r=>`<option value="${r}" ${roles[pid]===r?'selected':''}>${r}</option>`).join('')}</select></td></tr>`;}).join('')}</tbody></table></div>`,btn('取消','close')+btn('应用设置','pg-personal-confirm','primary'),dialog=>{
   dialog.classList.add('role-drawer','pg-picker-drawer');
   dialog.querySelectorAll('[data-pg-personal]').forEach(input=>input.onchange=()=>{if(input.value==='inherit')delete roles[input.dataset.pgPersonal];else roles[input.dataset.pgPersonal]=input.value;});
   dialog.querySelector('[data-action="pg-personal-confirm"]').onclick=()=>{draft.memberProjectRoles??={};if(Object.keys(roles).length)draft.memberProjectRoles[id]=roles;else delete draft.memberProjectRoles[id];close();refreshEditor(`[data-action="pg-personal-roles"][data-id="${id}"]`);};
  });
 }

 function unselect(id){draft.memberIds=draft.memberIds.filter(uid=>uid!==id);if(draft.memberProjectRoles)delete draft.memberProjectRoles[id];}
 function unselectProject(id){delete draft.projects[id];for(const roles of Object.values(draft.memberProjectRoles||{}))delete roles[id];}
 function review(){const field=document.querySelector('#pg-name');if(field)draft.name=field.value;showReviewError('');try{const o=org(),value=G.validateGroup(state(),o,draft,selected),rows=G.groupImpact(o,selected,value);modal('确认自定义角色变更',`<p><strong>${esc(value.name)}</strong> · ${value.memberIds.length} 位成员 · ${Object.keys(value.projects).length} 个项目</p><p>撤销后剩余权限如下，组织角色、可见范围及其他授权仍可能提供访问</p>${impactTable(rows)}`,btn('返回编辑','close')+btn('确认保存','pg-commit','primary'),()=>{document.querySelector('[data-action="pg-commit"]').onclick=()=>{try{const g=G.savePermissionGroup(state(),o,value,selected);selected=g.id;draft=G.groupDraft(o,g.id);base=JSON.stringify(draft);save();close();render();toast('自定义角色已保存')}catch(e){formError(e)}};});}catch(e){showReviewError(e.message);}}
 function remove(id){const o=org(),g=G.groupsFor(o).find(g=>g.id===id);if(!g)return;modal('删除自定义角色？',`<p>删除「${esc(g.name)}」仅撤销该组授权，保留成员、项目和实验。其他来源授予的权限仍保留。</p><p>${g.memberIds.length} 位成员 · ${Object.keys(g.projects).length} 个关联项目</p>${impactTable(G.groupImpact(o,id,null))}`,btn('取消','close')+btn('删除自定义角色','pg-delete-confirm','danger'),()=>{document.querySelector('[data-action="pg-delete-confirm"]').onclick=()=>{try{G.deletePermissionGroup(state(),o,id);draft=null;selected=null;state().page='permissionGroups';save();close();render()}catch(e){formError(e)}};});}
 function restore(id){try{
  const o=org(),value=G.previewGroupRestore(state(),o,id);
  modal('恢复自定义角色？',`<p>恢复「${esc(value.name)}」，重新授予 ${value.memberIds.length} 位有效成员在 ${Object.keys(value.projects).length} 个项目中的权限。</p><p class="muted">已离开或冻结的成员、已转移或彻底删除的项目不恢复关联；原有个人及其他组授权保留。</p>${impactTable(G.groupImpact(o,null,value))}`,btn('取消','close')+btn('确认恢复','pg-restore-confirm','primary'),()=>{document.querySelector('[data-action="pg-restore-confirm"]').onclick=()=>{try{G.restorePermissionGroup(state(),o,id);save();close();render();toast('自定义角色已恢复');}catch(e){formError(e)}};});
 }catch(e){toast(e.message);}}
 function memberPermissions(id){const o=org(),m=o.members.find(m=>m.id===id);if(!m||!model.isManager(state()))return;const projects=o.projects.filter(p=>G.permissionSources(o,p,id).length),groups=G.memberGroups(o,id),manager=['Owner','管理员'].includes(m.role);modal('成员的项目权限',`<div class="member-permission-identity"><strong>${esc(m.name)}</strong><span class="badge">${esc(m.role)}</span><small>@${esc(username(m))}</small></div>${groups.length?`<section class="member-permission-groups"><h3>所属自定义角色 <span class="muted">${groups.length}</span></h3><div class="pg-chips">${groups.map(groupLink).join('')}</div></section>`:''}${manager?'<p class="member-permission-summary">组织管理员在所有项目中拥有管理权限。</p>':''}<section class="member-permission-projects"><h3>项目权限 <span class="muted">${projects.length}</span></h3>${projects.map(p=>{const permission=G.effectivePermission(o,p,id);return `<article class="member-permission-project"><header><strong>${esc(p.name)}</strong><span class="badge">${esc(roleLabel(permission.role))}</span></header><details><summary>权限来源 <span class="muted">${permission.sources.length}</span></summary><ul>${permission.sources.map(source=>`<li><span>${source.kind==='group'?`<small class="muted">自定义角色</small> ${groupLink({id:source.id,name:source.name})}`:esc(source.kind==='governance'?'组织管理员权限':source.kind==='organization'?'组织成员权限':source.kind==='public'?'项目公开可见':'单独授予')}</span><span class="badge">${esc(roleLabel(source.role))}</span></li>`).join('')}</ul></details></article>`;}).join('')||'<div class="pg-form-empty">暂无项目权限</div>'}</section>`, '');document.querySelector('#modal').classList.add('role-drawer','project-permissions-drawer');}
 function projectPermissions(p){const o=org();return `<section class="pg-effective"><h3>有效成员与授权来源</h3><div class="tablewrap"><table><thead><tr><th>成员</th><th>组织角色</th><th>项目权限</th></tr></thead><tbody>${G.projectMemberIds(o,p).map(id=>{const m=G.activeMember(o,id),permission=G.effectivePermission(o,p,id),baseline=['Owner','管理员'].includes(m.role)?'管理':m.role==='贡献者'?'贡献':'查看',extraAuthorization=['Owner','管理员'].includes(m.role)&&permission.actions.includes('authorize'),same=baseline===permission.role&&!extraAuthorization,explanation=permission.sources.filter(x=>x.kind==='direct'||x.kind==='group').map(x=>`${x.name} · ${x.role}`).join('、');return `<tr><td>${esc(m.name)}</td><td><span class="badge">${esc(m.role)}</span></td><td><div class="pg-permission-tags"><span class="badge">${esc(roleLabel(permission.role))}</span>${same?'<span class="muted">与组织角色一致</span>':''}</div>${!same?`<small class="pg-permission-difference">${esc(extraAuthorization?'另有项目授权管理权；'+explanation:explanation||'按项目访问范围生效')}</small>`:''}${p.members[id]&&G.memberGroups(o,id).some(g=>g.projects[p.id])?`<details class="pg-permission-details"><summary>授权详情</summary>${sources(permission.sources)}${btn('替换直接授权','pg-replace','small ghost',`data-id="${esc(p.id)}" data-member="${esc(id)}"`)}</details>`:''}</td></tr>`}).join('')}</tbody></table></div></section>`;}
 function groupFields(p){
  const o=org();if(o.deploymentMode!=='private')return '';
  return `<section class="pg-project-groups"><h3>自定义角色</h3>${G.groupsFor(o).map(g=>{
   const members=g.memberIds.map(id=>o.members.find(m=>m.id===id)).filter(Boolean),selected=!!g.projects[p?.id];
   return `<article class="project-custom-role ${selected?'is-selected':''}" data-project-custom-role="${esc(g.id)}"><label class="checkrow project-custom-role-choice"><input type="checkbox" name="pgroup" value="${esc(g.id)}" ${selected?'checked':''} ${!model.isManager(state())?'disabled':''}><strong>${esc(g.name)}</strong><small>${members.length} 位成员</small></label><div class="project-custom-role-config" ${selected?'':'hidden'}><div class="project-role-roster" tabindex="0" aria-label="${esc(g.name)}的全部 ${members.length} 位成员"><div class="project-role-avatar-stack">${members.slice(0,6).map(m=>`<span class="avatar">${avatarUrl(m.id)?`<img src="${esc(avatarUrl(m.id))}" alt="${esc(m.name)}">`:esc(avatarInitial(m))}</span>`).join('')}${members.length>6?'<span class="avatar project-role-overflow" aria-hidden="true">…</span>':''}${members.length?'':'<span class="muted">暂无成员</span>'}</div><div class="project-role-roster-tooltip" role="tooltip"><strong>全部成员 · ${members.length}</strong><ul>${members.map(m=>`<li>${esc(m.name)} <small>@${esc(username(m))}${m.status==='disabled'?' · 已冻结':''}</small></li>`).join('')||'<li>暂无成员</li>'}</ul></div></div><label class="project-role-selector"><span>项目权限</span><select name="grole-${esc(g.id)}" aria-label="${esc(g.name)}的项目角色" ${!model.isManager(state())?'disabled':''}>${G.PROJECT_ROLES.map(role=>`<option ${role===(g.projects[p?.id]||'查看')?'selected':''}>${role}</option>`).join('')}</select></label></div><div class="project-group-effect" ${selected?'':'hidden'}></div></article>`;
  }).join('')||'<p class="muted">暂无自定义角色</p>'}</section>`;
 }

 function replace(pid,uid){const o=org(),p=o.projects.find(p=>p.id===pid);if(!p)return;const copy=structuredClone(p);delete copy.members[uid];const before=G.effectivePermission(o,p,uid),after=G.effectivePermission(o,copy,uid);modal('替换直接授权',`<p>移除 ${esc(G.activeMember(o,uid)?.name)} 在「${esc(p.name)}」的个人直接授权，保留自定义角色授权。</p>${impactTable([{member:G.activeMember(o,uid)?.name,project:p.name,before:before.role,after:after.role,sources:after.sources}])}`,btn('取消','close')+btn('确认替换','pg-replace-confirm','primary'),()=>{document.querySelector('[data-action="pg-replace-confirm"]').onclick=()=>{try{G.replaceDirectGrant(state(),o,p,uid);save();close();render();toast('直接授权已明确移除，组授权保留')}catch(e){formError(e)}};});}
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
  const field=root.querySelector('#pg-name');if(field)field.oninput=e=>{draft.name=e.target.value;if(nameError){const value=draft.name.trim();showReviewError(!value||value.length>80?'自定义角色名称必填，最多 80 字符':G.groupsFor(org()).some(g=>g.id!==selected&&g.name===value)?'组织内已有同名自定义角色':'');}};
  const searchInput=root.querySelector('#pg-search');if(searchInput)searchInput.oninput=e=>{search=e.target.value;const cursor=e.target.selectionStart;render();const next=document.querySelector('#pg-search');next.focus();next.setSelectionRange(cursor,cursor);};
  root.querySelectorAll('[data-pg-role]').forEach(el=>el.onchange=()=>{draft.projects[el.dataset.pgRole]=el.value;refreshEditor();});
 }
 function action(a,d){
  if(!a.startsWith('pg-'))return false;
  if(a==='pg-inspect'){inspectedMember=inspectedMember===d.id?null:d.id;refreshEditor();}
  else if(a==='pg-inspect-clear'){inspectedMember=null;refreshEditor();}
  else if(a==='pg-picker-open')openPicker(d.panel);
  else if(a==='pg-personal-roles')personalRoles(d.id);
  else if(a==='pg-new')open();else if(a==='pg-open')open(d.id);
  else if(a==='pg-upgrade'){state().page='usage';render();}
  else if(a==='pg-list'){if(changed()&&!window.confirm('自定义角色尚未保存，放弃更改？'))return true;draft=null;selected=null;state().page='permissionGroups';render();}
  else if(a==='pg-unselect-member'){unselect(d.id);refreshEditor();}
  else if(a==='pg-unselect-project'){unselectProject(d.id);refreshEditor();}
  else if(a==='pg-review')return true;
  else if(a==='pg-delete')remove(d.id);else if(a==='pg-restore')restore(d.id);else if(a==='pg-member')memberPermissions(d.id);else if(a==='pg-replace')replace(d.id,d.member);
  return true;
 }

 function discard(){draft=null;selected=null;search='';}
 function breadcrumb(){const name=selected?G.groupsFor(org()).find(g=>g.id===selected)?.name||'自定义角色详情':'新建自定义角色';return btn('自定义角色','pg-list','crumb-link')+'<span>/</span><b aria-current="page">'+esc(name)+'</b>';}
 return {page,bind,action,changed,discard,breadcrumb,memberPermissions,projectPermissions,groupFields,impactTable,grantEffectMarkup};
}
