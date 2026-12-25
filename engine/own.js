'use strict';
// What a single thing on the page can have for itself: a color and an animation. Everything else follows the whole site.
// Colors are one of SHAPE_COLORS, or any #hex. Pictures keep theirs in their name instead: flower/turn/set
const colorOf=c=>HEX.test(c)?c:Object.hasOwn(SHAPE_COLORS,c||'')?SHAPE_COLORS[c][1]:'';
const ON={soft:'var(--onsoft)',band:'var(--onband)',ink:'var(--bg)'};
// On a button the color goes behind the words, and the words stay readable
const skinCSS=(o,kind)=>{const c=colorOf(o?.color);return!c||['pic','shape','video'].includes(kind)?'':kind!=='button'?`color:${c}`:o.color==='accent'?'':`--a:${c};--on:${ON[o.color]||readable(c,'#ffffff','#101010')}`};
const moveOf=o=>Object.hasOwn(MOVES,o?.move||'')?` data-move="${o.move}"`:'';

// [name, when it plays, how, first frame or whole loop]
const WHEN={once:'When it comes into view',loop:'All the time',point:'When you point at it'};
const MOVES={
  rise:['Rise','once','1s var(--out)','from{opacity:0;translate:0 70px}'],
  drop:['Drop in','once','1.1s var(--spring)','from{opacity:0;translate:0 -45vh}30%{opacity:1}'],
  left:['From the left','once','1.1s var(--out)','from{opacity:0;translate:-50vw 0}'],
  right:['From the right','once','1.1s var(--out)','from{opacity:0;translate:50vw 0}'],
  pop:['Pop up','once','.9s var(--spring)','from{scale:0}'],
  twirl:['Twirl in','once','1.2s var(--out)','from{scale:0;rotate:-220deg}'],
  focus:['Come into focus','once','1.2s var(--out)','from{opacity:0;filter:blur(18px)}'],
  float:['Float','loop','2.6s ease-in-out infinite alternate','from{translate:0 -9px}to{translate:0 9px}'],
  sway:['Sway','loop','2.2s ease-in-out infinite alternate','from{rotate:-6deg}to{rotate:6deg}'],
  turn:['Keep turning','loop','14s linear infinite','to{rotate:360deg}'],
  beat:['Heartbeat','loop','1.5s ease-in-out infinite','0%,40%,100%{scale:1}14%{scale:1.1}26%{scale:1.02}33%{scale:1.07}'],
  hop:['Hop','loop','1.3s cubic-bezier(.3,0,.5,1) infinite','0%,100%{translate:0 0;scale:1.06 .94}45%{translate:0 -34px;scale:1}'],
  wiggle:['Wiggle','loop','3s ease-in-out infinite','0%,64%,100%{rotate:0deg}70%{rotate:-8deg}77%{rotate:7deg}84%{rotate:-5deg}91%{rotate:3deg}'],
  drift:['Drift around','loop','9s ease-in-out infinite','0%,100%{translate:0 0}25%{translate:26px -16px}50%{translate:6px 18px}75%{translate:-24px -8px}'],
  jump:['Jump','point','.9s var(--out)','30%{translate:0 -36px;rotate:-5deg}60%{translate:0 0;scale:1.07 .93}'],
  spin:['Spin once','point','.9s var(--out)','to{rotate:360deg}'],
  shake:['Shake','point','.6s ease-in-out','20%{translate:-9px 0}40%{translate:8px 0}60%{translate:-6px 0}80%{translate:4px 0}'],
  squash:['Squash','point','.8s var(--out)','25%{scale:1.18 .8}50%{scale:.9 1.12}75%{scale:1.04 .97}']};
// Things people added keep their place on an outer box, so there the inside moves
const moveCSS=ids=>ids.length?`@media(prefers-reduced-motion:no-preference){${ids.map(id=>{const[,when,how,frames]=MOVES[id],at=s=>`.ad[data-move=${id}]${s}>*,[data-move=${id}]${s}:not(.ad)`;
  return`@keyframes mv-${id}{${frames}}`+(when==='once'?`.moves :is(${at(':not(.seen,.done)')}){opacity:0}`:'')+`:is(${at({once:'.seen',loop:'',point:'.go'}[when])}){animation:mv-${id} ${how}${when==='once'?' backwards':''}}`}).join('\n')}}`:'';
const movesOf=site=>[...new Set(site.sections.flatMap(s=>[...Object.values(s.at||{}),...(s.add||[])]).map(o=>o.move))].filter(m=>Object.hasOwn(MOVES,m||''));
// Runs on the page itself. quiet: the page was only rebuilt, so what is already in view does not arrive again
function ownMoves(quiet){const root=document.documentElement,all=[...document.querySelectorAll('[data-move]')];if(!all.length||matchMedia('(prefers-reduced-motion: reduce)').matches)return;root.classList.add('moves');
  const near=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){near.unobserve(e.target);e.target.classList.add('seen')}});
  for(const e of all){const r=e.getBoundingClientRect();if(quiet&&r.top<innerHeight&&r.bottom>0)e.classList.add('done');else near.observe(e)}
  if(root.dataset.moves)return;root.dataset.moves='on';const of=e=>e.target.closest?.('[data-move]');
  document.addEventListener('pointerover',e=>{const b=of(e);if(b&&!b.contains(e.relatedTarget))b.classList.add('go')});
  document.addEventListener('animationend',e=>{if(e.animationName.startsWith('mv-'))of(e)?.classList.remove('go')})}
