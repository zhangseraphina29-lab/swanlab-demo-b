import test from 'node:test';
import assert from 'node:assert/strict';
import {setExplicitAccess} from './src/project-access-selection.js';
const draft=()=>({direct:new Map([['a','贡献']]),groups:new Map([['one','管理']])});
test('removing a role removes only that explicit source without materializing member grants',()=>{
 const initial=draft(),next=setExplicitAccess(initial,'group','one',false);
 assert.equal(next.groups.size,0);assert.deepEqual([...next.direct],[['a','贡献']]);assert.equal(initial.groups.size,1);
});
test('removing personal access preserves independently granted roles',()=>{
 const next=setExplicitAccess(draft(),'member','a',false);
 assert.equal(next.direct.size,0);assert.equal(next.groups.get('one'),'管理');
});
test('adding a role preserves all independent personal grants',()=>{
 const next=setExplicitAccess(draft(),'group','two',true,'查看');
 assert.equal(next.direct.get('a'),'贡献');assert.equal(next.groups.get('two'),'查看');assert.equal(next.groups.get('one'),'管理');
});
test('adding a person never adds other people or roles and retains an existing stronger grant',()=>{
 const initial=draft(),next=setExplicitAccess(initial,'member','b',true,'查看');
 assert.deepEqual([...next.direct],[['a','贡献'],['b','查看']]);assert.equal(next.groups.size,1);
 assert.equal(setExplicitAccess(next,'member','a',true,'查看').direct.get('a'),'贡献');assert.equal(initial.direct.size,1);
});
