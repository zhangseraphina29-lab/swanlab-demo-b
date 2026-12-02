export function ensureAvatarInitial(profile) {
 if (profile.avatarInitial == null) profile.avatarInitial = Array.from((profile.name || '用户').trim())[0] || '用';
 return profile.avatarInitial;
}
export function avatarInitial(profile) {
 return ensureAvatarInitial(profile);
}
