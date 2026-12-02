import {seed,upgradePrototypeState} from './model.js';
import {ensureDemoApplications} from './organization-applications.js';

export function createPreviewData(original,mode){
 const state=structuredClone(original),fixtures=upgradePrototypeState(seed());
 state.previewDataMode=mode;
 if(mode==='filled')while(state.orgs.length<5){const i=state.orgs.length,org=structuredClone(fixtures.orgs[0]);org.id='preview-org-'+i;org.name='Research Team '+(i+1);org.deploymentMode=state.deploymentMode;org.projects=org.projects.map((project,index)=>({...project,id:org.id+'p'+index}));state.orgs.push(org);}
 for(const org of state.orgs){
  const sample=fixtures.orgs.find(item=>item.id===org.id)||fixtures.orgs[0];
  if(mode==='empty'){
   // Keep the signed-in identity for access checks while hiding list records.
   org.members=org.members.filter(member=>member.id===state.user);
   org.projects=[];org.recycle=[];org.permissionGroups=[];org.invites=[];
   org.linkInvites=[];org.joinApplications=[];org.recycledExperiments=[];org.storageHistory=[];org.used=0;
  }else{
   for(const member of (sample.members.length>=5?sample.members:fixtures.orgs[0].members)){if(!org.members.some(item=>item.id===member.id))org.members.push(structuredClone(member));}
   const names=['Language-Model-Evaluation','Vision-Benchmark','Retrieval-Study','Training-Baseline','Ablation-Experiments'];
   while(org.projects.length<5){const i=org.projects.length,template=sample.projects[i%sample.projects.length];org.projects.push({...structuredClone(template),id:org.id+'-preview-project-'+i,name:names[i],createdBy:state.user,createdAt:state.now,lastExperimentAt:state.now,lastExperimentBy:state.user,updated:state.now,experiments:i+5});}
   org.recycle??=[];
   while(org.recycle.length<5){const i=org.recycle.length;org.recycle.push({...structuredClone(org.projects[i%org.projects.length]),id:org.id+'-preview-archive-'+i,name:'Archived-Experiment-'+(i+1),deletedAt:state.now});}
   org.permissionGroups??=[];
   while(org.permissionGroups.length<5){const i=org.permissionGroups.length;org.permissionGroups.push({id:org.id+'-preview-role-'+i,name:'研究协作组 '+(i+1),memberIds:org.members.slice(0,5).map(member=>member.id),projects:{[org.projects[i%org.projects.length].id]:'贡献'},memberProjectRoles:{},createdAt:state.now,updatedAt:state.now});}
   org.storageHistory=Array.from({length:7},(_,i)=>({at:new Date(Date.parse(state.now)-(6-i)*86400000).toISOString(),bytes:Math.round(org.projects.reduce((sum,p)=>sum+(p.bytes||0),0)*(.4+i*.1))}));
   org.used=[...org.projects,...org.recycle].reduce((sum,project)=>sum+(project.bytes||0),0);
   org.capacity=Math.max(org.capacity,org.used*2);
  }
 }
 for(const [id,profile] of Object.entries(state.profiles||{})){
  if(mode==='empty')profile.keys=[];
  else{profile.keys??=[];while(profile.keys.length<5){const i=profile.keys.length;profile.keys.push({id:'preview-key-'+id+'-'+i,name:'研究凭证 '+(i+1),value:'demo_preview_key_'+i,createdAt:state.now});}}
 }
 ensureDemoApplications(state);
 upgradePrototypeState(state);
 return state;
}
