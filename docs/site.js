'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const menu = $('.menu');
const nav = $('#navigation');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.addEventListener('click', () => {
  const opening = !nav.classList.contains('open');
  toggleMenu(opening);
  if (opening) nav.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click', e => {
  if(!menu.contains(e.target) && nav.classList.contains('open')) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false); menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if(!menu.contains(e.target) && !nav.contains(e.target)) toggleMenu(false);
});
matchMedia('(min-width:811px)').addEventListener('change', () => toggleMenu(false));

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const sky = $('.opening'), track = $('.art-track');
const motion = $('#motion');
let paused = reduce.matches;
function setMotion(value) {
  paused = value;
  root.classList.toggle('paused',paused);
  root.classList.toggle('motion-enabled',!paused);
  $('#motionText').textContent = paused ? 'Play motion' : 'Pause motion';
  $('#demo').src = paused ? './media/audit-static.svg' : './media/audit.svg';
  if(paused) document.getAnimations().forEach(a=>a.cancel());
}
setMotion(paused);
reduce.addEventListener('change', e => setMotion(e.matches));
motion.onclick = () => setMotion(!paused);
function move(x=0,y=0){
  track.style.setProperty('--mx',x*18+'px');
  track.style.setProperty('--my',y*16+'px');
  track.style.setProperty('--tilt',x*4+'deg');
}
sky.addEventListener('pointermove', e=>{
  if(paused || e.pointerType==='touch')return;
  const box=sky.getBoundingClientRect();
  move(e.clientX/box.width*2-1,(e.clientY-box.top)/box.height*2-1);
});
sky.addEventListener('pointerleave',()=>move());
if('IntersectionObserver' in window){
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      reveal.unobserve(entry.target);
      if(paused || !entry.target.animate)continue;
      const bar=entry.target.classList.contains('preview');
      const children=bar?entry.target.querySelectorAll('.chart i'):entry.target.children;
      [...children].forEach((el,i)=>el.animate(bar?[{transform:'scaleX(0)'},{transform:'scaleX(1)'}]:
        [{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'none'}],
        {duration:680,delay:i*65,easing:'cubic-bezier(.16,.7,.25,1)',fill:'backwards'}));
    }
  },{threshold:.12});
  $$('.reveal,.preview').forEach(el=>reveal.observe(el));
}
let agent='codex';
const paths={codex:'.agents',claude:'.claude',cursor:'.cursor'};
function install(){
  const local=$('#local').checked;
  const switchAgent=agent==='codex'?'':agent==='all'?' --all':' --agent '+agent;
  $('#cmd').textContent='npx -y github:Yonas143/skydive-ui#v1.0.0'+switchAgent+(local?' --project':'');
  const folders=agent==='all'?Object.values(paths):[paths[agent]];
  $('#location').textContent=folders.map(folder=>(local?'./':'~/')+folder+'/skills/skydive').join('\n');
  $('#copied').textContent='';
  $$('#agents button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.agent===agent)));
}
$$('#agents button').forEach(b=>b.onclick=()=>{agent=b.dataset.agent;install()});
$('#local').onchange=install;
install();
let timer;
$$('[data-copy]').forEach(b=>b.onclick=async()=>{
  const target=$('#'+b.dataset.copy);
  try{
    await navigator.clipboard.writeText(target.textContent);
    b.classList.add('done');
    b.querySelector('use').setAttribute('href','#check');
    $('#copied').textContent=b.dataset.copy==='cmd'?'Install command copied.':'Prompt copied.';
    window.clearTimeout(timer);
    timer=window.setTimeout(()=>$('#copied').textContent='',2500);
    window.setTimeout(()=>{b.classList.remove('done');b.querySelector('use').setAttribute('href','#copy')},1700);
  }catch{
    const range=document.createRange();
    range.selectNodeContents(target);
    const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
    $('#copied').textContent='Text selected. Copy with your keyboard or device menu.';
  }
});
