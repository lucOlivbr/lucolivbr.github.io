'use strict';
const tabs=Array.from(document.querySelectorAll('[role=tab]'));
function activate(tab,focus=false){
 for(const candidate of tabs){
  const active=candidate===tab;
  candidate.setAttribute('aria-selected',String(active));
  candidate.tabIndex=active?0:-1;
  document.getElementById(candidate.getAttribute('aria-controls')).hidden=!active;
 }
 if(focus)tab.focus();
}
tabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>activate(tab));
 tab.addEventListener('keydown',e=>{
 let index;
 if(e.key==='ArrowRight')index=(i+1)%tabs.length;
 else if(e.key==='ArrowLeft')index=(i+tabs.length-1)%tabs.length;
 else if(e.key==='Home')index=0;
 else if(e.key==='End')index=tabs.length-1;
 else return;
 e.preventDefault();activate(tabs[index],true);
 });
});
