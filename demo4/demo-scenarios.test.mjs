import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from './src/model.js';
import * as G from './src/permission-groups.js';

function scenario(mode){const s=M.seed();s.deploymentMode=mode;M.upgradePrototypeState(s);for(const org of s.orgs)org.deploymentMode=mode;return s;}
test('public dataset allows 100 members and private dataset has no member limit',()=>{
 for(const mode of ['public','private']){const s=scenario(mode),org=M.currentOrg(s);assert.equal(M.memberLimit(org,mode),mode==='public'?100:Infinity);org.paid=false;M.createInviteLink(s,'查看者');assert.equal(org.linkInvites.at(-1).role,'查看者');}
 const s=scenario('public'),org=M.currentOrg(s);org.members=Array.from({length:100},(_,i)=>({id:i?'member'+i:'u0',name:'Member '+i,email:`m${i}@example.com`,role:i?'贡献者':'Owner',status:'active'}));org.invites=[];assert.throws(()=>M.redeemInviteLink(s,M.createInviteLink(s,'贡献者').id,'new@example.com'),/名额已满/);
});
test('private permission groups do not require a paid plan, public rejects new groups',()=>{
 const s=scenario('private'),org=M.currentOrg(s);org.paid=false;const g=G.savePermissionGroup(s,org,{name:'研究组',memberIds:['u3'],projects:{[org.projects[0].id]:'查看'}});assert.equal(g.name,'研究组');
 org.deploymentMode='public';s.deploymentMode='public';assert.throws(()=>G.savePermissionGroup(s,org,{name:'另一组',memberIds:[],projects:{}}),/当前数据集不支持自定义角色/);
});
test('invitation links retain the selected role and enforce owner-only administrator invitations',()=>{
 const s=scenario('public');for(const role of ['贡献者','查看者','管理员'])assert.equal(M.createInviteLink(s,role).role,role);s.user='u1';assert.throws(()=>M.createInviteLink(s,'管理员'),/无权/);
});
test('public project authorization is available without a purchase flow',()=>{
 const s=scenario('public');const project=M.saveProjectWithPermissions(s,null,{name:'new-project',desc:'',scope:'MEMBERS',members:{u0:'管理',u3:'查看'},tags:[]},{});assert.equal(project.members.u3,'查看');
});

test('login requires organization choice for multiple active memberships and validates the destination',()=>{
 const s=scenario('private');M.finishLogin(s);assert.equal(s.page,'selectOrganization');
 assert.equal(M.loginOrganizations(s).length,3);
 M.enterLoginOrganization(s,'paid');assert.equal(s.orgId,'paid');assert.equal(s.page,'orgOverview');
 s.orgs.find(o=>o.id==='free').members.find(m=>m.id===s.user).status='disabled';
 assert.throws(()=>M.enterLoginOrganization(s,'free'),/无法进入/);
 s.orgs.find(o=>o.id==='trial').members.find(m=>m.id===s.user).status='disabled';
 M.finishLogin(s);assert.equal(s.page,'orgOverview');assert.equal(s.orgId,'paid');
});
