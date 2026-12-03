import test from 'node:test';
import assert from 'node:assert/strict';
import {bindApiKeyOrganization} from './src/api-key-binding.js';
import {seed,upgradePrototypeState} from './src/model.js';
test('keys bind once to an active organization and retain an immutable organization ID',()=>{
 const state=seed();upgradePrototypeState(state);state.profiles[state.user].keys=[{id:'key'}];
 const key=bindApiKeyOrganization(state,'key','paid');assert.equal(key.organizationId,'paid');
 assert.throws(()=>bindApiKeyOrganization(state,'key','free'),/不可修改/);assert.equal(key.organizationId,'paid');
});
test('missing, revoked or inaccessible keys and organizations cannot be bound',()=>{
 const state=seed();upgradePrototypeState(state);state.profiles[state.user].keys=[{id:'key'}];
 assert.throws(()=>bindApiKeyOrganization(state,'missing','paid'),/不存在/);
 state.orgs[1].members.find(m=>m.id===state.user).status='disabled';
 assert.throws(()=>bindApiKeyOrganization(state,'key','paid'),/有效/);
 assert.equal(state.profiles[state.user].keys[0].organizationId,undefined);
});
