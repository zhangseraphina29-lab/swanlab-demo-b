import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from './src/model.js';
const state=()=>{const s=M.seed();s.deploymentMode='private';M.upgradePrototypeState(s);return s;};

test('member resource handover preserves historical creator while changing current responsibility',()=>{
 const s=state(),o=M.currentOrg(s),p=o.projects[0];p.createdBy='u2';p.originalCreatedBy='u2';p.creatorName='张楠';
 M.recycleProject(s,p.id);const archived=o.recycle.find(x=>x.id===p.id);M.transferMemberResources(s,'u2','u3');
 assert.equal(archived.createdBy,'u3');assert.equal(archived.originalCreatedBy,'u2');assert.equal(archived.creatorName,'张楠');
 assert.equal(archived.members.u3,'管理');assert.equal(archived.responsibilityTransfers.length,1);
 assert.equal(M.memberOwnedProjects(s,'u2').length,0);assert.ok(M.memberOwnedProjects(s,'u3').some(x=>x.id===p.id));
});

test('cross-organization transfer preserves creator and assigns responsibility if creator is not imported',()=>{
 const s=state(),source=M.currentOrg(s),target=s.orgs[2],p=source.projects[0];
 p.createdBy='u2';p.originalCreatedBy='u2';p.creatorName='张楠';target.members=target.members.filter(m=>m.id!=='u2');target.projects=[];target.used=0;target.capacity=1e11;
 M.transferProject(s,p.id,source.id,target.id,false);
 assert.equal(p.originalCreatedBy,'u2');assert.equal(p.creatorName,'张楠');assert.equal(p.createdBy,target.owner);
 assert.equal(p.responsibilityTransfers[0].to,target.owner);
});

test('switching invitation identity atomically replaces the displayed link without invalidating unrelated links',()=>{
 const s=state(),unrelated=M.createInviteLink(s,'贡献者'),first=M.refreshInviteLink(s,'贡献者');
 const second=M.refreshInviteLink(s,'查看者',first.id);assert.equal(first.status,'revoked');assert.equal(second.role,'查看者');
 assert.equal(unrelated.status,'active');assert.throws(()=>M.redeemInviteLink(s,first.id,'new@example.com'),/失效/);
 const third=M.refreshInviteLink(s,'贡献者',second.id);assert.notEqual(third.id,first.id);assert.equal(second.status,'revoked');
 const accepted=M.redeemInviteLink(s,third.id,'new@example.com');assert.equal(accepted.role,'贡献者');
});

test('failed or unauthorized invitation refresh keeps the original link and records unchanged',()=>{
 const s=state(),first=M.refreshInviteLink(s,'贡献者'),o=M.currentOrg(s);s.requestFailure=true;
 const before=JSON.stringify(o.linkInvites);assert.throws(()=>M.refreshInviteLink(s,'查看者',first.id),/生成失败/);assert.equal(JSON.stringify(o.linkInvites),before);
 s.requestFailure=false;s.user='u1';assert.throws(()=>M.refreshInviteLink(s,'管理员',first.id),/无权/);assert.equal(JSON.stringify(o.linkInvites),before);
});
