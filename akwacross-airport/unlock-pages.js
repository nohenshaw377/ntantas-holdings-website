async function openLocked(code){const b=new Uint8Array(await (await fetch(LOCKED_FILE)).arrayBuffer());
const base=await crypto.subtle.importKey("raw",new TextEncoder().encode(code),"PBKDF2",false,["deriveKey"]);
const key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:b.slice(0,16),iterations:250000,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["decrypt"]);
return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(16,28)},key,b.slice(28))))}
function savedCode(){try{return sessionStorage.getItem("akwa-code")}catch(e){return null}}
