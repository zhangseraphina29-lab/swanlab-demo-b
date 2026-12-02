import {storageTrendSeries,renderStorageTrend} from './storage-trend.js';
export function renderUsagePage({state:s,model,esc,btn,badge,fmt,date}){
 const org=model.currentOrg(s),r=model.checkCapacity(org);
 const known=Number.isFinite(org.used)&&Number.isFinite(org.capacity)&&org.capacity>0;
 const quantity=value=>Number.isFinite(value)?fmt(value)+' GB':'—';
 const link=(text,page)=>btn(text,'nav','small ghost',`data-page="${page}"`);
 const section=(title,body,action='')=>`<section class="billing-section"><div class="row between usage-section-heading"><h3>${title}</h3>${action}</div>${body}</section>`;
 const updated=org.usageUpdatedAt?date(org.usageUpdatedAt):'—';
 const warning=!known||r.status==='normal'?'':`<div class="billing-usage-alert" role="status"><strong>${r.status==='full'?'组织存储容量已满':'组织存储容量即将用尽'}</strong><p>${r.status==='full'?'新增实验和文件上传已暂停，可读取和清理已有数据。':'可管理项目存储，清理不再需要的数据'}${model.isOwner(s)?'':' 请联系组织 Owner 处理'}</p></div>`;
 const metric=(label,value)=>`<div><small>${label}</small><strong>${value}</strong></div>`;
 const recycleBytes=(org.recycle||[]).reduce((sum,p)=>sum+(Number.isFinite(p.bytes)?p.bytes:0),0);
 const archiveUsed=known?Math.min(Math.max(0,org.used),recycleBytes):0;
 const activeUsed=known?Math.max(0,org.used-archiveUsed):0;
 const storage=`<div class="billing-box">${warning}<div class="billing-usage-stats">${metric('已用存储',quantity(org.used))}${metric('总容量',quantity(org.capacity))}${metric('剩余容量',known?quantity(Math.max(0,org.capacity-org.used)):'—')}</div><div class="row between wrap">${badge(!known?'用量暂不可用':r.status==='full'?'容量已满':r.status==='warning'?'接近上限':'容量充足',!known?'':r.status==='normal'?'green':r.status==='full'?'red':'amber')}<span class="billing-secondary">当前占用快照 · 最近更新 ${esc(updated)}</span></div>${known?`<div class="bar ${r.status}" role="progressbar" aria-label="存储占用" aria-valuenow="${Math.min(100,Math.max(0,Math.round(r.ratio*100)))}" aria-valuemin="0" aria-valuemax="100" aria-valuetext="${quantity(org.used)} / ${quantity(org.capacity)}"><i class="storage-active" style="width:${Math.min(100,activeUsed/org.capacity*100)}%"></i><i class="storage-archived" style="width:${Math.max(0,Math.min(100-activeUsed/org.capacity*100,archiveUsed/org.capacity*100))}%"></i></div>`:''}<div class="usage-compact-facts storage-legend"><span><i class="storage-active"></i>项目 ${known?quantity(activeUsed):'—'}</span><span><i class="storage-archived"></i>归档 ${quantity(recycleBytes)}</span></div><div class="usage-compact-facts"><span>基础容量 ${known?quantity(org.capacity):'—'}</span><span>1 GB = 1,000,000,000 字节</span></div><div class="usage-compact-facts"><span>项目 ${org.projects.length} 个</span>${link('成员 '+org.members.filter(m=>m.status==='active').length+' 人','members')}</div></div>`;
 const projects=org.projects.filter(p=>model.canAccessProject(s,p,org));
 const details=projects.length?`<div class="tablewrap"><table><thead><tr><th>项目</th><th>当前存储</th><th>最近更新</th></tr></thead><tbody>${projects.map(p=>`<tr><td>${btn(esc(p.name),'usageProjectPreview','usage-project-link',`data-variant="text" data-id="${esc(p.id)}"`)}</td><td>${quantity(p.bytes)}</td><td class="member-date">${esc(date(p.lastExperimentAt||p.updated))}</td></tr>`).join('')}</tbody></table></div>`:'<div class="billing-empty">暂无可展示的项目存储</div>';
 const trend=renderStorageTrend({series:storageTrendSeries(org,s.now),esc,fmt});
 return section('当前资源',storage,`<div class="row wrap">${link('管理存储','projectAdmin')}</div>`) +section('存储占用趋势',trend)
 +section('按项目查看',details)
;
}
