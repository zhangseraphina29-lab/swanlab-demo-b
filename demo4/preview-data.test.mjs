import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from './src/model.js';
import {createPreviewData} from './src/preview-data.js';
import {organizationRecentUpdates,organizationOverviewStats} from './src/organization-overview.js';

test('empty preview clears page records but keeps the active identity and original data',()=>{
 const original=M.upgradePrototypeState(M.seed()),before=structuredClone(original),preview=createPreviewData(original,'empty');
 assert.deepEqual(original,before);
 assert.equal(M.isManager(preview),true);
 for(const org of preview.orgs){for(const field of ['projects','recycle','permissionGroups','invites','storageHistory'])assert.equal(org[field].length,0);assert.equal(org.used,0);}
 assert.equal(organizationOverviewStats(preview).members,0);
 assert.equal(organizationRecentUpdates(preview).projects.length,0);
 assert.equal(preview.profiles[preview.user].keys.length,0);
});

test('filled preview supplies at least five records and valid project relationships in both datasets',()=>{
 for(const mode of ['public','private']){
 const original=M.upgradePrototypeState(M.seed());original.deploymentMode=mode;
 const before=structuredClone(original),preview=createPreviewData(original,'filled');
 assert.ok(preview.orgs.length>=5);
 for(const org of preview.orgs){assert.ok(org.members.length>=5);assert.ok(org.projects.length>=5);assert.ok(org.recycle.length>=5);assert.ok(org.permissionGroups.length>=5);assert.ok(org.storageHistory.length>=5);for(const group of org.permissionGroups)for(const id of Object.keys(group.projects))assert.ok(org.projects.some(p=>p.id===id));}
 assert.equal(organizationRecentUpdates(preview).projects.length,5);
 assert.equal(organizationRecentUpdates(preview).experiments.length,5);
 assert.ok(preview.profiles[preview.user].keys.length>=5);
 preview.orgs[0].projects[0].name='Preview edit';
 assert.deepEqual(original,before);
 }
});
