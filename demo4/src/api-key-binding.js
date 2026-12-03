export function bindApiKeyOrganization(state,keyId,organizationId){
 const key=state.profiles?.[state.user]?.keys?.find(key=>key.id===keyId);
 if(!key)throw Error('API Key 不存在或已撤销');
 if(key.organizationId)throw Error('此 API Key 已绑定组织，不可修改');
 const org=state.orgs.find(org=>org.id===organizationId);
 if(!org||!org.members.some(member=>member.id===state.user&&member.status==='active'))throw Error('请选择已加入且有效的组织');
 key.organizationId=org.id;key.organizationName=org.name;
 return key;
}
