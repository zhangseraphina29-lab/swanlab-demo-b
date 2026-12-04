export function setExplicitAccess(draft,kind,id,checked,role='查看'){
 const next={direct:new Map(draft.direct),groups:new Map(draft.groups)};
 const target=kind==='group'?next.groups:next.direct;
 if(checked)target.set(id,target.get(id)||role);
 else target.delete(id);
 return next;
}
