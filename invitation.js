'use strict';
const $ = id => document.getElementById(id);
const ar = v => v.toLocaleString('ar-EG', {useGrouping:false});
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let opening=false;
function revealGroups(){
  const groups=[...document.querySelectorAll('.sequence')];
  function reveal(group){[...group.querySelectorAll('.sequence-item')].forEach((item,i)=>setTimeout(()=>item.classList.add('shown'),reduceMotion?0:i*210));}
  if(!('IntersectionObserver' in window)||reduceMotion){groups.forEach(reveal);return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){observer.unobserve(entry.target);reveal(entry.target);}}),{threshold:0.12});
  groups.forEach(group=>observer.observe(group));
}
document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{
  if(opening)return;opening=true;$('gate').classList.add('is-opening');
  document.querySelectorAll('[data-open]').forEach(b=>b.disabled=true);
  setTimeout(()=>{$('gate').hidden=true;$('invitation').hidden=false;window.scrollTo({top:0,behavior:'instant'});revealGroups();},reduceMotion?0:2500);
}));
let calendar=$('calendar-grid');
for(let i=0;i<6;i++){let s=document.createElement('span');s.className='empty-day';calendar.appendChild(s)}
for(let day=1;day<=31;day++){
 const el=document.createElement('div');el.className=day===1||day===3?'special-day day':'day';el.textContent=ar(day);
 if(day===1||day===3){el.setAttribute('aria-label',day===1?'١ يناير، عقد القران والحناء':'٣ يناير، حفل الزفاف');const heart=document.createElement('small');heart.textContent='♥';el.append(heart)}
 calendar.appendChild(el);
}
$('close-invitation').addEventListener('click',()=>{
  document.querySelectorAll('video').forEach(v=>v.pause());
  $('invitation').hidden=true;$('closing-scene').hidden=false;window.scrollTo({top:0,behavior:'instant'});$('reopen-invitation').focus();
});
$('reopen-invitation').addEventListener('click',()=>{$('closing-scene').hidden=true;$('invitation').hidden=false;window.scrollTo({top:0,behavior:'instant'});});
$('share').addEventListener('click',async()=>{
 try{if(navigator.share){await navigator.share({title:'دعوة زفاف محمد وندى',text:'نتشرف بدعوتكم لمشاركتنا فرحتنا',url:location.href});return}await navigator.clipboard.writeText(location.href);$('share-status').textContent='تم نسخ رابط الدعوة'}
 catch(e){if(e.name!=='AbortError')$('share-status').textContent='انسخوا رابط الدعوة من شريط العنوان.'}
});
document.querySelectorAll('video').forEach(video=>video.addEventListener('play',()=>document.querySelectorAll('video').forEach(other=>{if(other!==video)other.pause()})));
