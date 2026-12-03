import test from 'node:test';
import assert from 'node:assert/strict';
import {ensureAvatarInitial} from './src/avatar.js';
import {seed,upgradePrototypeState} from './src/model.js';

test('默认头像保留初始化时昵称的第一个字',()=>{
 const profile={name:'林知远'};
 assert.equal(ensureAvatarInitial(profile),'林');
 profile.name='陈雨';
 assert.equal(ensureAvatarInitial(profile),'林');
 assert.equal(ensureAvatarInitial(JSON.parse(JSON.stringify(profile))),'林');
});
test('历史账号迁移保存初始字，修改昵称和再次迁移都不覆盖',()=>{
 const state=seed();upgradePrototypeState(state);
 const profile=state.profiles[state.user];const initial=profile.avatarInitial;
 profile.name='新昵称';upgradePrototypeState(state);
 assert.equal(profile.avatarInitial,initial);
});
test('默认头像支持 Unicode 字符且保留上传头像',()=>{
 const profile={name:'🌟星星',avatar:'uploaded.png'};
 assert.equal(ensureAvatarInitial(profile),'🌟');
 assert.equal(profile.avatar,'uploaded.png');
});
