import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from './src/model.js';
import {createPermissionGroupsUI} from './src/permission-groups-ui.js';

function node(){return {value:'',textContent:'',hidden:true,checked:false,scrollTop:0,attrs:{},classList:{add(){}},setAttribute(k,v){this.attrs[k]=v;},focus(){this.focused=true;},setSelectionRange(){},addEventListener(){}};}
function fixture(){
 const s=M.upgradePrototypeState(M.seed()),o=M.currentOrg(s);o.paid=true;
 const elements=Object.fromEntries(['#pg-form','#pg-name','#pg-name-error','#pg-save-error','[data-action="pg-commit"]'].map(key=>[key,node()])),dialogs=[];
 const root={querySelector:selector=>elements[selector]||null,querySelectorAll:()=>[]};
 const ui=createPermissionGroupsUI({state:()=>s,org:()=>o,model:M,esc:String,btn:(text,action,cls='',extra='')=>`<button data-action="${action}" ${extra}>${text}</button>`,head:(title,_,actions)=>title+actions,empty:String,badge:String,icon:()=>'',date:String,close:()=>{},render:()=>{},save:()=>{},toast:()=>{},formError:()=>{},modal:(title,body,foot,setup)=>{
  const controls={},picks=[...body.matchAll(/<input type="checkbox" data-pg-pick="([^"]+)"([^>]*)>/g)].map(([,id,attrs])=>({...node(),dataset:{pgPick:id},checked:attrs.includes('checked'),disabled:attrs.includes('disabled')}));
  const personal=[...body.matchAll(/data-pg-personal="([^"]+)"/g)].map(([,id])=>({...node(),dataset:{pgPersonal:id}}));
  const dialog={...node(),querySelector:selector=>controls[selector]??=(selector==='[data-action="pg-commit"]'?elements[selector]:node()),querySelectorAll:selector=>selector==='[data-pg-pick]'?picks:selector==='[data-pg-personal]'?personal:[]};
  elements['#modal']=dialog;dialogs.push({title,body,foot,dialog,picks,personal});setup?.(dialog);
 }});
 ui.action('pg-new',{});ui.bind(root);return {s,o,elements,root,dialogs,ui};
}
function run(fn){const previous=globalThis.document;try{const f=fixture();globalThis.document=f.root;fn(f);}finally{globalThis.document=previous;}}
function add(f,panel,ids){f.ui.action('pg-picker-open',{panel});for(const id of ids){const box=f.dialogs.at(-1).picks.find(x=>x.dataset.pgPick===id);box.checked=true;box.onchange();}f.dialogs.at(-1).dialog.querySelector('[data-action="pg-picker-confirm"]').onclick();}

test('name errors persist, then corrected form previews and saves',()=>run(f=>{
 f.elements['#pg-form'].onsubmit({preventDefault(){}});assert.match(f.elements['#pg-name-error'].textContent,/名称必填/);assert(f.elements['#pg-name'].focused);
 f.elements['#pg-name'].value='有效组';f.elements['#pg-name'].oninput({target:f.elements['#pg-name']});f.elements['#pg-form'].onsubmit({preventDefault(){}});
 assert.equal(f.dialogs.at(-1).title,'确认自定义角色变更');f.elements['[data-action="pg-commit"]'].onclick();assert(f.o.permissionGroups.some(g=>g.name==='有效组'));
}));

test('picker stages selection, cancellation leaves main form untouched and confirm applies it',()=>run(f=>{
 assert(!f.ui.page(true).includes('data-pg-pick='));
 f.ui.action('pg-picker-open',{panel:'members'});let box=f.dialogs.at(-1).picks[0];box.checked=true;box.onchange();
 assert.match(f.ui.page(true),/＋ 添加成员/);
 f.ui.action('pg-picker-open',{panel:'members'});assert(!f.dialogs.at(-1).picks[0].checked);
 add(f,'members',['u2']);assert(f.ui.page(true).includes('张楠'));f.ui.action('pg-inspect',{id:'u2'});assert.match(f.ui.page(true),/继承组权限/);
}));

test('drawer search and header select all only add eligible results and preserve selections across searches',()=>run(f=>{
 f.ui.action('pg-picker-open',{panel:'members'});let input=f.dialogs.at(-1).dialog.querySelector('#pg-picker-search');input.value='陈雨';input.oninput();
 assert.equal(f.dialogs.at(-1).picks.length,1);let all=f.dialogs.at(-1).dialog.querySelector('#pg-picker-all');all.checked=true;all.onchange();
 input=f.dialogs.at(-1).dialog.querySelector('#pg-picker-search');input.value='张楠';input.oninput();all=f.dialogs.at(-1).dialog.querySelector('#pg-picker-all');all.checked=true;all.onchange();
 f.dialogs.at(-1).dialog.querySelector('[data-action="pg-picker-confirm"]').onclick();assert.match(f.ui.page(true),/2 位成员/);
 f.s.user='u1';f.ui.action('pg-picker-open',{panel:'projects'});all=f.dialogs.at(-1).dialog.querySelector('#pg-picker-all');all.checked=true;all.onchange();f.dialogs.at(-1).dialog.querySelector('[data-action="pg-picker-confirm"]').onclick();
 const html=f.ui.page(true);assert(!html.includes(`data-pg-role="${f.o.projects[0].id}"`));assert(html.includes(`data-pg-role="${f.o.projects[3].id}"`));
}));

test('individual roles apply only on confirmation and persist through group save',()=>run(f=>{
 add(f,'members',['u2']);add(f,'projects',[f.o.projects[0].id]);
 f.ui.action('pg-personal-roles',{id:'u2'});let select=f.dialogs.at(-1).personal[0];select.value='贡献';select.onchange();assert(!f.ui.page(true).includes('class="badge">单独设置'));
 f.dialogs.at(-1).dialog.querySelector('[data-action="pg-personal-confirm"]').onclick();assert(f.ui.page(true).includes('class="badge">单独设置'));
 f.elements['#pg-name'].value='个人自定义角色';f.elements['#pg-form'].onsubmit({preventDefault(){}});f.elements['[data-action="pg-commit"]'].onclick();
 const group=f.o.permissionGroups.find(g=>g.name==='个人自定义角色');assert.equal(group.memberProjectRoles.u2[f.o.projects[0].id],'贡献');assert.equal(group.projects[f.o.projects[0].id],'查看');
}));

test('project custom roles are private-only and show six avatars plus the complete member roster',()=>run(f=>{
 assert.equal(f.ui.groupFields(f.o.projects[0]),'');
 f.o.deploymentMode='private';
 f.o.permissionGroups=[{id:'role-nine',name:'研究角色',memberIds:f.o.members.map(m=>m.id),projects:{[f.o.projects[0].id]:'贡献'}}];
 const html=f.ui.groupFields(f.o.projects[0]);
 assert.match(html,/<h3>自定义角色<\/h3>/);
 assert.equal((html.match(/<span class="avatar">/g)||[]).length,6);
 assert.match(html,/project-role-overflow/);
 assert.match(html,/全部成员 · 9/);
 for(const member of f.o.members)assert(html.includes(member.name));
 assert.match(html,/name="grole-role-nine"/);
 assert.match(html,/<option selected>贡献<\/option>/);
 assert(!html.includes('付费'));
}));
