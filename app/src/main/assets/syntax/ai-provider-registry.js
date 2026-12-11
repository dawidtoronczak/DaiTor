/* SYNTAX AI Provider Registry 0.1.0 — metadata only, no credentials */
(function(root){
 "use strict";
 const providers=[
  {id:"chatgpt_siwc",name:"ChatGPT via Sign in with ChatGPT",kind:"oauth_plan",state:"ELIGIBILITY_DEPENDENT",capabilities:["text","multiturn","tool_use"],description:"Oficjalny przepływ konta ChatGPT; użycie planu zależy od kwalifikacji konta, aplikacji i przyznanych zgód. Nie daje dostępu do historii rozmów ChatGPT."},
  {id:"openai_api",name:"OpenAI API",kind:"api",state:"NOT_CONFIGURED",capabilities:["text","structured_output","tools","vision","audio"],description:"Bezpośrednie połączenie z API OpenAI. Rozliczanie API jest odrębne od abonamentu ChatGPT."},
  {id:"openai_compatible",name:"OpenAI-compatible endpoint",kind:"endpoint",state:"NOT_CONFIGURED",capabilities:["text"],description:"Wspólny adapter dla lokalnych i zdalnych serwerów udostępniających zgodny interfejs API; sam adres nie oznacza, że model jest open source."}
 ];
 function list(){return providers.map(p=>({...p,capabilities:[...p.capabilities]}));}
 function validateEndpoint(name,url){
  const errors=[];
  if(typeof name!=="string"||!name.trim())errors.push("Nazwa źródła jest wymagana.");
  if(typeof url!=="string")errors.push("Adres źródła jest wymagany.");
  else{try{const u=new URL(url);if(!["http:","https:"].includes(u.protocol))errors.push("Dozwolone są wyłącznie HTTP/HTTPS.");if(u.username||u.password)errors.push("Nie umieszczaj danych logowania w adresie.");}catch(e){errors.push("Nieprawidłowy adres URL.");}}
  return {valid:errors.length===0,errors};
 }
 root.SyntaxAIProviderRegistry=Object.freeze({list,validateEndpoint});
})(typeof globalThis!=="undefined"?globalThis:this);
