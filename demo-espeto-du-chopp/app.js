'use strict';
const tabs = [...document.querySelectorAll('[role="tab"]')];
const images=[...document.querySelectorAll('.category-image')];
// Fetch and decode each small, local image before the first category switch.
for(const photo of images){if(typeof photo.decode==='function')photo.decode().catch(()=>{});}

function selectTab(tab,focus=false){
 tabs.forEach(t=>{const chosen=t===tab;t.setAttribute('aria-selected',String(chosen));t.tabIndex=chosen?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!chosen;});
 images.forEach(photo=>{
  const active=photo.dataset.category===tab.id;
  photo.classList.toggle('is-active',active);
  if(active)photo.removeAttribute('aria-hidden');else photo.setAttribute('aria-hidden','true');
 });
 if(focus)tab.focus();
}
tabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>selectTab(tab));
 tab.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();selectTab(tabs[j],true);});
});
const topic=document.getElementById('topic'), details=document.getElementById('visit-details'), date=document.getElementById('date'), guests=document.getElementById('guests'), preview=document.getElementById('preview'), box=document.getElementById('message-box'), whatsapp=document.getElementById('whatsapp');
function localDate(){const pieces=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const m=Object.fromEntries(pieces.map(x=>[x.type,x.value]));return m.year+'-'+m.month+'-'+m.day;}
date.min=localDate();
function resetPreview(){box.hidden=true;whatsapp.href='https://wa.me/5531992415935';}
function updateTopic(){details.hidden=topic.value!=='visita';date.disabled=details.hidden;guests.disabled=details.hidden;resetPreview();}
topic.addEventListener('change',updateTopic);date.addEventListener('input',resetPreview);guests.addEventListener('change',resetPreview);
document.querySelectorAll('[data-topic]').forEach(a=>a.addEventListener('click',()=>{topic.value='cardapio';updateTopic();}));
function messageFor(choice,visitDate,party){
 if(choice==='cardapio')return 'Olá! Gostaria de consultar o cardápio atualizado do Espeto Du Chopp. Poderiam me informar as opções?';
 if(choice==='horario')return 'Olá! Gostaria de confirmar os horários de atendimento do Espeto Du Chopp. Obrigado!';
 const allowed=['1','2','3','4','5','6','7','8+'];if(!allowed.includes(party))throw Error('Quantidade inválida');
 let formatted='';if(visitDate){if(!/^\d{4}-\d{2}-\d{2}$/.test(visitDate)||visitDate<localDate())throw Error('Data inválida');const [y,m,d]=visitDate.split('-');const parsed=new Date(visitDate+'T12:00:00Z');if(Number.isNaN(parsed.valueOf())||parsed.toISOString().slice(0,10)!==visitDate)throw Error('Data inválida');formatted=' no dia '+d+'/'+m+'/'+y;}
 const group=party==='1'?'1 pessoa':party==='8+'?'8 ou mais pessoas':party+' pessoas';
 return 'Olá! Gostaria de consultar a disponibilidade para uma visita ao Espeto Du Chopp'+formatted+', para '+group+'. Poderiam me informar como funciona?';
}
document.getElementById('visit-form').addEventListener('submit',e=>{e.preventDefault();try{const msg=messageFor(topic.value,date.value,guests.value);preview.textContent=msg;whatsapp.href='https://wa.me/5531992415935?text='+encodeURIComponent(msg);box.hidden=false;}catch(err){preview.textContent='Confira a data e a quantidade de pessoas.';whatsapp.href='https://wa.me/5531992415935';box.hidden=false;}});
