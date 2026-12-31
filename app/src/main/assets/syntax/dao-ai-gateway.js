(function(root){
"use strict";
const KEY="dao.ai.gateway.endpoint.v1";
function endpoint(){try{return localStorage.getItem(KEY)||"";}catch(_){return"";}}
function configure(value){const url=String(value||"").trim();if(url){const parsed=new URL(url);if(parsed.protocol!=="https:"&&parsed.hostname!=="localhost"&&parsed.hostname!=="127.0.0.1")throw new Error("Brama AI musi używać HTTPS (wyjątek: localhost).");}try{if(url)localStorage.setItem(KEY,url);else localStorage.removeItem(KEY);}catch(_){throw new Error("Nie można zapisać ustawienia bramy AI.");}return url;}
async function send(messages,context){const url=endpoint();if(!url)throw new Error("Najpierw skonfiguruj adres własnego, zabezpieczonego serwera DAO AI Gateway.");const response=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({protocol:"dao-ai-gateway/1",client:"DAO-Android",messages,context:context||{}})});if(!response.ok)throw new Error("Brama AI zwróciła HTTP "+response.status);const data=await response.json();const reply=data.reply??data.output_text??data.choices?.[0]?.message?.content;if(typeof reply!=="string"||!reply.trim())throw new Error("Odpowiedź bramy nie zawiera pola reply / output_text / choices[0].message.content.");return{reply,model:data.model||"provider-not-reported",usage:data.usage||null,provenance:data.provenance||null};}
const api={version:"0.1.0",endpoint,configure,send};
if(typeof module!=="undefined"&&module.exports)module.exports=api;if(root)root.DAOAIGateway=api;
})(typeof window!=="undefined"?window:null);
