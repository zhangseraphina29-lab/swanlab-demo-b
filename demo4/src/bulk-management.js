import * as M from './model.js';

const uniqueIds=ids=>{const result=[...new Set(ids)];if(!result.length)throw Error('请先选择要操作的项目或成员');return result;};
function transaction(s,operation){const draft=structuredClone(s);if(draft.requestFailure)throw Error('操作失败，请重试');operation(draft);Object.assign(s,draft);}
export function canManageMember(s,id){const org=M.currentOrg(s),member=org.members.find(m=>m.id===id);return !!member&&M.isManager(s)&&member.role!=='Owner'&&(M.isOwner(s)||member.role!=='管理员');}
function checkMembers(s,ids){for(const id of ids)if(!canManageMember(s,id))throw Error('所选成员包含无权操作的成员');}
export function archiveProjects(s,ids){ids=uniqueIds(ids);transaction(s,draft=>ids.forEach(id=>M.recycleProject(draft,id)));}
export function purgeProjects(s,ids){ids=uniqueIds(ids);transaction(s,draft=>ids.forEach(id=>M.purgeProject(draft,id)));}
export function transferProjects(s,ids,targetId,includeMembers=false){ids=uniqueIds(ids);transaction(s,draft=>{const sourceId=draft.orgId;for(const id of ids){draft.orgId=sourceId;M.transferProject(draft,id,sourceId,targetId,includeMembers);}});}
export function freezeMembers(s,ids){ids=uniqueIds(ids);transaction(s,draft=>{checkMembers(draft,ids);ids.forEach(id=>M.setMemberStatus(draft,id,'disabled'));});}
export function transferMemberResources(s,ids,targetId){ids=uniqueIds(ids);transaction(s,draft=>{checkMembers(draft,ids);if(ids.includes(targetId))throw Error('接收成员不能在移除名单中');ids.forEach(id=>M.transferMemberResources(draft,id,targetId));});}
export function removeMembers(s,ids){ids=uniqueIds(ids);transaction(s,draft=>{checkMembers(draft,ids);if(ids.some(id=>M.memberOwnedProjects(draft,id).length))throw Error('请先转移所选成员的全部资源，再移除成员');for(const id of ids){const member=M.currentOrg(draft).members.find(m=>m.id===id);if(member.status==='active')M.setMemberStatus(draft,id,'disabled');M.removeMember(draft,id);}});}

export function restoreProjects(s,ids){ids=uniqueIds(ids);transaction(s,draft=>ids.forEach(id=>M.restoreProject(draft,id)));}
