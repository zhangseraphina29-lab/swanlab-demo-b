import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from './src/model.js';
import * as G from './src/permission-groups.js';
import * as J from './src/organization-applications.js';
import * as I from './src/invitation-reception.js';
import * as B from './src/bulk-management.js';
import {resolveIdentity} from './src/account-identity.js';
const state=(mode='public')=>{const s=M.seed();s.deploymentMode=mode;M.upgradePrototypeState(s);for(const o of s.orgs)o.deploymentMode=mode;return s;};
const fullOrg=s=>{const o=M.currentOrg(s);while(o.members.length<15){const id='extra'+o.members.length;o.members.push({id,name:id,email:id+'@example.com',status:'active',role:'查看者'});}return o;};

test('public login, invitation and applications identify the same phone account',()=>{
 const s=state(),person=M.currentOrg(s).members[2];
 assert.throws(()=>resolveIdentity(s,{name:'测试',email:person.email}),/电话/);
 assert.equal(resolveIdentity(s,{name:'测试',phone:person.phone.replace('+86','+86 ')}).existing.id,person.id);
 I.loginForInvitation(s,'测试','',person.phone);assert.equal(s.user,person.id);
 s.registration={name:person.name,phone:person.phone};const application=J.submitApplication(s,'trial','参与评测');
 assert.equal(application.email,person.email);assert.equal(application.phone,person.phone);
 assert.throws(()=>J.submitApplication(s,'trial'),/重复申请/);
});

test('frozen members occupy slots; invitations do not; all acceptance paths enforce 15',()=>{
 const s=state(),o=fullOrg(s);o.members[2].status='disabled';
 const link=M.createInviteLink(s,'贡献者');
 o.invites.push({id:'quota-invite',email:'new@example.com',role:'贡献者',status:'pending',expires:link.expires});
 assert.equal(M.countMemberSlots(o),15);
 assert.throws(()=>M.redeemInviteLink(s,link.id,'new@example.com'),/名额/);
 assert.throws(()=>M.acceptInvite(s,'quota-invite','new@example.com'),/名额/);
 o.joinApplications=[{id:'quota-application',email:'new@example.com',name:'新成员',status:'pending'}];
 assert.throws(()=>J.reviewApplication(s,'quota-application','approved'),/名额/);
 assert.equal(o.joinApplications[0].status,'pending');
 M.setMemberStatus(s,'u2','active');assert.equal(M.countMemberSlots(o),15);
 s.deploymentMode='private';assert.equal(M.memberLimit(o,s.deploymentMode),Infinity);
 M.redeemInviteLink(s,link.id,'new@example.com');assert.equal(M.countMemberSlots(o),16);
});

test('invitation expires exactly at 48 hours and revoked links cannot be redeemed',()=>{
 const s=state(),link=M.createInviteLink(s,'查看者');
 assert.equal(Date.parse(link.expires)-Date.parse(s.now),48*3600000);
 s.now=link.expires;assert.throws(()=>M.redeemInviteLink(s,link.id,'new@example.com'),/失效/);
 const next=M.createInviteLink(s,'查看者');next.status='revoked';assert.throws(()=>M.redeemInviteLink(s,next.id,'new@example.com'),/失效/);
});

test('specified view grant, public member baseline and governance authorization stay independent',()=>{
 const s=state('private'),o=M.currentOrg(s),p=o.projects[2];s.user='u2';
 assert.equal(G.effectivePermission(o,p,s.user).role,'查看');assert.equal(M.canArchiveProject(s,p),false);
 p.scope='PUBLIC_READONLY';assert.equal(G.effectivePermission(o,p,s.user).role,'贡献');
 s.user='u0';delete p.members.u0;assert.equal(M.canPerformAction(s,'authorize',p),true);
});

test('legacy grants survive joining, transfer and source deletion without organization slots',()=>{
 const s=state('private'),o=M.currentOrg(s),p=o.projects[2],c=o.legacyCollaborators.find(c=>c.grants.some(g=>g.projectId===p.id));
 const slots=M.countMemberSlots(o);s.user=c.id;
 assert.equal(M.canPerformAction(s,'manage',p),true);assert.equal(M.countMemberSlots(o),slots);
 const joined=M.redeemInviteLink(s,M.createInviteLink({...s,user:'u0'},'查看者').id,c.email);c.status='added';
 assert.equal(G.effectivePermission(o,p,joined.id).role,'管理');
 s.user='u0';const target=s.orgs[2];target.projects=[];target.capacity=1e11;target.used=0;
 M.transferProject(s,p.id,o.id,target.id,false);
 assert.equal(G.effectivePermission(target,p,c.id).role,'管理');assert.equal(c.grants.some(g=>g.projectId===p.id),false);
 target.legacyCollaborators.find(x=>x.id===c.id).grants=[];assert.equal(G.effectivePermission(target,p,c.id).role,'无权限');
});

test('archive and batch restore use effective project write; denied batch leaves all projects unchanged',()=>{
 const s=state('private'),o=M.currentOrg(s),p=o.projects[0],restricted=o.projects[3];s.user='u2';
 assert.throws(()=>B.archiveProjects(s,[p.id,restricted.id]),/权限/);assert.ok(M.currentOrg(s).projects.some(x=>x.id===p.id));
 B.archiveProjects(s,[p.id]);B.restoreProjects(s,[p.id]);assert.ok(M.currentOrg(s).projects.some(x=>x.id===p.id));
 assert.throws(()=>B.purgeProjects(s,[]),/选择/);
 s.user='u3';M.currentOrg(s).projects.find(x=>x.id===p.id).members.u3='管理';assert.equal(M.canAccessArchive(s),true);M.recycleProject(s,p.id);
 assert.throws(()=>M.purgeProject(s,p.id),/组织管理者/);
});

test('rejected applicants can reapply, pending duplicates cannot, history is retained',()=>{
 const s=state(),o=M.currentOrg(s);s.registration={name:'申请人',phone:'+8613999999999'};
 const first=J.submitApplication(s,o.id,'第一次');J.reviewApplication(s,first.id,'rejected');
 const second=J.submitApplication(s,o.id,'补充说明');assert.notEqual(second.id,first.id);assert.equal(o.joinApplications.length,2);
 assert.throws(()=>J.submitApplication(s,o.id),/重复申请/);assert.equal(first.status,'rejected');
});

test('leaving the last active organization opens creation and joining guidance',()=>{
 const s=state();s.orgs=s.orgs.slice(0,1);s.user='u3';M.leaveOrganization(s,s.orgId);
 assert.equal(s.registration.step,'organizations');assert.equal(s.registration.phone,'+8613800000003');
});
