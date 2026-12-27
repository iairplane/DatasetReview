'use strict';
const $=s=>document.getElementById(s), v=$('video'), pad=i=>String(i).padStart(2,'0');
function time(n,short=false){const s=Math.max(0,Math.round(n)||0);return (short?'':pad(Math.floor(s/3600))+':')+pad(Math.floor(s/60)%60)+':'+pad(s%60)}
const svg=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>',path=d=>svg('<path d="'+d+'"/>');
const icons={
 C1:path('M9 5V2.5h6V5zm.5 0v2c0 1.8-3 2.5-3 5v7.6c0 1 .9 1.9 2 1.9h7c1.1 0 2-.9 2-1.9V12c0-2.5-3-3.2-3-5V5m-8 8h11m-11 4h11'),
 B1:path('M12 6Q7 2.8 2 4.8v14q5-2 10 1.2 5-3.2 10-1.2v-14Q17 2.8 12 6v14M5 8l4 .7M5 11l4 .7'),
 G4:path('M4 3h13l-1 6M5 3l.7 4m12.5 4-1.6 10H8.4L6.8 11m-1-1h13.4L20 7H5zM8 14h9M9 17h8'),
 G2:path('m3 10 9-4 9 4-9 4-9-4zm0 0v7l9 4 9-4v-7m-9 4v7M3 10l-1-4 9-4 1 4m0 0 2-4 8 4-1 4'),
 F1:path('M3 12h18v9H3zm5 0v3h8v-3M6 10a3 3 0 1 1 5-2m3 1 3-6 4 6z'),
 B2:path('M8.5 4h10a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 7 19.5v-14A1.5 1.5 0 0 1 8.5 4zM4 18 2 4l11-2m.5 7-2.6 3.5 2.6 3.5 2.6-3.5z'),
 D3:path('M13 5 5 13q-1 1 .1 2l3.8 3.8q1 1 2 0L19 11a4.2 4.2 0 0 0-6-6zM6 16l-4 5 2 .5 4-4M9 9l6 6m-2-5 3-3'),
 A3:svg('<path d="M8 6h8q4 0 5 6l1 4c.7 4-3 5-5 2l-2-2H9l-2 2c-2 3-5.7 2-5-2l1-4q1-6 5-6Zm-2 5h4M8 9v4"/><circle cx="15" cy="12" r=".65"/><circle cx="18" cy="10" r=".65"/>'),
 C2:path('M6 3v4M10 3v4M4 7h8v3a4 4 0 0 1-8 0zM8 14v3a5 4.5 0 0 0 10 0v-2m-2-5h4v5h-4zm1 0V6h2v4'),
 D2:path('m3 20 13-17 1.5 1.2L3 20zm4 1L20 6l1.5 1.5L7 21z')
};
const playing=svg('<path d="M5.5 4h4.7v16H5.5zm8.3 0h4.7v16h-4.7z"/>'),paused=path('M6 3.7v16.6L20 12Z'),chev=path('m9 6 6 6-6 6');
$('mark').innerHTML=[1.6,2.3,2,1.45,2.3,3.5,3.2,2,2.6,3.1,3.5,2,1.6,2.7,2.1,1.35].map((r,i)=>'<circle r="'+r+'" cx="'+(5.4+i%4*8.4)+'" cy="'+(5.4+Math.floor(i/4)*8.4)+'"/>').join('');
const mediaBase=new URL('.',document.currentScript.src);
const dataset=window.EGO, overall=dataset.total;
const display=ns=>time(ns/1e9), count=n=>n.toLocaleString('zh-CN');
const tasks=window.SHOWCASE.tasks.map(t=>({id:t.id,name:t.name,...dataset.tasks[t.id]}));
const {media,day}=window.SHOWCASE;
const order=['C1','B1','D3','B2','C2','D2','G4','G2','F1','A3'];
const names={D3:'掌内旋转螺丝刀',G4:'分杯与叠杯',B2:'抽牌与整理',G2:'双手开合盒子',F1:'盒中取物放桌'};
tasks.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
const label=t=>names[t.id]||t.name;
$('num').textContent=tasks.length;
$('asOf').textContent='截至 '+dataset.end.slice(4,6)+'.'+dataset.end.slice(6);
$('asOf').title='查看每日时长与连续区间';
$('back').onclick=()=>$('tasks').scrollIntoView({block:'start',behavior:'smooth'});
$('asOf').onclick=()=>$('progress').showModal();
$('closeProgress').onclick=()=>$('progress').close();
$('totalRaw').textContent=display(overall.raw);
$('totalValid').textContent=display(overall.kept);
$('pairTime').textContent=display(overall.pair);
$('ratio').textContent='占采集时长 '+(100*overall.kept/overall.raw).toFixed(2)+'%';
$('inventory').textContent=overall.files+' 条原片 · '+count(overall.frames)+' 帧';
$('matches').textContent=count(overall.pairs)+' 帧';
function showLength(){$('spanTime').textContent=display(overall[$('seconds').value])}
$('seconds').onchange=showLength;showLength();
const dayPeak=Math.max(...Object.values(dataset.days).map(x=>x.kept));
function dayRow(id,date,x) {
 const tr=$(id).insertRow(),head=document.createElement('th');head.scope='row';head.textContent=date;tr.append(head);
 tr.insertCell().textContent=x.files;
 for(const k of ['raw','pair','kept'])tr.insertCell().textContent=display(x[k]);
 if(id==='breakdown')tr.lastElementChild.style.setProperty('--pct',(100*x.kept/dayPeak).toFixed(3)+'%');
}
for(const [key,x] of Object.entries(dataset.days))dayRow('breakdown',key.slice(4,6)+'.'+key.slice(-2),x);
dayRow('dayTotal','总计',overall);
$('history').onclick=()=>{$('archive').hidden=!$('archive').hidden};
$('historyInfo').textContent='截至 12 月 24 日，旧版按动作段统计了 '+count(window.SHOWCASE.tasks.reduce((n,t)=>n+t.clips,0))+' 段，共 '+time(window.SHOWCASE.tasks.reduce((n,t)=>n+t.valid,0))+'。当天已应用 '+day.decisions+' 条复核意见。该快照仅作历史参照。';
let index=-1,clip,auto=false,speed=1,active='',frame=0,serial=0;
const rows=tasks.map((t,i)=>{
 const btn=document.createElement('button');btn.className='row';btn.innerHTML='<span>'+icons[t.id]+label(t)+'</span><span>'+display(t.raw)+'</span><span>'+display(t.kept)+'</span><span class="act">'+chev+'</span>';
 btn.title=label(t)+' · '+t.files+' 条原片 · 双手配对 '+display(t.pair)+' · 候选 '+display(t.kept);
 btn.onclick=()=>{i===index?(window.innerWidth<=1030?play():toggle()):select(i,true);if(window.innerWidth<=1030)$('player').scrollIntoView({block:'start',behavior:'smooth'})};$('rows').append(btn);return btn;
});


const outline='M-13 74C-15 63-28 56-39 42L-53 24C-62 14-76 5-75-5C-74-14-67-20-58-18Q-52-17-45-10L-28 8Q-21 15-21 3L-20-35-20-78C-20-90-17-97-10-97C-2-97 0-90 0-79L-1-29Q0-19 4-28L10-91C11-100 15-104 21-104C29-104 32-98 31-88L25-30Q25-20 28-27L38-78C39-86 44-91 50-90C59-89 61-82 58-73L47-18Q47-12 50-18L59-48C62-58 66-62 73-59C81-57 81-49 78-40L68-11C63 5 61 23 55 42C51 56 43 65 42 74Q14 79-13 74Z';
const fingers=[
 'M-80 0L-72-26-41-16-22 8Q-6 17-24 35Q-36 44-46 38Z',
 'M-23-101H2V-22Q-10-14-24-21Z',
 'M10-110H35L24-21Q14-14 3-21Z',
 'M40-99 65-94 46-13Q36-8 26-15Z',
 'M63-69 87-61 68-4Q56 1 49-7Z'
];
const creases='M-20-62Q-9-65 0-61M-20-42Q-9-45 0-41M7-68Q17-71 28-65M5-47Q14-50 26-45M34-57Q43-59 55-53M30-38Q39-40 51-33M56-34Q65-35 76-27M-61 14Q-58-1-42-6M-21-21Q-10-16 1-21M4-21Q14-15 24-21M26-15Q36-9 46-13M49-7Q58 0 68-4M-17 12Q12 20 2 56M-11 7Q8-4 55 11M-4 21Q31 18 53 32M-8 67Q14 64 42 67';
const hand=['left','right'].map((side,i)=>{
 const box=document.createElement('div');
 box.innerHTML='<svg role="img" aria-label="'+(i?'右':'左')+'手各区触觉" viewBox="-83 -111 167 195"><defs><clipPath id="mask'+i+'"><path d="'+outline+'"/></clipPath></defs><g transform="scale('+(i?-1:1)+' 1)"><g clip-path="url(#mask'+i+')"><path class="zone" d="'+outline+'"/>'+fingers.map(d=>'<path class="zone" d="'+d+'"/>').join('')+'<path d="'+creases+'" stroke="#412515" fill="none" opacity=".21" stroke-width="1.25"/></g><path d="'+outline+'" fill="none" stroke="#706b65" stroke-width="1.3"/></g></svg><span>'+(i?'右':'左')+'手</span>';
 $('hands').append(box);const parts=[...box.querySelectorAll('.zone')];parts.push(parts.shift());return {box,parts,side};
});
const palette=[[243,242,239],[255,217,156],[255,146,65],[238,71,25],[169,23,11]];
const colors=Array.from({length:101},(_,i)=>{const q=Math.min(3,i/25|0),u=i/25-q;return 'rgb('+palette[q].map((a,j)=>Math.round(a+(palette[q+1][j]-a)*u)).join(',')+')'});
let signals,peak;
const plots=[$('waveL'),$('waveR')];
function setupWave(){
 signals=hand.map(({side})=>clip[side].map(a=>a==null?null:a.reduce((n,y)=>n+y*y,0)));
 peak=Math.max(.02,...signals.flat().filter(x=>x!=null))*1.06;
}
function paintWave(canvas,idx,t){
 const ctx=canvas.getContext('2d'),w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(3,devicePixelRatio||1)*1.3;
 if(!w||!h)return;
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 const seq=signals[idx],X=i=>3+(w-6)*Math.min(1,i/clip.hz/clip.duration),Y=y=>h-4-y/peak*(h-8);
 ctx.lineWidth=.8;ctx.strokeStyle='#e1e1e0';ctx.beginPath();
 for(let x=0;x<=4;x++){const q=3+(w-6)*x/4;ctx.moveTo(q,3);ctx.lineTo(q,h-3)}
 ctx.moveTo(3,h-3);ctx.lineTo(w-3,h-3);ctx.stroke();
 let start=-1;
 for(let i=0;i<=seq.length;i++){
   const z=seq[i];
   if(z==null){
    if(start>=0){
      ctx.strokeStyle='#242424';ctx.lineWidth=1.48;ctx.lineJoin='round';ctx.stroke();
      ctx.lineTo(X(i-1),h-3);ctx.lineTo(X(start),h-3);ctx.fillStyle='rgba(0,0,0,.075)';ctx.fill();start=-1;
    }
   }else if(start<0){ctx.beginPath();ctx.moveTo(X(i),Y(z));start=i}else ctx.lineTo(X(i),Y(z));
 }
 const x=X(t*clip.hz),a=seq[Math.min(seq.length-1,Math.round(t*clip.hz))];
 ctx.beginPath();ctx.moveTo(x,1);ctx.lineTo(x,h-1);ctx.lineWidth=1.4;ctx.strokeStyle='#dd4f1a';ctx.stroke();
 if(a!=null){ctx.fillStyle='#dd4f1a';ctx.beginPath();ctx.arc(x,Y(a),3.45,0,Math.PI*2);ctx.fill()}
}
function paint(){
 if(!clip)return;
 const t=Math.min(v.currentTime||0,clip.duration),p=Math.min(t/clip.duration,1);
 $('now').textContent=time(Math.floor(t+.005),true);$('seek').value=p;$('seek').style.setProperty('--progress',(p*100)+'%');
 hand.forEach(({box,parts,side},i)=>{
  const a=clip[side][Math.min(clip[side].length-1,Math.round(t*clip.hz))];box.classList.toggle('miss',!a);
  parts.forEach((e,j)=>{e.style.fill=colors[a?Math.round(a[j]*100):0]});paintWave(plots[i],i,t)
 });
 const idx=clip.phases.map((ph,i)=>t>=ph.s&&t<ph.e?i:-1).filter(i=>i>=0);
 const state=idx.join('/')||'-';
 if(state!==active){
   active=state;
   $('phaseName').textContent=idx.map(i=>{const ph=clip.phases[i];return [ph.hand,ph.label].filter(Boolean).join(' · ')}).join('　')||'—';
   const strip=$('phaseStrip');
   Array.from(strip.children).forEach((b,i)=>b.classList.toggle('active',idx.includes(i)));
   const current=strip.children[idx[0]];
   if(current){
    const rect=current.getBoundingClientRect(),parent=strip.getBoundingClientRect();
    if(rect.left<parent.left||rect.right>parent.right)strip.scrollLeft+=rect.left-parent.left-(parent.width-rect.width)/2;
   }
 }
}
function sync(){cancelAnimationFrame(frame);paint();if(!v.paused&&!v.ended)frame=requestAnimationFrame(sync)}
function update(){
 const live=!v.paused&&!v.ended;
 $('play').innerHTML=live?playing:paused;$('play').setAttribute('aria-label',live?'暂停':'播放');
 rows.forEach((r,i)=>{r.setAttribute('aria-pressed',String(i===index));r.lastChild.innerHTML=i!==index?chev:live?playing:paused})
}
function play(){const curr=serial;v.play().catch(()=>{if(curr===serial)update()})}
function toggle(){if(v.paused||v.ended)play();else v.pause()}
function seek(t){v.currentTime=Math.max(0,Math.min(clip.duration-.003,t));paint()}
const compact={
 C1:['扶瓶','捏盖','旋松','取盖','放盖','停顿','拿盖','对准','旋回','放瓶','松手'],
 A3:['右 →','右 ↑','右 ←','右 ↓','左 →','左 ↑','左 ←','左 ↓','右摇杆','左摇杆'],
 B1:['搓页','右翻','搓页','右翻','搓页','右翻','搓页','右翻'],
 B2:['展开','抽移 1','抽移 2','抽移 3','合拢','竖向整理','横向整理']
};
function select(n,run){
 ++serial;v.pause();index=(n+tasks.length)%tasks.length;
 const task=tasks[index];clip=media[task.id];active='';setupWave();
 $('title').textContent=label(task);$('seq').textContent=pad(index+1)+' / '+pad(tasks.length);
 $('duration').textContent=time(clip.duration,true);
 $('rule').textContent=label(task)+' · '+task.files+' 条原片。双手配对 '+display(task.pair)+'，预训练候选 '+display(task.kept)+'。';
 const strip=$('phaseStrip');strip.replaceChildren();strip.scrollLeft=0;$('ticks').replaceChildren();
 clip.phases.forEach((ph,j)=>{
  const e=document.createElement('button');e.textContent=compact[task.id]?.[j]||ph.label;e.title=[ph.hand,ph.label].filter(Boolean).join(' · ')+'  '+ph.s.toFixed(1)+'–'+ph.e.toFixed(1)+' s';
  e.setAttribute('aria-label',e.title);e.onclick=()=>seek(ph.s+Math.min(.035,(ph.e-ph.s)/2));strip.append(e);
  if(ph.s>.05){const tic=document.createElement('i');tic.style.left=ph.s/clip.duration*100+'%';$('ticks').append(tic)}
 });
 history.replaceState(null,'','#'+task.id);
 $('vstatus').hidden=true;
 v.src=new URL('media/'+task.id+'.mp4',mediaBase).href;v.playbackRate=speed;v.muted=true;v.load();update();paint();if(run)play();
}
$('auto').onclick=()=>{auto=!auto;$('auto').setAttribute('aria-pressed',String(auto));if(auto&&v.paused)play()};
$('prev').onclick=()=>select(index-1,true);$('next').onclick=()=>select(index+1,true);
$('speed').onclick=()=>{speed=({1:1.5,1.5:2,2:.5,.5:1})[speed];v.playbackRate=speed;$('speed').textContent=speed+'×'};
$('play').onclick=$('screen').onclick=toggle;
$('seek').oninput=e=>seek(e.target.value*clip.duration);
for(const c of plots){
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);seek(e.offsetX/c.clientWidth*clip.duration)};
 c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))seek(e.offsetX/c.clientWidth*clip.duration)}
}
v.onloadedmetadata=()=>{v.playbackRate=speed;paint()};
v.onplaying=()=>{update();sync()};v.onpause=()=>{update();sync()};v.onseeked=paint;v.ontimeupdate=()=>{if(v.paused)paint()};
v.onended=()=>{if(auto)select(index+1,true);else {v.currentTime=0;play()}};
v.onerror=()=>{$('vstatus').hidden=false;$('vstatus').textContent='无法加载视频，点击重试';update()};
$('screen').onclick=()=>v.error?select(index,true):toggle();
$('help').onclick=()=>$('detail').showModal();$('close').onclick=()=>$('detail').close();
$('fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
document.onfullscreenchange=()=>{$('fs').lastChild.textContent=document.fullscreenElement?'退出全屏':'全屏';paint()};
window.addEventListener('resize',paint);
document.addEventListener('keydown',e=>{
 if(e.target?.tagName==='SELECT'||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]'))return;
 if(e.code==='Space' && e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}
 if(e.code==='KeyF')$('fs').click();
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();seek(v.currentTime+(e.key==='ArrowRight'?1:-1)*(e.shiftKey ? 0.1 : 2))}
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();select(index+(e.key==='ArrowDown'?1:-1),true)}
});
const fromHash=()=>Math.max(0,tasks.findIndex(t=>t.id===location.hash.slice(1)));
window.onhashchange=()=>select(fromHash(),true);
select(fromHash(),true);
