{
// ---------- basics ----------
// Live conversation and the league need Claude (they only work inside claude.ai). Hide them on the public website.
function onCl(){return !!(window.claude&&window.claude.use)}
if(!onCl())document.documentElement.classList.add("noclaude");
const L={fr:2,es:3,pt:4,ar:5},LN={fr:"French",es:"Spanish",pt:"Portuguese",ar:"Arabic",en:"English"},GAP=[0,1,3,7,16,35];
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt()+";");
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,0)+"-"+String(d.getDate()).padStart(2,0)};
const dayDiff=(a,b)=>Math.round((new Date(b+"T12:00")-new Date(a+"T12:00"))/864e5);
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean);
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const NU=U.length,G=[...U,...WG];const DPREV={"2":"3","1":"2"},EX_N=10,EX_PASS=8;
let S={cards:{},days:{},gram:{},set:{lang:"fr",ui:"en",level:"A2",rate:"0.9",goal:"100",div:"3",voice:"m",age:"",onb:0},lg:{},t:0};
try{const x=JSON.parse(localStorage.getItem("touchline-v1"));if(x&&x.cards)S={...S,...x,set:{...S.set,...x.set},gram:x.gram||{},lg:x.lg||{}};if(x&&x.cards&&!x.set.ui){S.set.onb=1}}catch{}
{const old=["first","training","pitch","physio","interview",0,0,"contract"];for(const id in S.cards){const m=/^(\d)-(\d)$/.exec(id);if(m){if(old[m[1]])S.cards[old[m[1]]+"-"+m[2]]=S.cards[id];delete S.cards[id]}}}
const all=G.flatMap((u,a)=>u.it.map((x,b)=>a<NU?{id:u.k+"-"+b,u:a,x}:{id:"w-"+slug(x[0]),u:a,x,w:1})),by=id=>all.find(i=>i.id===id);
const byG=id=>{const [,k,i]=id.split(":"),g=GR.find(g=>g.k===k);return {id,gap:1,g,x:g.q[+i]}};
const byC=id=>{const [,z,i]=id.split(":"),c=CZ[+z];return {id,coach:1,z:c,x:[c.i[+i]]}};
const get=id=>id.startsWith("g:")?byG(id):id.startsWith("c:")?byC(id):by(id);
const REQ=()=>all.filter(i=>i.w&&G[i.u].d!=="1"),reqDone=()=>REQ().filter(i=>S.cards[i.id]).length;
const finished32=()=>reqDone()===REQ().length,unlocked=()=>FIRST_DIVISION_OPEN||(divOpen("1")&&!FIRST_DIVISION_PAID);
const isForm=c=>!!c&&c.w&&G[c.u].n==="Formations";
const zoneTr=n=>{const w=by("w-"+slug(n));if(w)return T(w.x);const c=CZ_TR[n];return c?c[L[S.set.lang]-2]:""};
const T=x=>x[L[S.set.lang]],tr=x=>`<span dir="auto" lang="${S.set.lang}">${esc(T(x))}</span>`;
const t=(k,v={})=>(STR[S.set.ui]?.[k]??STR.en[k]??k).replace(/\{(\w+)\}/g,(_,n)=>v[n]??"");
const DIVK={"3":"div3","2":"div2","1":"div1"},TIERS=["Sunday League","Championship","Top Flight"];
function applyI18n(){const h=document.documentElement;h.lang=S.set.ui;h.dir=S.set.ui==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph))}
let remote=null,timer;
function save(){S.t=Date.now();try{localStorage.setItem("touchline-v1",JSON.stringify(S))}catch{}
 if(remote){clearTimeout(timer);timer=setTimeout(()=>remote.set(JSON.parse(JSON.stringify(S))).catch(()=>{$("saved").textContent=t("saved_fail")}),1200)}
 pushMe()}
const due=()=>all.filter(i=>S.cards[i.id]&&S.cards[i.id].d<=day());
const known=a=>all.filter(i=>i.u===a&&S.cards[i.id]).length,size=a=>G[a].it.length;
const pts=()=>Object.values(S.days).reduce((a,b)=>a+b,0);
const add5=n=>{S.days[day()]=(S.days[day()]||0)+n};
const streak=()=>{let n=0,o=S.days[day()]?0:-1;while(S.days[day(o)]){n++;o--}return n};
const monday=()=>day(-((new Date().getDay()+6)%7));
const weekPts=()=>{let s=0;for(let o=-((new Date().getDay()+6)%7);o<=0;o++)s+=S.days[day(o)]||0;return s};
const metN=()=>all.filter(i=>S.cards[i.id]).length,strongN=()=>all.filter(i=>(S.cards[i.id]?.b||0)>=4).length;

// ---------- voice: your recordings first, then the device voice ----------
const syn=window.speechSynthesis,AUDS={m:new Set(AUD.m),f:new Set(AUD.f)};
const MALE=/\b(male|daniel|david|mark|george|alex|arthur|guy|ryan|thomas|oliver|james|aaron|rishi|lee|tom|gordon|reed|andrew|brian|christopher|eric|roger|william|liam|connor|evan|nathan|noah|jamie|malcolm|ollie)\b/i;
const FEMALE=/\b(female|samantha|karen|moira|tessa|zira|hazel|susan|serena|kate|fiona|victoria|libby|sonia|jenny|aria|emma|ava|michelle|natasha|clara|sara|maisie|martha|catherine|allison|zoe|veena)\b/i;
let voices=[];const loadV=()=>{voices=(syn?.getVoices()||[]).filter(v=>/^en/i.test(v.lang))};
if(syn){loadV();syn.addEventListener?.("voiceschanged",loadV)}
function myVoice(){const f=S.set.voice==="f",named=voices.find(v=>v.name===(f?"Google UK English Female":"Google UK English Male"));if(named)return named;
 const gb=voices.filter(v=>/GB/i.test(v.lang)),pool=gb.length?gb:voices;return pool.find(v=>(f?FEMALE:MALE).test(v.name))||pool[0]}
let clip;
const VA={};let vEnd=0,vRaf=0,vNext=null;
function vStop(){cancelAnimationFrame(vRaf);vNext=null;Object.values(VA).forEach(a=>{try{a.pause()}catch{}})}
// plays one recorded line out of its voice file, then calls done
function vPlay(sl,done,fail){const [f,st,d]=VOICE[sl],a=VA[f]||(VA[f]=Object.assign(new Audio(`audio/voice/v${f}.mp3`),{preload:"auto"}));vStop();vNext=done;
 const go=()=>{const t0=Math.max(0,st-.04);try{a.currentTime=t0}catch{}if(Math.abs(a.currentTime-t0)>.3){fail&&fail();return}vEnd=st+d+.06;a.play().then(()=>{const tick=()=>{if(a.currentTime>=vEnd||a.ended){a.pause();const n=vNext;vNext=null;n&&n()}else vRaf=requestAnimationFrame(tick)};vRaf=requestAnimationFrame(tick)}).catch(()=>fail&&fail())};
 if(a.error){fail&&fail();return}if(a.readyState>=1)return go();let to=setTimeout(()=>{a.removeEventListener("loadedmetadata",ok);fail&&fail()},9000);const ok=()=>{clearTimeout(to);go()};a.addEventListener("loadedmetadata",ok,{once:true});a.addEventListener("error",()=>{clearTimeout(to);a.removeEventListener("loadedmetadata",ok);fail&&fail()},{once:true})}
function speak(txt,o={}){stopChant();try{for(const k in SFXA)if(!SFXA[k].paused)SFXA[k].volume=.04}catch{}syn?.cancel();vStop();clip?.pause();vStop();const sl=slug(txt);
 if(!o.voice&&VOICE[sl]){vPlay(sl,null,()=>vRetry(sl,txt,o));return}
 const pick=x=>AUDS[S.set.voice].has(x)?S.set.voice:AUDS.m.has(x)?"m":AUDS.f.has(x)?"f":null,vs=pick(sl);
 if(!o.voice&&vs){clip=new Audio(`audio/${vs}/${sl}.mp3`);clip.play().catch(()=>tts(txt,o));return}
 // a word followed by its example ("pass. Pass the ball!"): play the two recordings one after the other
 const parts=o.voice?[]:txt.split(/(?<=[.!?])\s+|\.\s+/).map(x=>slug(x.trim())).filter(Boolean);
 if(parts.length>1&&parts.every(x=>VOICE[x])){let i=0;const nx=()=>{if(i>=parts.length)return;const q=parts[i++];vPlay(q,()=>setTimeout(nx,250),()=>vRetry(q,txt,o))};nx();return}
 tts(txt,o)}
// a recording that fails is loaded again once; if it still fails, the learner gets a retry button (no robot voice)
function vRetry(sl,txt,o){const f=VOICE[sl][0];if(!vRetry.done?.[f]){(vRetry.done=vRetry.done||{})[f]=1;delete VA[f];vPlay(sl,null,()=>audFail(txt,o));return}audFail(txt,o)}
function audFail(txt,o){const el=$("toast");if(!el)return;el.innerHTML=`<span>${esc(t("aud_fail"))}</span><button type="button" class="go">${esc(t("retry"))}</button>`;el.hidden=false;clearTimeout(audFail.t);audFail.t=setTimeout(()=>el.hidden=true,8000);
 el.querySelector("button").onclick=()=>{el.hidden=true;vRetry.done={};Object.keys(VA).forEach(k=>delete VA[k]);speak(txt,o)}}
function tts(txt,o){if(!syn)return;const u=new SpeechSynthesisUtterance(txt.replace(/(\d)-(?=\d)/g,"$1 ")),v=o.voice||myVoice();u.lang=v?.lang||"en-GB";if(v)u.voice=v;u.rate=o.rate||+S.set.rate;syn.speak(u)}
const canSpeak=()=>!!syn||AUD.m.length+AUD.f.length>0;
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)speak(b.dataset.say)});
const lis=(x,l)=>canSpeak()?`<button type="button" class="line" data-say="${esc(x)}">${esc(l||t("listen"))}</button>`:"";
const playFile=(src,vol=1)=>{try{const a=new Audio(encodeURI(src));a.volume=vol;a.play().catch(()=>{});return a}catch{}};
let wh;const whistle=()=>{try{wh=wh||new Audio("whistle.mp3");wh.currentTime=0;wh.play().catch(()=>{})}catch{}};
let actx,noise;
function crowd(on){try{if(!on){noise?.stop();noise=null;return}if(noise)return;actx=actx||new AudioContext();actx.resume?.();
 const b=actx.createBuffer(1,actx.sampleRate*3,actx.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.2*(.8+.2*Math.sin(i/9000))}
 const s=actx.createBufferSource();s.buffer=b;s.loop=true;const f=actx.createBiquadFilter();f.type="lowpass";f.frequency.value=1100;const g=actx.createGain();g.gain.value=.12;s.connect(f).connect(g).connect(actx.destination);s.start();noise=s}catch{}}
const voiceName=v=>{try{return new Intl.DisplayNames([S.set.ui],{type:"language"}).of(v.lang.replace("_","-"))}catch{return v.lang}};

// ---------- dictation ----------
let dict=null,hearing=null;
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
// same shape as Claude's dictation, built on the browser's own speech recognition
function webDict(){const cb={p:[],f:[],s:[]};let r=null;const emit=(k,v)=>cb[k].forEach(fn=>fn(v));
 return{start(){return new Promise((res,rej)=>{try{r=new SRC();r.lang="en-GB";r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
  r.onresult=e=>{let fin="",part="";for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];x.isFinal?fin+=x[0].transcript:part+=x[0].transcript}if(part)emit("p",{text:part});if(fin)emit("f",{text:fin})};
  r.onerror=e=>{webDict.err=e.error};r.onend=()=>emit("s",{state:"idle"});webDict.err=null;r.start();res()}catch(e){rej(e)}})},
  stop(){try{r?.stop()}catch{}},onPartial(fn){cb.p.push(fn)},onFinal(fn){cb.f.push(fn)},onState(fn){cb.s.push(fn)}}}
function mic(btn,onText,onEnd){if(!dict)return;if(hearing){dict.stop();return}
 let fin="";hearing={part:x=>onText((fin+" "+x).trim()),fin:x=>{fin=(fin+" "+x).trim();onText(fin)},end:()=>{hearing=null;btn.textContent=t("speak");onEnd?.(fin)}};
 btn.textContent=t("stop");syn?.cancel();vStop();dict.start().catch(()=>{hearing=null;btn.textContent=t("speak");onText("");$("talkNote").textContent=t("mic_off")})}

// ---------- pitch ----------
const shirt=(f,n,c)=>`<svg viewBox="0 0 68 63" aria-hidden="true"><path d="M22 3 4 13l7 17 8-4v34h30V26l8 4 7-17L46 3c-3 6-21 6-24 0Z" fill="${f}"/><path d="M42 5v55h7V26l8 4 7-17L46 3Z" fill="#000" opacity=".13"/><path d="M22 3c3 7 21 7 24 0" fill="none" stroke="${c}" stroke-width="3"/><text x="34" y="47" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="29" fill="${c}">${n}</text></svg>`;
function pitch(v){const W=v?100:160,H=v?168:84,m=2.5,at=(p,s)=>v?[s*W/100,H-p*H/100]:[p*W/100,s*H/100];
 let g="";for(let i=0;i<8;i+=2)g+=v?`<rect y="${i*H/8}" width="${W}" height="${H/8}" fill="var(--grass2)"/>`:`<rect x="${i*W/8}" width="${W/8}" height="${H}" fill="var(--grass2)"/>`;
 const c=[W/2,H/2],l=v?`<path d="M${m} ${c[1]}H${W-m}"/><path d="M22 ${m}v24h56V${m}M36 ${m}v9h28V${m}M22 ${H-m}v-24h56v24M36 ${H-m}v-9h28v9M40 26.5a13 13 0 0 0 20 0M40 ${H-26.5}a13 13 0 0 1 20 0"/>`:`<path d="M${c[0]} ${m}V${H-m}"/><path d="M${m} 18h24v48H${m}M${m} 30h9v24H${m}M${W-m} 18h-24v48h24M${W-m} 30h-9v24h9M26.5 33a11 11 0 0 1 0 18M${W-26.5} 33a11 11 0 0 0 0 18"/>`;
 const pt=NODES.map(u=>at(u.p,u.s)),end=at(98,50);
 return `<svg class="g ${v?"t":"w"}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect width="${W}" height="${H}" fill="var(--grass)"/>${g}<g fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".5"><rect x="${m}" y="${m}" width="${W-2*m}" height="${H-2*m}"/><circle cx="${c[0]}" cy="${c[1]}" r="13"/>${l}</g><polyline points="${[...pt,end].map(q=>q.join()).join(" ")}" fill="none" stroke="var(--gold)" stroke-width=".9" stroke-dasharray="2 1.6"/><circle cx="${end[0]}" cy="${end[1]}" r="1.7" fill="#fff"/></svg>`}
const nextU=()=>U.findIndex((_,a)=>known(a)<size(a));
const NODES=[{u:[0]},{u:[1]},{u:[2]},{u:[3]},{u:[4]},{u:[5,6,7],press:1,p:71,s:30},{u:[8]}].map(o=>({p:U[o.u[0]].p,s:U[o.u[0]].s,...o}));
const nextG=()=>{const order=[...G.map((g,a)=>a).filter(a=>a>=NU&&G[a].d==="3"),...(divOpen("2")?G.map((g,a)=>a).filter(a=>a>=NU&&G[a].d==="2"):[]),...(unlocked()?[...U.map((_,a)=>a),...G.map((g,a)=>a).filter(a=>a>=NU&&G[a].d==="1")]:[])];return order.find(a=>known(a)<size(a))??-1};
function home(){const nx=nextU();$("field").innerHTML=pitch(1)+pitch(0)+NODES.map((o,a)=>{const k=o.u.reduce((s,i)=>s+known(i),0),n=o.u.reduce((s,i)=>s+size(i),0),d=k===n,cur=o.u.includes(nx);return `<button class="pos" data-n="${a}" style="--p:${o.p}%;--s:${o.s}%">${d?shirt("var(--gold)",a+1,"#221b00"):cur?shirt("var(--red)",a+1,"#fff"):shirt("#fff",a+1,"#14522e")}<span ${o.press?"":'lang="en"'}>${o.press?esc(t("press_h")):U[o.u[0]].n}</span><i>${d?t("learned"):k?t("of",{k,n}):cur?t("start_here"):t("n_phrases",{n})}</i></button>`}).join("");
 const ng=nextG(),pe=examDue();$("next").textContent=pe?t("ex_next",{d:t(DIVK[pe])}):ng>=0?t(known(ng)?"cont_l":"play",{n:G[ng].n}):t("review_all");
 $("stat").textContent=t("stat",{a:S.days[day()]||0,b:S.set.goal,c:streak()});
 const tp=S.days[day()]||0,gl=+S.set.goal;$("tPts").textContent=tp;$("tGoal").textContent=t("goal_of",{n:gl});$("tRing").setAttribute("stroke-dasharray",`${Math.min(1,tp/gl)*264} 264`);$("tRing").style.opacity=tp?1:0;$("tStreak").textContent=streak();$("tDue").textContent=due().length;$("tMet").textContent=metN()+" / "+all.length;$("eyeb").textContent=t(DIVK[S.set.div||"3"])}
$("field").onclick=e=>{const b=e.target.closest("[data-n]");if(!b)return;const o=NODES[+b.dataset.n];o.press?pressPick():lesson(o.u[0])};
function pressPick(){const sc=["3–1","1–1","0–2"],L3=["press_win","press_draw","press_loss"];
 $("pickBody").innerHTML=`<h2>${esc(t("press_h"))}</h2><p class="s">${esc(t("press_p"))}</p>${[5,6,7].map((u,i)=>{const k=known(u),n=size(u);return `<button class="opt" data-u="${u}"><b class="sc" dir="ltr">${sc[i]}</b><span>${esc(t(L3[i]))}<small>${k===n?t("learned"):t("of",{k,n})}</small></span><span aria-hidden="true">›</span></button>`}).join("")}<button class="line" id="pickX">${esc(t("cancel"))}</button>`;
 $("pick").hidden=false;$("pickBody").querySelector(".opt").focus()}
$("pick").onclick=e=>{const b=e.target.closest("[data-u]");if(b){$("pick").hidden=true;lesson(+b.dataset.u)}else if(e.target.id==="pickX"||e.target.id==="pick")$("pick").hidden=true};
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("pick").hidden)$("pick").hidden=true});
$("next").onclick=()=>{const pe=examDue();if(pe){S.set.div=pe;save();return examStart(pe,"final")}const g=nextG();g>=0?(S.set.div=g<NU?"1":G[g].d,save(),lesson(g)):location.hash="review"};

// ---------- practice engine ----------
let P=null,pendingOk=null;
const kinds=(w,f)=>f?["photo","form","photo","form",...(canSpeak()?["hear"]:[])]:["pick","rev","build",...(w?["photo","photo"]:[]),...(canSpeak()?["hear"]:[]),...(dict&&!w?["say"]:[])];
const begin=(q,o={})=>{P={q,i:0,ok:0,n:0,miss:{},right:{},...o};show()};
// exercise types, in the order the blocks come
const blocksFor=a=>{const w=a>=NU,F=w&&G[a].n==="Formations",ph=w&&G[a].it.some(x=>IMG(x[0]));const hr=canSpeak()?["hear"]:[],sy=dict&&!F?["say"]:[];
 return F?["photo","form",...hr]:ph?["photo","pick",...hr,"build",...sy]:["pick","rev",...hr,"build",...sy]};
const blockQ=(kind,items)=>[["intro:"+kind,"intro"],...shuf(items).slice(0,kind==="build"?5:kind==="say"?4:99).map(x=>[x.id,kind])];
function lesson(a){const it=all.filter(i=>i.u===a),fresh=it.filter(i=>!S.cards[i.id]),q=[];
 if(fresh.length)fresh.forEach(x=>q.push([x.id,"card"]));            // teach the whole set first
 blocksFor(a).forEach(k=>q.push(...blockQ(k,it)));begin(q,{u:a,taught:fresh.length>0})}
function speakDrill(){const met=all.filter(i=>S.cards[i.id]&&!/^\d/.test(i.x[0])),pool=shuf(met.length>=8?met:all.filter(i=>i.w&&G[i.u].d==="3")).slice(0,8);begin([["intro:say","intro"],...pool.map(x=>[x.id,"say"])],{spk:1})}
function review(){const d=shuf(due().slice(0,20));if(!d.length)return;const by_k={};
 d.forEach((x,j)=>{const ks=blocksFor(x.u).filter(k=>k!=="build"),k=ks[j%ks.length];(by_k[k]=by_k[k]||[]).push(x)});
 const q=[];["photo","pick","rev","hear","form"].forEach(k=>{if(by_k[k])q.push(...blockQ(k,by_k[k]))});begin(q,{rev:1})}
$("startReview").onclick=review;$("spkGo").onclick=speakDrill;
function grammar(k){const g=GR.find(g=>g.k===k);begin([["r:"+k,"rule"],["intro:gap","intro"],...shuf(g.q.map((_,i)=>["g:"+k+":"+i,"gap"]))],{gram:k})}
function coach(){const q=shuf(CZ.map((z,i)=>[i,z])).slice(0,10).map(([i,z])=>["c:"+i+":"+(Math.random()*z.i.length|0),"coach"]);begin([["intro:coach","intro"],...q],{coach:1})}
$("coachGo").onclick=coach;
function lineup(){const g=G.findIndex(g=>g.n==="Formations"),q=shuf(all.filter(i=>i.u===g)).slice(0,6).map(i=>[i.id,"lineup"]);begin([["intro:lineup","intro"],...q],{lu:1})}
function tac(){const g=G.findIndex(g=>g.tac),q=shuf(all.filter(i=>i.u===g)).slice(0,6).flatMap(i=>TPH[i.x[0]]&&BOARD[i.x[0]]?[[i.id,"tacph"],[i.id,"board"]]:[[i.id,BOARD[i.x[0]]?"board":"tac"]]);begin([["intro:tac","intro"],...q],{tac:1})}
$("tacGo").onclick=tac;$("luGo").onclick=lineup;$("hideW").onchange=e=>{S.set.hideW=e.target.checked;save()};
const pitchSVG=()=>{let st="";for(let i=0;i<105;i+=21)st+=`<rect x="${i}" y="0" width="10.5" height="68" fill="#218549"/>`;const L='fill="none" stroke="#fff" stroke-width=".5"';
 return `<svg class="cpitch" id="cp" viewBox="-5 -5 115 83" role="img" aria-label="Football pitch"><rect x="-5" y="-5" width="115" height="83" fill="#14522e"/><rect x="0" y="0" width="105" height="68" fill="#1d7a43"/>${st}
 <g ${L}><rect x="0" y="0" width="105" height="68"/><path d="M52.5 0V68"/><circle cx="52.5" cy="34" r="9.15"/><rect x="88.5" y="13.84" width="16.5" height="40.32"/><rect x="0" y="13.84" width="16.5" height="40.32"/><rect x="99.5" y="24.84" width="5.5" height="18.32"/><rect x="0" y="24.84" width="5.5" height="18.32"/><path d="M88.5 26.7a9.15 9.15 0 0 0 0 14.6M16.5 26.7a9.15 9.15 0 0 1 0 14.6"/></g>
 <g fill="#fff"><circle cx="52.5" cy="34" r=".6"/><circle cx="94" cy="34" r=".6"/><circle cx="11" cy="34" r=".6"/></g>
 <g fill="none" stroke="#fff" stroke-width=".7"><path d="M105 30.34h2.4v7.32H105M0 30.34h-2.4v7.32H0"/></g>
 ${[[0,0],[105,0],[0,68],[105,68]].map(([x,y])=>`<path d="M${x} ${y}v-3.4" stroke="#fff" stroke-width=".4"/><path d="M${x} ${y-3.4}l${x?-2:2} .7l${x?2:-2} .7z" fill="#ffd23f"/>`).join("")}
 <g fill="#0c3a20" stroke="#fff" stroke-width=".3"><rect x="40" y="70.5" width="10" height="4" rx="1"/><rect x="55" y="70.5" width="10" height="4" rx="1"/></g>
 <path d="M38 -2.6H64" stroke="#ffd23f" stroke-width=".8"/><path d="M66.5 -2.6l-3 -1.8v3.6z" fill="#ffd23f"/><g id="cpH" fill="#ffd23f" fill-opacity=".45" stroke="#ffd23f" stroke-width=".4"></g><g id="cpM"></g></svg>`};
function fast(){const met=all.filter(i=>S.cards[i.id]),pool=shuf(met.length>=8?met:all.filter(i=>i.u<NU)).slice(0,8);begin([["intro:fast","intro"],...pool.map(x=>[x.id,"fast"])],{fast:1})}
$("fastGo").onclick=fast;
function placement(){const pick=(f,n,k="pick")=>shuf(all.filter(f)).slice(0,n).map(x=>[x.id,k]),hk=canSpeak()?"hear":"pick",w3=i=>i.w&&G[i.u].d==="3"&&!/^\d/.test(i.x[0]),w2=i=>i.w&&G[i.u].d==="2"&&!/^\d/.test(i.x[0]);
 const a3=pick(w3,5),a2=pick(w2,5);const q=[...a3.slice(0,2),[a3[2][0],hk],...a2.slice(0,2),[a2[2][0],hk],...a2.slice(3,5),...pick(i=>i.u>=4&&i.u<NU,2,"pick")];begin([["intro:test","intro"],...q],{test:1})}
function show(){stopChant();$("play").hidden=false;document.body.style.overflow="hidden";$("pb").style.width=P.i/P.q.length*100+"%";$("fb").textContent="";$("foot").className="";$("cont").disabled=true;$("cont").textContent=t("cont");pendingOk=null;
 const st=$("stage");if(P.i>=P.q.length)return done();
 let [id,k]=P.q[P.i];if(k!=="fast")crowd(false);
 if(k==="rule"){const g=GR.find(g=>g.k===id.slice(2));st.innerHTML=`<p class="s">${t("grammar")}: ${esc(g.g)}</p><div class="phrase" lang="en">${esc(g.n)}</div><div class="rule" dir="auto">${S.set.ui==="ar"?esc(g.r.ar).replace(/([A-Za-z][A-Za-z'’ ,→-]*[A-Za-z]!?)/g,"<bdi>$1</bdi>"):esc(g.r[S.set.ui]||g.r.en)}</div>${S.set.ui!=="en"?`<div class="rule" lang="en" dir="ltr">${esc(g.r.en)}</div>`:""}${g.ex.map(e=>`<div class="row" lang="en"><b style="flex:1">${esc(e)}</b>${lis(e)}</div>`).join("")}`;$("cont").disabled=false;$("cont").focus();return}
 if(k==="intro"){const kind=id.slice(6),parts=P.q.filter(q=>q[1]==="intro"),n=parts.findIndex(q=>q===P.q[P.i])+1,first=n===1&&P.taught;
  const keyT=kind==="photo"&&P.u!=null&&G[P.u]?.n==="Formations"?"which_form":"pt_"+kind;
  st.innerHTML=`${parts.length>1?`<p class="s">${esc(t("part_n",{n,m:parts.length}))}</p>`:""}<h1>${esc(t(keyT))}</h1><p class="tr">${esc(t("pi_"+kind))}</p>`;
  if(first)playFile(SFX_START,.9);$("cont").textContent=t("start");$("cont").disabled=false;$("cont").focus();return}
 const c=get(id),x=c.x;
 if(k==="coach"){st.innerHTML=`<div class="row"><div class="inst" lang="en" style="flex:1">${S.set.hideW?"":esc(x[0])}</div><button type="button" class="line" id="cAgain">${t("play_again")}</button></div><p class="dir">${esc(t("attack"))}</p>${pitchSVG()}`;
  const say=()=>{syn?.cancel();vStop();playFile(SFX_WHISTLE,.8);setTimeout(()=>speak(x[0]),550)};say();$("cAgain").onclick=say;
  const sv=$("cp");sv.onclick=e=>{if(pendingOk!==null)return;const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(sv.getScreenCTM().inverse()),ok=c.z.a(q.x,q.y);
   $("cpM").innerHTML=`<circle cx="${q.x}" cy="${q.y}" r="2.2" fill="${ok?"#fff":"#d92c20"}" stroke="#000" stroke-width=".4"/>`;$("cpH").innerHTML=c.z.h;
   const hit=ok?c.z:(CZ_ORDER.map(n=>CZ.find(z=>z.n===n)).find(z=>z.a(q.x,q.y))||CZ.find(z=>(z.n==="left wing"||z.n==="right wing")&&z.a(q.x,q.y))||(q.x>=0&&q.x<=105&&q.y>=0&&q.y<=68?CZ.find(z=>z.n===(q.x<52.5?"our half":"their half")):null)),zn=hit?hit.n+(zoneTr(hit.n)?" ("+zoneTr(hit.n)+")":""):t("outside");
   if(S.set.hideW)st.querySelector(".inst").textContent=x[0];
   mark(ok,ok?t("right_place")+" "+c.z.n+(zoneTr(c.z.n)?" = "+zoneTr(c.z.n):""):t("you_touched",{z:zn}))};return}
 if(k==="lineup"){const F=x[0],BANDS=[["DEFENCE",79,90],["DEFENSIVE MIDFIELD",69,79],["MIDFIELD",58,69],["ATTACKING MIDFIELD",46,58],["ATTACK",29,40]];
  const tok=Array.from({length:10},(_,i)=>({i,b:-1,x:0,y:0}));let sel=null;
  st.innerHTML=`<div class="row"><div class="inst" lang="en" style="flex:1" id="luF">${t("lu_hear")}</div><button type="button" class="line" id="cAgain">${t("play_again")}</button></div><p class="dir">${esc(t("lu_dir"))}</p>
  <svg id="lu" class="lu" viewBox="-2 22 72 102" role="application" aria-label="${esc(t("lu_label"))}"><rect x="-2" y="22" width="72" height="102" fill="#14522e"/><rect x="0" y="22" width="68" height="83" fill="#1d7a43"/><rect x="0" y="22" width="68" height="30.5" fill="#1a6f3d"/><rect x="0" y="40" width="68" height="6" fill="#1a6f3d"/>
  ${BANDS.map((b,i)=>`<rect class="lub" data-b="${i}" x="0" y="${b[1]}" width="68" height="${b[2]-b[1]}" fill="${i%2?"#218549":"#1f7f46"}" tabindex="0" role="button" aria-label="${b[0]}"/><text x="1.4" y="${b[1]+2.6}" font-size="1.9" font-weight="700" fill="#fff" fill-opacity=".55" font-family="Inter,sans-serif" pointer-events="none" letter-spacing=".15">${b[0]}</text>`).join("")}
  <g fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".4" pointer-events="none"><path d="M0 22H68V105H0Z"/><path d="M0 52.5H68"/><circle cx="34" cy="52.5" r="9.15"/><rect x="13.84" y="88.5" width="40.32" height="16.5"/><rect x="24.84" y="99.5" width="18.32" height="5.5"/></g><rect x="30.34" y="105" width="7.32" height="1.6" fill="none" stroke="#fff" stroke-width=".4"/>
  <circle cx="34" cy="52.5" r=".6" fill="#fff" fill-opacity=".7" pointer-events="none"/><text x="34" y="25.4" text-anchor="middle" font-size="2.3" font-weight="700" fill="#fff" fill-opacity=".75" font-family="Inter,sans-serif" pointer-events="none">↑ ATTACK · THEIR HALF</text><text x="66.5" y="51.6" text-anchor="end" font-size="1.7" fill="#fff" fill-opacity=".6" font-family="Inter,sans-serif" pointer-events="none">HALFWAY LINE</text>
  <rect id="luBench" x="0" y="109" width="68" height="12" rx="2" fill="#0d2117" stroke="#fff" stroke-opacity=".25" stroke-width=".3"/><text x="34" y="111.6" text-anchor="middle" font-size="1.9" fill="#fff" fill-opacity=".6" font-family="Inter,sans-serif" pointer-events="none">${esc(t("lu_bench"))}</text>
  <g pointer-events="none"><circle cx="34" cy="101" r="2.6" fill="#f5c542" stroke="#0b2a1a" stroke-width=".5"/><text x="34" y="101.8" text-anchor="middle" font-size="2.1" font-weight="800" fill="#0b2a1a" font-family="Inter,sans-serif">GK</text></g>
  <g id="luT"></g></svg><div class="row"><b id="luC" style="flex:1"></b><button class="line" id="luR">${t("reset")}</button><button class="go" id="luK" disabled>${t("check")}</button></div><div id="luA"></div>`;
  const say=()=>{syn?.cancel();vStop();playFile(SFX_WHISTLE,.8);setTimeout(()=>speak(F),550)};say();$("cAgain").onclick=say;
  const svg=$("lu"),pt=e=>{const q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const r=q.matrixTransform(svg.getScreenCTM().inverse());return [r.x,r.y]};
  const layout=()=>{BANDS.forEach((b,bi)=>{const on=tok.filter(k=>k.b===bi).sort((p,q)=>p.x-q.x);on.forEach((k,j)=>{k.x=68*(j+1)/(on.length+1);k.y=(b[1]+b[2])/2})});const off=tok.filter(k=>k.b<0);off.forEach((k,j)=>{k.x=4+j*6.6;k.y=116})};
  const draw=()=>{$("luT").innerHTML=tok.map(k=>`<g class="lut${sel===k.i?" on":""}" data-t="${k.i}" transform="translate(${k.x.toFixed(2)} ${k.y.toFixed(2)})" tabindex="0" role="button" aria-label="${esc(t("lu_player",{n:k.i+1}))}"><circle r="3.6" fill="transparent"/><circle r="2.6" fill="#fff" stroke="${sel===k.i?"#f5c542":"#0b2a1a"}" stroke-width="${sel===k.i?.9:.5}"/></g>`).join("");
   const n=tok.filter(k=>k.b>=0).length;$("luC").textContent=t("players_n",{n});$("luK").disabled=n!==10||pendingOk!==null};
  const place=(k,b)=>{if(b>=0&&tok.filter(q=>q.b===b&&q!==k).length>=6)b=k.b;k.b=b;sel=null;layout();draw()};
  const bandAt=p=>p[0]<0||p[0]>68?-1:BANDS.findIndex(b=>p[1]>=b[1]&&p[1]<b[2]);
  let drag=null,moved=false;
  svg.addEventListener("pointerdown",e=>{if(pendingOk!==null)return;const g=e.target.closest(".lut");if(!g)return;drag=tok[+g.dataset.t];moved=false;svg.setPointerCapture(e.pointerId)});
  svg.addEventListener("pointermove",e=>{if(!drag)return;const p=pt(e);if(!moved&&Math.hypot(p[0]-drag.x,p[1]-drag.y)<1.5)return;moved=true;drag.x=p[0];drag.y=p[1];const el=svg.querySelector(`[data-t="${drag.i}"]`);el&&el.setAttribute("transform",`translate(${p[0]} ${p[1]})`)});
  svg.addEventListener("pointerup",e=>{if(!drag)return;const k=drag;drag=null;if(moved){place(k,bandAt(pt(e)))}else{sel=sel===k.i?null:k.i;draw()}});
  svg.addEventListener("click",e=>{if(pendingOk!==null||sel==null)return;const r=e.target.closest(".lub,#luBench");if(!r)return;place(tok[sel],r.id==="luBench"?-1:+r.dataset.b)});
  svg.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;const g=e.target.closest(".lut"),r=e.target.closest(".lub");if(g){e.preventDefault();sel=sel===+g.dataset.t?null:+g.dataset.t;draw()}else if(r&&sel!=null){e.preventDefault();place(tok[sel],+r.dataset.b)}});
  $("luR").onclick=()=>{if(pendingOk!==null)return;tok.forEach(k=>k.b=-1);sel=null;layout();draw()};
  $("luK").onclick=()=>{const got=BANDS.map((_,bi)=>tok.filter(k=>k.b===bi).length).filter(n=>n>0).join("-"),ok=got===F;$("luK").disabled=true;$("luF").textContent=F;
   if(!ok){$("luA").innerHTML=`<p class="s">${esc(t("lu_you",{f:got}))} ${esc(t("lu_ghost"))}</p>`;const L=F.split("-").map(Number),map=L.length===3?[0,2,4]:L.length===4?(L[2]>=4?[0,1,2,4]:[0,1,3,4]):[0,1,2,3,4];
    svg.insertAdjacentHTML("beforeend",`<g pointer-events="none">${L.map((n,li)=>{const b=BANDS[map[li]],y=(b[1]+b[2])/2;return Array.from({length:n},(_,j)=>`<circle cx="${(68*(j+1)/(n+1)).toFixed(2)}" cy="${y}" r="2.6" fill="#f5c542" fill-opacity=".35" stroke="#f5c542" stroke-width=".6" stroke-dasharray="1 .7"/>`).join("")}).join("")}</g>`)}speak(F);mark(ok,ok?t("form_right"):F+" = "+T(x))};
  layout();draw();return}
 if(k==="board"){const B=BOARD[x[0]];if(!B){P.q[P.i][1]="tac";return show()}
  const BO=[3.6,-3],ballAt=()=>B.bm?[B.me[0]+BO[0],B.me[1]+BO[1]]:B.b!=null?[B.m[B.b][0]+BO[0],B.m[B.b][1]+BO[1]]:null,bl=ballAt(),TK=c=>`<g transform="scale(.78)">${tP(0,0,c)}</g>`;
  const g=(cls,i,x0,y0,inner,lab)=>`<g class="${cls}"${i!=null?` data-i="${i}"`:""} transform="translate(${x0} ${y0})"${lab?` tabindex="0" role="button" aria-label="${esc(lab)}"`:""}><circle r="7" fill="transparent"/>${inner}</g>`;
  const mates=B.m.map((p,i)=>g("bm",i,p[0],p[1],TK("#ffffff"),B.type==="pass"||B.type==="tap"?t("bd_mate",{n:i+1}):"")).join(""),opps=B.o.map(p=>`<g class="bo" transform="translate(${p[0]} ${p[1]})">${TK("#e0453a")}</g>`).join("");
  st.innerHTML=`<div class="row"><div class="inst" lang="en" style="flex:1">${S.set.hideW?"":esc(x[0])}</div><button type="button" class="line" id="cAgain">${t("play_again")}</button></div><p class="dir">${esc(t("bd_"+B.type))}</p>
  <div class="bdw"><svg id="bd" class="bd" viewBox="-4 -9 110 92" role="application" aria-label="${esc(t("bd_label"))}"><defs><marker id="tacY" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f5c542"/></marker><marker id="tacW" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff"/></marker></defs>${HALF_BASE}
  ${B.hole?`<circle cx="${B.hole[0]}" cy="${B.hole[1]}" r="3.4" fill="none" stroke="#fff" stroke-opacity=".6" stroke-dasharray="1.5 1.5"/><path d="M${B.hole[0]} ${B.hole[1]-5}L${B.m[0][0]} ${B.m[0][1]+6}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-dasharray="3 2.5" marker-end="url(#tacW)"/>`:""}
  <g id="bdZ"></g><g id="bdL"></g>${mates}${opps}<g id="bdBall"${bl?` transform="translate(${bl[0]} ${bl[1]})"`:` style="display:none"`}><g transform="scale(.8)">${BALL(0,0)}</g></g>
  <g id="bdMe" transform="translate(${B.me[0]} ${B.me[1]})" tabindex="0" role="button" aria-label="${esc(t("bd_you"))}"><circle r="8" fill="transparent"/><circle id="bdRing" r="7.6" fill="none" stroke="#f5c542" stroke-width="2" stroke-dasharray="0 60" transform="rotate(-90)"/><g transform="scale(.78)">${TAC_ME(0,0)}</g></g><g id="bdFx"></g></svg><div id="bdT" class="bdt" aria-live="polite"></div></div>`;
  const say=()=>{syn?.cancel();vStop();playFile(SFX_WHISTLE,.8);setTimeout(()=>speak(x[0]),550)};say();$("cAgain").onclick=say;
  const svg=$("bd"),me=$("bdMe"),ball=$("bdBall"),fx=$("bdFx");let pos=[...B.me],done=false,timer=null;
  const put=(el,p)=>el.setAttribute("transform",`translate(${p[0]} ${p[1]})`),pt=e=>{const q=svg.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const r=q.matrixTransform(svg.getScreenCTM().inverse());return [Math.max(2,Math.min(98,r.x)),Math.max(2,Math.min(75,r.y))]};
  const anim=(el,a,b,ms,cb)=>{const t0=performance.now(),f=n=>{const k=Math.min(1,(n-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;put(el,[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e]);k<1?requestAnimationFrame(f):cb&&cb()};requestAnimationFrame(f)};
  const line=(a,b,col)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,s=L>10?5/L:0;$("bdL").insertAdjacentHTML("beforeend",(col==="w"?PASS:RUN)(`M${(a[0]+dx*s).toFixed(1)} ${(a[1]+dy*s).toFixed(1)}L${(b[0]-dx*s).toFixed(1)} ${(b[1]-dy*s).toFixed(1)}`).replace(/stroke-width="[\d.]+"/,`stroke-width="${col==="w"?1.3:1.6}"`).replace(/stroke-dasharray="4.5 2.5"/,`stroke-dasharray="3 1.8"`))};
  const ZS=B.zs||[B.z],zone=()=>{$("bdZ").innerHTML=ZS.map(z=>z.length===4?`<rect x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" rx="2" fill="#f5c542" fill-opacity=".28" stroke="#f5c542" stroke-width=".6" stroke-dasharray="1.6 1.2"/>`:`<circle cx="${z[0]}" cy="${z[1]}" r="${z[2]}" fill="#f5c542" fill-opacity=".28" stroke="#f5c542" stroke-width=".6" stroke-dasharray="1.6 1.2"/>`).join("")};
  const inZ=p=>{let ok=ZS.some(z=>z.length===4?p[0]>=z[0]&&p[0]<=z[0]+z[2]&&p[1]>=z[1]&&p[1]<=z[1]+z[3]:Math.hypot(p[0]-z[0],p[1]-z[1])<=z[2]);
   if(ok&&B.min&&B.b!=null)ok=Math.hypot(p[0]-B.m[B.b][0],p[1]-B.m[B.b][1])>=B.min;if(ok&&B.goalside)ok=p[1]>B.goalside;return ok};
  const finish=(ok,extra)=>{if(done)return;done=true;clearInterval(timer);$("bdT").textContent="";if(S.set.hideW)st.querySelector(".inst").textContent=x[0];mark(ok,(ok?t("bd_good"):extra||t("bd_zone"))+" "+x[0]+" = "+T(x))};
  const bubble=(p,txt)=>{fx.innerHTML=`<g transform="translate(${p[0]} ${p[1]-11})"><rect x="-13" y="-5" width="26" height="9" rx="2.4" fill="#fff"/><path d="M-2.5 4l2.5 3 2.5-3z" fill="#fff"/><text y="1.6" text-anchor="middle" font-size="5" font-weight="700" fill="#0b2a1a" font-family="Inter,sans-serif">${esc(txt)}</text></g>`};
  if(B.type==="drag"){let drag=false,moved=0;const start=[...B.me];
   const judge=()=>{if(done||pendingOk!==null)return;if(Math.hypot(pos[0]-start[0],pos[1]-start[1])<3){$("bdT").textContent=t("bd_drag");return}
    const ok=inZ(pos);line(start,pos);if(!ok){zone();setTimeout(()=>{line(pos,B.a);anim(me,pos,B.a,700)},350)}finish(ok)};
   me.addEventListener("pointerdown",e=>{if(done)return;drag=true;moved=0;me.setPointerCapture(e.pointerId);me.classList.add("on")});
   me.addEventListener("pointermove",e=>{if(!drag)return;pos=pt(e);moved++;put(me,pos)});
   me.addEventListener("pointerup",()=>{if(!drag)return;drag=false;me.classList.remove("on");judge()});
   me.addEventListener("keydown",e=>{const m={ArrowLeft:[-4,0],ArrowRight:[4,0],ArrowUp:[0,-4],ArrowDown:[0,4]}[e.key];if(m&&!done){e.preventDefault();pos=[Math.max(2,Math.min(98,pos[0]+m[0]/1.5)),Math.max(2,Math.min(75,pos[1]+m[1]/1.5))];put(me,pos)}else if(e.key==="Enter"){e.preventDefault();judge()}});
   return}
  if(B.type==="pass"||B.type==="tap"){const goodP=B.m[B.good[0]];
   if(B.timer){let n=B.timer;$("bdT").textContent=t("bd_time",{n});timer=setInterval(()=>{n--;if(done)return clearInterval(timer);if(n>0){$("bdT").textContent=t("bd_time",{n});return}
    $("bdT").textContent="";svg.querySelectorAll(".bo").forEach((o,i)=>{const tr=o.getAttribute("transform").match(/[\d.]+/g).map(Number);if(Math.hypot(tr[0]-B.me[0],tr[1]-B.me[1])<16)anim(o,tr,[B.me[0]+(tr[0]-B.me[0])*.35,B.me[1]+(tr[1]-B.me[1])*.35],500)});
    line(B.me,goodP,"w");finish(false,t("bd_slow"))},1000)}
   const pick=el=>{if(done||pendingOk!==null||!el)return;const i=+el.dataset.i,p=B.m[i],ok=B.good.includes(i);
    if(B.type==="pass"){anim(ball,[B.me[0]+BO[0],B.me[1]+BO[1]],[p[0]+BO[0],p[1]+BO[1]],550);if(!ok){setTimeout(()=>line(B.me,goodP,"w"),600)}}
    else{bubble(ok?p:goodP,B.shout);el.querySelector("circle:last-child").setAttribute("stroke",ok?"#f5c542":"#e0453a")}
    finish(ok,B.type==="pass"?t("bd_wrongpass"):t("bd_wrongtap"))};
   svg.querySelectorAll(".bm").forEach(el=>{el.onclick=()=>pick(el);el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(el)}}});return}
  if(B.type==="hold"){const ring=$("bdRing"),C=2*Math.PI*7.6,need=1800;let t0=0,raf=0;
   const mates=[...svg.querySelectorAll(".bm")],from=B.m,to=B.to;
   const step=n=>{const k=Math.min(1,(n-t0)/need);ring.setAttribute("stroke-dasharray",`${C*k} ${C}`);mates.forEach((el,i)=>put(el,[from[i][0]+(to[i][0]-from[i][0])*k,from[i][1]+(to[i][1]-from[i][1])*k]));
    if(k<1)raf=requestAnimationFrame(step);else{fx.innerHTML="";finish(true)}};
   const down=e=>{if(done||t0)return;e?.preventDefault?.();t0=performance.now();me.classList.add("on");raf=requestAnimationFrame(step)};
   const up=()=>{if(done||!t0)return;cancelAnimationFrame(raf);t0=0;me.classList.remove("on");ring.setAttribute("stroke-dasharray","0 60");mates.forEach((el,i)=>put(el,from[i]));$("bdT").textContent=t("bd_keep")};
   me.addEventListener("pointerdown",e=>{me.setPointerCapture(e.pointerId);down(e)});me.addEventListener("pointerup",up);me.addEventListener("pointercancel",up);
   me.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();down()}});me.addEventListener("keyup",e=>{if(e.key===" "||e.key==="Enter")up()});return}
 }
 if(k==="tacph"){if(!TPH[x[0]]){P.q[P.i][1]="tac";return show()}
  const o=shuf([c,...shuf(all.filter(i=>i.u===c.u&&i.id!==id&&TPH[i.x[0]])).slice(0,3)]);
  st.innerHTML=`<div class="row"><div class="inst" lang="en" style="flex:1">${S.set.hideW?"":esc(x[0])}</div><button type="button" class="line" id="cAgain">${t("play_again")}</button></div><p class="dir">${esc(t("tph_dir"))}</p><div class="ans tacg tph">${o.map(i=>`<button data-a="${i.id}" aria-label="${esc(t("tph_opt"))}"><img class="pic" src="photos/tactics/${TPH[i.x[0]]}" alt="" loading="eager"></button>`).join("")}</div>`;
  const say=()=>{syn?.cancel();vStop();playFile(SFX_WHISTLE,.8);setTimeout(()=>speak(x[0]),550)};say();$("cAgain").onclick=say;
  st.querySelector(".ans").onclick=e=>{const b=e.target.closest("[data-a]");if(!b||pendingOk!==null)return;const ok=b.dataset.a===id;st.querySelector(`[data-a="${id}"]`).className="r";if(!ok)b.className="x";st.querySelectorAll("[data-a]").forEach(n=>n.disabled=!/^[rx]$/.test(n.className));if(S.set.hideW)st.querySelector(".inst").textContent=x[0];mark(ok,x[0]+" = "+T(x)+". "+(TWHAT[x[0]]||"")+" "+(ok?t("tph_next"):t("tph_wrong")))};return}
 if(k==="tac"){const o=shuf([c,...shuf(all.filter(i=>i.u===c.u&&i.id!==id)).slice(0,3)]);
  st.innerHTML=`<div class="row"><div class="inst" lang="en" style="flex:1">${S.set.hideW?"":esc(x[0])}</div><button type="button" class="line" id="cAgain">${t("play_again")}</button></div><p class="dir">${esc(t("tac_dir"))}</p><div class="ans tacg">${o.map(i=>`<button data-a="${i.id}" aria-label="${esc(i.x[0])}">${IMG(i.x[0])}</button>`).join("")}</div>`;
  const say=()=>{syn?.cancel();vStop();playFile(SFX_WHISTLE,.8);setTimeout(()=>speak(x[0]),550)};say();$("cAgain").onclick=say;
  st.querySelector(".ans").onclick=e=>{const b=e.target.closest("[data-a]");if(!b||pendingOk!==null)return;const ok=b.dataset.a===id;st.querySelector(`[data-a="${id}"]`).className="r";if(!ok)b.className="x";st.querySelectorAll("[data-a]").forEach(n=>n.disabled=!/^[rx]$/.test(n.className));if(S.set.hideW)st.querySelector(".inst").textContent=x[0];mark(ok,x[0]+" = "+T(x))};return}
 if(k==="gap"){const o=shuf(x[1].map((v,j)=>[v,j]));st.innerHTML=`<div class="gap" lang="en" dir="ltr">${esc(x[0]).replace("___","<u>&nbsp;?&nbsp;</u>")}</div><div class="ans" lang="en">${o.map(([v,j])=>`<button data-a="${j}">${esc(v)}</button>`).join("")}</div>`;
  st.querySelector(".ans").onclick=e=>{const b=e.target.closest("[data-a]");if(!b||pendingOk!==null)return;const ok=b.dataset.a==="0";st.querySelector('[data-a="0"]').className="r";if(!ok)b.className="x";st.querySelectorAll("[data-a]").forEach(n=>n.disabled=!/^[rx]$/.test(n.className));const full=x[0].replace("___",x[1][0]);speak(full);mark(ok,full)};return}
 const im=c.w?MEDIA(x[0]):"";if(k==="photo"&&!im)k="pick";if(isForm(c)&&(k==="pick"||k==="rev"))k="photo";if(isForm(c)&&k==="build")k="form";
 if(k==="form")return buildForm(c,st);
 if(k==="card"){st.innerHTML=`${im}<p class="s">${t(c.w?"new_word":"new_phrase")}</p><div class="phrase" lang="en">${esc(x[0])}</div><p class="tr">${tr(x)}</p>${c.w?`<p class="def" lang="en">${esc(x[6])}</p><p class="exl"><span>${esc(t("ex_l"))}</span> <span lang="en">${esc(x[1])}</span></p>`:`<p lang="en">${esc(x[1])}</p><div class="hook" lang="en">${esc(x[6])}</div>`}<div class="row">${lis(x[0])}${lis(x[1],t("hear_ex"))}</div>`;$("cont").disabled=false;speak(x[0]);$("cont").focus();return}
 if(k==="fast"){const o=shuf([c,...shuf(all.filter(i=>i.u===c.u&&i.id!==id)).slice(0,3)]),vs=voices.length?voices:[null],v=vs[Math.random()*vs.length|0];P.v=v?.name;
  const play=()=>{crowd(true);speak(x[1],{voice:v||undefined,rate:1.15})};
  st.innerHTML=`<div><button type="button" class="line" id="again2">${t("play_again")}</button></div><div class="ans" lang="en">${o.map(i=>`<button data-a="${i.id}">${esc(i.x[1])}</button>`).join("")}</div>`;play();$("again2").onclick=play;
  st.querySelector(".ans").onclick=e=>{const b=e.target.closest("[data-a]");if(!b||pendingOk!==null)return;crowd(false);const ok=b.dataset.a===id;st.querySelector(`[data-a="${id}"]`).className="r";if(!ok)b.className="x";st.querySelectorAll("[data-a]").forEach(n=>n.disabled=!/^[rx]$/.test(n.className));mark(ok,v?t("voice_was",{v:voiceName(v)}):"")};return}
 if(k==="pick"||k==="rev"||k==="hear"||k==="photo"){const o=shuf([c,...shuf(all.filter(i=>i.u===c.u&&i.id!==id)).slice(0,3)]);
  st.innerHTML=(k==="photo"?im:k==="pick"?`${im}<div class="phrase" lang="en">${esc(x[0])}</div>${P.test?"":`<div>${lis(x[0])}</div>`}`:k==="rev"?`<div class="phrase">${tr(x)}</div>`:`<div>${lis(x[0],t("play_again"))}</div>`)+`<div class="ans">${o.map(i=>`<button data-a="${i.id}">${k==="pick"?tr(i.x):`<span lang="en">${esc(i.x[0])}</span>`}</button>`).join("")}</div>`;
  if(k==="hear")speak(x[0]);
  st.querySelector(".ans").onclick=e=>{const b=e.target.closest("[data-a]");if(!b||pendingOk!==null)return;const ok=b.dataset.a===id;st.querySelector(`[data-a="${id}"]`).className="r";if(!ok)b.className="x";st.querySelectorAll("[data-a]").forEach(n=>n.disabled=!/^[rx]$/.test(n.className));if(k!=="hear")speak(x[0]);mark(ok,x[0]+" = "+T(x))}}
 if(k==="build"){const w=x[1].split(" ");let bag=shuf(w.map((v,i)=>({v,i}))),out=[];
  st.innerHTML=`<p class="s">${esc(t(c.w?"build_w":"build_p"))}</p><div class="phrase" lang="en" style="font-size:1.25em">${esc(x[0])}</div><p class="tr">${tr(x)}</p><div class="tiles slot" lang="en" dir="ltr"></div><div class="tiles" lang="en" dir="ltr"></div><div class="row"><button class="go" id="chk">${t("check")}</button>${lis(x[1])}</div>`;
  const [A,B]=st.querySelectorAll(".tiles"),dr=()=>{for(const [el,l] of [[A,out],[B,bag]])el.innerHTML=l.map(o=>`<button data-i="${o.i}">${esc(o.v)}</button>`).join("");$("chk").disabled=bag.length>0||pendingOk!==null};
  const mv=(f,to)=>e=>{const b=e.target.closest("[data-i]");if(!b||pendingOk!==null)return;const j=f().findIndex(o=>o.i==b.dataset.i);to().push(f().splice(j,1)[0]);dr()};
  A.onclick=mv(()=>out,()=>bag);B.onclick=mv(()=>bag,()=>out);dr();
  $("chk").onclick=()=>{const ok=out.map(o=>o.v).join(" ")===x[1];speak(x[1]);mark(ok,x[1]);$("chk").disabled=true}}
 if(k==="say"){if(!dict){P.i++;return show()}st.innerHTML=`<p class="s">${t("say_it")}</p><div class="phrase" lang="en">${esc(x[0])}</div><p lang="en">${esc(x[1])}</p><div class="row">${lis(x[0])}<button class="go" id="pm">${t("speak")}</button><button class="line" id="sk">${t("cant_speak")}</button></div><p id="heard" class="tr" aria-live="polite" lang="en"></p>`;
  $("pm").onclick=()=>mic($("pm"),v=>{if($("heard"))$("heard").textContent=v},v=>{if(!$("heard")||pendingOk!==null)return;if(!v){$("heard").textContent=t(webDict.err==="not-allowed"||webDict.err==="service-not-allowed"?"mic_off":"say_again");return}const h=norm(v),n=norm(x[0]),hit=n.filter(w=>h.includes(w)).length/n.length;mark(hit>=.65,hit>=.65?t("understood"):t("listen_once")+" "+x[0])});
  $("sk").onclick=()=>{if(hearing)dict.stop();P.i++;show()}}
}
function mark(ok,msg){pendingOk=ok;sfx(ok);const [id,k]=P.q[P.i];P.n++;
 if(ok){P.ok++;if(!P.miss[id])P.right[id]=1;if(!P.test)add5(5)}else{P.miss[id]=1;if(!P.test&&!/^(tacph|board|tac)$/.test(k)){let e=P.q.findIndex((q,j)=>j>P.i&&q[1]==="intro");if(e<0)e=P.q.length;P.q.splice(e,0,[id,k==="say"?"pick":k])}}
 const fb=$("fb");fb.textContent=(ok?t("correct"):t("not_quite"))+" "+msg;fb.dir="auto";fb.style.color=ok?"#8ff0b8":"#ffb3ac";$("foot").className=ok?"ok":"bad";$("cont").disabled=false;$("cont").focus();save()}
function done(){crowd(false);$("pb").style.width="100%";const st=$("stage");
 if(P.exam)return examDone();
 if(P.test){const r=Object.keys(P.right),n=r.length,d=n>=5?"2":"3",l=n<=3?"A1":n<=5?"A2":n<=8?"B1":"B2";
  if(!P.fin){P.fin=1;S.set.div=d;S.set.level=l;S.set.onb=1;save()}
  st.innerHTML=`<h2>${t("level_check")}</h2><div class="big">${n}/10</div><h3>${t("ob_res",{d:t(DIVK[d])})}</h3><p>${t("ob_res_p",{l})}</p>`;
  $("cont").textContent=t("ob_done");$("cont").disabled=false;$("cont").focus();return}
 const ids=[...new Set(P.q.map(q=>q[0]))].filter(i=>by(i));
 if(!P.fin){P.fin=1;ids.forEach(id=>{const c=S.cards[id],early=c&&c.d>day();let b=P.miss[id]?1:c?early?c.b:Math.min(5,c.b+1):1;S.cards[id]={b,d:early&&!P.miss[id]?c.d:day(GAP[b]),t:Date.now()}});
  if(P.coach){const n=Object.keys(P.right).filter(i=>i.startsWith("c:")).length;S.coachBest=Math.max(S.coachBest||0,n)}
  if(P.lu){S.luBest=Math.max(S.luBest||0,P.ok)}
  if(P.tac){const n=Object.keys(P.right).filter(i=>i.startsWith("w-")).length;S.tacBest=Math.max(S.tacBest||0,n)}
  if(P.spk){S.spkBest=Math.max(S.spkBest||0,P.ok)}
  if(P.gram){const n=Object.keys(P.right).filter(i=>i.startsWith("g:")).length;S.gram[P.gram]=Math.max(S.gram[P.gram]||0,n)}save()}
 const m=Object.keys(P.miss);
 st.innerHTML=`<h2>${t("full_time")}</h2><div class="big">${P.n?Math.round(P.ok/P.n*100):100}%</div><p>${t("n_correct",{a:P.ok,b:P.n})} ${m.length?(P.coach?"":t("come_back")):t("all_right")}</p>${m.map(i=>{const c=get(i);return c.coach?`<p lang="en"><b>${esc(c.x[0])}</b> → ${esc(c.z.n)}</p>`:c.gap?`<p lang="en"><b>${esc(c.x[0].replace("___",c.x[1][0]))}</b></p>`:P.fast?`<p lang="en"><b>${esc(c.x[1])}</b></p>`:`<p><b lang="en">${esc(c.x[0])}</b>, ${tr(c.x)}</p>`}).join("")}${P.rev||P.gram||P.fast||P.coach||P.u>=NU?"":`<div><button id="toTalk">${t("use_talk")}</button></div>`}`;
 whistle();if($("toTalk"))$("toTalk").onclick=()=>{const u=P.u;close(1);S.set.div="1";save();draw();scene(u);if(location.hash!=="#learn")location.hash="learn";else route();setTimeout(()=>$("talkB").scrollIntoView(),50)};
 $("cont").textContent=t("finish");$("cont").disabled=false;$("cont").focus()}
function close(fin){const aft=fin&&P&&P.after;setTimeout(()=>aft&&aft(),50);if(typeof mPlaying!=="undefined"&&mPlaying)mStop(false);if(P&&!fin&&P.i<P.q.length&&P.i>0)logQuit(P.q[P.i][1]);if(hearing)dict.stop();syn?.cancel();vStop();clip?.pause();crowd(false);P=null;$("play").hidden=true;document.body.style.overflow="";draw()}
$("cont").onclick=()=>{if(P.i>=P.q.length)return close(1);P.i++;show()};$("quit").onclick=()=>close();
addEventListener("keydown",e=>{if($("play").hidden)return;if(e.key==="Escape")close();const n=+e.key;if(n>0&&n<5)document.querySelectorAll("#stage .ans button")[n-1]?.click()});


// ---------- right / wrong sounds ----------
// right / wrong answer sounds (the old beeps stay as a fallback if a file can't play)
const SFXA={};function sfxBeep(ok){try{actx=actx||new AudioContext();actx.resume?.();const t0=actx.currentTime;(ok?[[660,0],[990,.11]]:[[220,0],[165,.14]]).forEach(([f,d])=>{const o=actx.createOscillator(),g=actx.createGain();o.type=ok?"triangle":"square";o.frequency.value=f;g.gain.setValueAtTime(.0001,t0+d);g.gain.exponentialRampToValueAtTime(ok?.06:.025,t0+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d+(ok?.2:.28));o.connect(g).connect(actx.destination);o.start(t0+d);o.stop(t0+d+.32)})}catch{}}
function sfx(ok){const src=ok?SFX_RIGHT:SFX_WRONG;try{let a=SFXA[src];if(!a){a=SFXA[src]=new Audio(src);a.preload="auto"}a.pause();a.currentTime=0;a.volume=ok?.14:.1;const p=a.play();p&&p.catch(()=>sfxBeep(ok))}catch{sfxBeep(ok)}}
setTimeout(()=>{[SFX_RIGHT,SFX_WRONG].forEach(s=>{if(!SFXA[s]){SFXA[s]=new Audio(s);SFXA[s].preload="auto"}})},1500);
// ---------- build the formation ----------
const LANES=[[12,34],[34,52.5],[52.5,72],[72,99]];
function buildForm(c,st){const x=c.x,cnt=[0,0,0,0];
 st.innerHTML=`<div class="row"><div class="inst" lang="en" style="flex:1">${esc(x[0])}</div>${lis(x[0])}</div><p class="dir">${esc(t("attack"))}</p>
 <svg class="cpitch" id="fp" viewBox="-5 -5 115 78" role="img" aria-label="Pitch"><rect x="-5" y="-5" width="115" height="78" fill="#14522e"/><rect x="0" y="0" width="105" height="68" fill="#1d7a43"/>${LANES.map(([a,b],i)=>`<rect class="lane" data-l="${i}" x="${a}" y="0" width="${b-a}" height="68" fill="${i%2?"#218549":"#1d7a43"}"/>`).join("")}
 <g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".45" pointer-events="none"><rect x="0" y="0" width="105" height="68"/><path d="M52.5 0V68"/><circle cx="52.5" cy="34" r="9.15"/><rect x="0" y="13.84" width="16.5" height="40.32"/><rect x="88.5" y="13.84" width="16.5" height="40.32"/></g>
 <path d="M38 -2.6H64" stroke="#ffd23f" stroke-width=".8"/><path d="M66.5 -2.6l-3 -1.8v3.6z" fill="#ffd23f"/><circle cx="6" cy="34" r="2.8" fill="#ffd23f" stroke="#000" stroke-width=".4" pointer-events="none"/><g id="fd"></g></svg>
 <div class="row"><b id="fc" style="flex:1"></b><button class="line" id="fr">${t("reset")}</button><button class="go" id="fk">${t("check")}</button></div><div id="fans"></div>`;
 speak(x[0]);
 const dr=()=>{$("fd").innerHTML=cnt.map((n,l)=>{const cx=(LANES[l][0]+LANES[l][1])/2;return Array.from({length:n},(_,j)=>`<circle data-p="${l}" cx="${cx}" cy="${68*(j+1)/(n+1)}" r="3" fill="#fff" stroke="#0b2a1a" stroke-width=".6" style="cursor:pointer"/>`).join("")}).join("");const tot=cnt.reduce((a,b)=>a+b,0);$("fc").textContent=t("players_n",{n:tot});$("fk").disabled=tot!==10||pendingOk!==null};
 $("fp").onclick=e=>{if(pendingOk!==null)return;const p=e.target.closest("[data-p]");if(p){cnt[+p.dataset.p]--;return dr()}const sv=$("fp"),pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sv.getScreenCTM().inverse()),l=LANES.findIndex(([a,b])=>q.x>=a&&q.x<b);if(l<0||q.y<0||q.y>68||cnt.reduce((a,b)=>a+b,0)>=10)return;if(cnt[l]<6)cnt[l]++;dr()};
 $("fr").onclick=()=>{if(pendingOk!==null)return;cnt.fill(0);dr()};
 $("fk").onclick=()=>{const ok=cnt.filter(n=>n>0).join("-")===x[0];$("fk").disabled=true;if(!ok)$("fans").innerHTML=`<p class="s">${t("form_correct")}</p>${IMG(x[0])}`;speak(x[0]);mark(ok,ok?t("form_right"):x[0]+" = "+T(x))};dr()}
// ---------- language bar ----------
const LB=[["en","EN","🇬🇧"],["fr","FR","🇫🇷"],["es","ES","🇪🇸"],["pt","PT","🇵🇹"],["ar","عربي",""]];
function langbar(){$("langbar").innerHTML=LB.map(([v,n,f])=>`<button data-ui="${v}" aria-pressed="${S.set.ui===v}" lang="${v}">${f?f+" ":""}${n}</button>`).join("")}
$("langbar").onclick=e=>{const b=e.target.closest("[data-ui]");if(!b)return;S.set.ui=b.dataset.ui;if(b.dataset.ui!=="en")S.set.lang=b.dataset.ui;save();draw()};


// ---------- match commentary (recorded) ----------
const MATCHES=[["3","kick-off.jpg"],["2","stadium.jpg"],["1","champions.webp"]];
let mK=S.set.match||"3",mAud=null,mIdx=-1,mPlaying=false,mRaf=0;
const mFound=()=>new Set(S.found?.[mK]||[]);
function mRender(){const c=COMM[mK],fd=mFound(),ids=new Set();
 $("mTabs").innerHTML=MATCHES.map(([k],i)=>`<button data-m="${k}" aria-pressed="${k===mK}">${esc(t("match_n",{n:i+1}))}<small>${esc(t(["starter","inter","adv"][i]))}</small></button>`).join("");
 $("mPhoto").innerHTML=`<img src="photos/${MATCHES.find(m=>m[0]===mK)[1]}" alt="">`;
 $("mTitle").innerHTML=`<span class="live">${esc(t("live_b"))}</span>${esc(c.title)}`;
 const sents=c.text.match(/[^.!?]+[.!?]+\s*/g)||[c.text];
 $("mText").innerHTML=sents.map((x,i)=>`<span class="cs" data-s="${i}">${esc(x).replace(/(\[\[|\{\{)([^\]|}]+)(?:\|([^\]}]+))?(?:\]\]|\}\})/g,(m,br,k,shown)=>{const w=by("w-"+slug(k));if(!w)return shown||k;ids.add(w.id);return `<button type="button" class="cw${br==="{{"?" vb":""}${fd.has(w.id)?" seen":""}" data-w="${w.id}" data-shown="${shown||k}">${shown||k}</button>`})}</span>`).join("");
 mIds=ids;mCount();mLabel()}
let mIds=new Set();
function mCount(){const fd=mFound(),k=[...mIds].filter(i=>fd.has(i)).length,n=mIds.size;$("mFound").textContent=k===n?t("all_found"):t("found_n",{k,n})}
function mLabel(){$("mPlay").textContent=mPlaying?t("pause_c"):mIdx>0?t("resume_c"):t("play_c")}
function mHi(i){if(i===mIdx)return;mIdx=i;document.querySelectorAll(".cs").forEach(e=>e.classList.toggle("on",+e.dataset.s===i))}
function mStop(reset){mPlaying=false;mTok++;syn?.cancel();vStop();mAud?.pause();crowd(false);if(reset)mHi(-1);mLabel()}
let mTok=0;
function mPlay(from){stopChant();crowdStop();clip?.pause();syn?.cancel();vStop();const sents=[...document.querySelectorAll("#mText .cs")].map(e=>e.textContent),raw=COMM[mK].text.match(/[^.!?]+[.!?]+\s*/g)||[],tok=++mTok;
 let i=from!=null?from:Math.max(0,mIdx);mPlaying=true;mLabel();crowd(true);
 const next=()=>{if(tok!==mTok||!mPlaying)return;if(i>=sents.length){mStop(true);whistle();return}mHi(i);const k=i++;
  if(COMM_CHEER.test(raw[k]||""))playFile("audio/goal.mp3",.55);
  const vk=`c${mK}-${k}`;if(VOICE[vk]){vPlay(vk,()=>setTimeout(next,150),()=>sayIt(sents[k]));return}
  const n=COMM_REC[mK];if(n&&k<n){mAud=new Audio(`audio/commentary/comm${mK}-${String(k+1).padStart(2,"0")}.mp3`);mAud.onended=next;mAud.onerror=()=>sayIt(sents[k]);mAud.play().catch(()=>sayIt(sents[k]));return}
  sayIt(sents[k])};
 const sayIt=txt=>{if(!syn){setTimeout(next,1200);return}const u=new SpeechSynthesisUtterance(txt.replace(/–/g," ").replace(/(\d)-(?=\d)/g,"$1 ")),v=myVoice();if(v){u.voice=v;u.lang=v.lang}else u.lang="en-GB";u.rate=1.08;u.pitch=1.05;let done=false;const fin=()=>{if(done)return;done=true;clearTimeout(g);setTimeout(next,180)};const g=setTimeout(fin,1500+txt.split(" ").length*480);u.onend=u.onerror=fin;syn.speak(u)};
 next()}
$("mPlay").onclick=()=>mPlaying?mStop(false):mPlay();
$("mRestart").onclick=()=>{mStop(true);mPlay(0)};
$("mTabs").onclick=e=>{const b=e.target.closest("[data-m]");if(!b||b.dataset.m===mK)return;mStop(true);mK=b.dataset.m;S.set.match=mK;save();mIdx=-1;mRender()};
$("mText").onclick=e=>{const b=e.target.closest("[data-w]");if(!b)return;const w=by(b.dataset.w);if(!w)return;if(mPlaying)mStop(false);
 const shown=b.dataset.shown;$("sheetBody").innerHTML=`${MEDIA(w.x[0])}<h2 lang="en">${esc(w.x[0])}</h2>${shown.toLowerCase()!==w.x[0].toLowerCase()?`<p class="s">${esc(t("in_text",{w:shown}))}</p>`:""}<p class="tr">${tr(w.x)}</p><p lang="en">${esc(w.x[6])}</p><div class="row">${lis(w.x[0])}<button class="go" id="shX">${esc(t("close"))}</button></div>`;
 $("sheet").hidden=false;speak(w.x[0]);$("shX").onclick=()=>$("sheet").hidden=true;
 const fd=mFound();if(!fd.has(w.id)){fd.add(w.id);S.found={...S.found,[mK]:[...fd]};add5(2);save();document.querySelectorAll(`.cw[data-w="${w.id}"]`).forEach(x=>x.classList.add("seen"));mCount();if([...mIds].every(i=>fd.has(i)))whistle()}};
$("sheet").onclick=e=>{if(e.target.id==="sheet")$("sheet").hidden=true};
addEventListener("keydown",e=>{if(e.key==="Escape")$("sheet").hidden=true});


// ---------- hear the crowd ----------
let cA=null,cOn=-1;
const PLAY_I='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',STOP_I='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
function crowdRender(){$("cgrid").innerHTML=CROWD.map((c,i)=>`<div class="cc${i===cOn?" on":""}"><button class="cplay" data-c="${i}" aria-label="${esc(t(i===cOn?"stop_s":"play_s"))}: ${esc(c[0])}">${i===cOn?STOP_I:PLAY_I}</button><b lang="en">${esc(c[0])}${i===cOn?'<span class="eq"><i></i><i></i><i></i></span>':""}</b><span class="tr" dir="auto">${esc(c[L[S.set.lang]])}</span><p lang="en">${esc(c[1])}</p>${lis(c[1],t("hear_ex"))}</div>`).join("")}
function crowdStop(){if(cA){cA.pause();cA=null}if(cOn>=0){cOn=-1;if($("cgrid"))crowdRender()}}
$("cgrid").onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;const i=+b.dataset.c;if(i===cOn)return crowdStop();crowdStop();stopChant();syn?.cancel();vStop();
 cOn=i;cA=new Audio(encodeURI(CROWD[i][6]));cA.loop=i<2;cA.volume=.85;cA.onended=()=>{if(cOn===i){cOn=-1;cA=null;crowdRender()}};cA.play().catch(()=>{cOn=-1;crowdRender()});crowdRender()};

// ---------- onboarding ----------
function onboard(step=0){const o=$("ob"),b=$("obBody");o.hidden=false;
 if(step===0){b.innerHTML=`<div style="width:46px">${document.querySelector(".brand .mark")?.outerHTML||""}</div><p class="obslogan" lang="en">Do You Speak Football?</p><h1>${esc(t("ob_h"))}</h1><p>${esc(t("ob_lang"))}</p><div class="ans">${[["fr","Français"],["es","Español"],["pt","Português"],["ar","العربية"],["en","English"]].map(([v,n])=>`<button data-l="${v}" dir="auto">${n}</button>`).join("")}</div>`;
  b.querySelector(".ans").onclick=e=>{const x=e.target.closest("[data-l]");if(!x)return;S.set.ui=x.dataset.l;if(x.dataset.l!=="en")S.set.lang=x.dataset.l;applyI18n();save();onboard(2)};return}
 if(step===1){b.innerHTML=`<h1>${esc(t("ob_age"))}</h1><div class="ans"><button data-a="u18">${esc(t("u18"))}</button><button data-a="adult">${esc(t("adult"))}</button></div>`;
  b.querySelector(".ans").onclick=e=>{const x=e.target.closest("[data-a]");if(!x)return;S.set.age=x.dataset.a;save();onboard(2)};return}
 b.innerHTML=`<h1>${esc(t("ob_path_h"))}</h1><p>${esc(t("ob_path_p"))}</p><div class="row"><button class="go" id="obGo">${esc(t("ob_go2"))}</button></div>`;
 $("obGo").onclick=()=>{S.set.onb=1;S.set.div="3";save();o.hidden=true;draw()}}

$("bkSave").onclick=()=>{const b=new Blob([JSON.stringify({app:"football-word-kit",v:1,at:new Date().toISOString(),S})],{type:"application/json"}),u=URL.createObjectURL(b),l=document.createElement("a");l.href=u;l.download="football-word-kit-progress-"+day()+".json";document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);$("bkMsg").textContent=t("bk_saved")};
$("bkLoad").onclick=()=>$("bkFile").click();
$("bkFile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=="football-word-kit"||!j.S?.cards)throw 0;const x=j.S;
 for(const k in x.cards)if(!S.cards[k]||(x.cards[k].t||0)>(S.cards[k].t||0))S.cards[k]=x.cards[k];for(const k in x.days||{})S.days[k]=Math.max(S.days[k]||0,x.days[k]);for(const k in x.gram||{})S.gram[k]=Math.max(S.gram[k]||0,x.gram[k]);
 ["coachBest","tacBest","spkBest","luBest"].forEach(k=>{if(x[k]!=null)S[k]=Math.max(S[k]||0,x[k])});S.set={...S.set,...x.set,onb:1};save();applyI18n();draw();$("bkMsg").textContent=t("bk_ok")}catch{$("bkMsg").textContent=t("bk_bad")}};

// ---------- talk ----------
let C={u:0,live:false,step:0,raw:[]},sample=null,ctl=null;
const minor=()=>S.set.age==="u18";
const add=(c,x)=>{const d=document.createElement("div");d.className=c;d.textContent=x;$("log").append(d);return d};
let talkMode="demo";
function scene(a,live=C.live,mode=talkMode){ctl?.abort();ctl=null;dStop();talkMode=mode;C={u:a,live:mode==="live"&&!!sample&&!minor(),step:0,raw:[]};talk()}
let talkUi="";
function talk(){talkUi=S.set.ui;const u=U[C.u];$("scenes").innerHTML=U.map((x,i)=>`<button data-u="${i}" aria-pressed="${i===C.u}" lang="en">${x.n}</button>`).join("");
 $("scT").textContent="Talk to "+u.who;$("scT").lang="en";$("scP").textContent=u.sit;$("log").textContent="";$("opts").textContent="";
 const demo=talkMode==="demo";$("mD").className=demo?"go":"line";$("mW").className=!demo&&!C.live?"go":"line";$("mL").className=C.live?"go":"line";$("mL").disabled=!sample||minor();
 $("say").hidden=!C.live;$("report").hidden=!C.live;$("mic").hidden=!dict;$("again").hidden=demo;
 $("talkNote").textContent=demo||!onCl()?"":minor()?t("minor_note"):C.live?t("ai_note"):sample||!onCl()?"":t("live_off");
 if(demo)return demoRender();
 if(C.live){add("m",u.sc[0][0]);C.raw.forEach(m=>{if(m.role==="user")add("m me",m.content);else reply(m.content,add("m",""))});$("report").disabled=C.raw.length<4}
 else{for(let i=0;i<C.step;i++){add("m",u.sc[i][0]);add("m me",u.sc[i][1][0])}ask()}}
function ask(){const u=U[C.u],e=u.sc[C.step],o=$("opts");o.textContent="";
 if(!e){add("m",t(sample&&!minor()?"good_talk_live":"good_talk")).lang=S.set.ui;return}
 add("m",e[0]);speak(e[0]);
 shuf([0,1]).forEach(i=>{const b=document.createElement("button");b.className="line";b.style.textAlign="start";b.textContent=e[1][i];b.onclick=()=>{o.textContent="";add("m me",e[1][i]);add("fix",(i?t("better")+" "+e[1][0]+"\n":t("good_choice")+" ")+e[2]);if(!i)add5(5);save();home();C.step++;setTimeout(ask,900)};o.append(b)})}
$("scenes").onclick=e=>{const b=e.target.closest("[data-u]");if(b)scene(+b.dataset.u)};
$("mD").onclick=()=>{if(talkMode==="demo"&&$("log").querySelector(".dl")){dOn?dStop():dPlay();return}scene(C.u,false,"demo");setTimeout(()=>{if(talkMode==="demo"&&DLG[U[C.u].k])dPlay()},80)};$("mW").onclick=()=>scene(C.u,false,"guided");$("mL").onclick=()=>scene(C.u,true,"live");$("again").onclick=()=>scene(C.u);
// ---------- demo dialogue: two voices, line by line ----------
let dTok=0,dIdx=-1,dOn=false;
const otherVoices=()=>{const mine=myVoice(),f=S.set.voice==="f",pool=voices.filter(v=>v!==mine),opp=pool.filter(v=>(f?MALE:FEMALE).test(v.name));return (opp.length?opp:pool.length?pool:[mine]).filter(Boolean)};
function demoRender(){const u=U[C.u],d=DLG[u.k];if(!d)return;const keys=u.it.map(x=>x[0].replace(/[.?!…]+$/,"").replace(/\.\.\.$/,"")).filter(p=>p.length>3).sort((a,b)=>b.length-a.length);
 const mark=txt=>{let h=esc(txt);keys.forEach(p=>{const e=esc(p).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");h=h.replace(new RegExp("(^|[^\\w>])("+e+")(?![\\w<])","i"),'$1<b class="hl">$2</b>')});return h};
 $("log").innerHTML=d.l.map(([w,x],i)=>`<div class="dl ${w==="You"?"me":""}" data-l="${i}"><small>${esc(w==="You"?t("you_label"):d.who[w])}</small><div class="m ${w==="You"?"me":""}">${mark(x)}</div></div>`).join("");
 $("opts").innerHTML=`<p class="s">${esc(t("demo_tip2"))}</p>`}
function dHi(i){dIdx=i;document.querySelectorAll("#log .dl").forEach(e=>e.classList.toggle("on",+e.dataset.l===i));const el=document.querySelector(`#log .dl[data-l="${i}"]`);if(el&&el.getBoundingClientRect().bottom>innerHeight-90)el.scrollIntoView({block:"center",behavior:"smooth"})}
function dStop(){dOn=false;dTok++;syn?.cancel();vStop();}
function dPlay(){stopChant();crowdStop();const u=U[C.u],d=DLG[u.k],tok=++dTok,ov=otherVoices(),spk=Object.keys(d.who);let i=Math.max(0,dIdx);dOn=true;clip?.pause();syn?.cancel();vStop();
 const next=()=>{if(tok!==dTok||!dOn)return;if(i>=d.l.length){dOn=false;dIdx=-1;dHi(-1);return}const [w,x]=d.l[i];dHi(i);i++;
  const vk=`d${u.k}-${i-1}`,say=()=>{
  if(!syn){setTimeout(next,1500);return}const v=w==="You"?myVoice():ov[spk.indexOf(w)%ov.length];const ut=new SpeechSynthesisUtterance(x.replace(/(\d)-(?=\d)/g,"$1 "));if(v){ut.voice=v;ut.lang=v.lang}else ut.lang="en-GB";ut.rate=+S.set.rate;
  let done=false;const fin=()=>{if(done)return;done=true;clearTimeout(g);setTimeout(next,350)};const g=setTimeout(fin,1500+x.split(" ").length*520);ut.onend=ut.onerror=fin;syn.speak(ut)};
  if(VOICE[vk]){vPlay(vk,()=>setTimeout(next,350),say);return}say()};
 next()}
function reply(raw,el){const [a,f]=raw.split(/\n?\s*FIX:/);el.textContent=a.trim();if(f&&!/^\s*none/i.test(f))add("fix",f.trim())}
const brief=()=>{const u=U[C.u];return `You are role-playing for an English learner, level ${S.set.level}, whose first language is ${LN[S.set.lang]}. Play ${u.who}. Situation: ${u.sit}
Stay in character. Use natural British English at the learner's level, one to three short sentences, and end with a question or something to answer. Steer towards these phrases when it is natural: ${u.it.map(x=>x[0]).join("; ")}.
After your reply, on a new line, write "FIX:" then: if the learner's last message had a real mistake or sounded unnatural, the corrected sentence in English, a line break, and one short reason in ${LN[S.set.lang]}. If it was fine, write "FIX: none". Ignore missing punctuation and capitals, because the learner may be using speech recognition. Plain text only. If the learner asks about something unsuitable, bring the talk back to the situation.`};
const err=e=>t(e?.code==="rate_limited"?"err_rate":e?.code==="not_granted"?"err_perm":"err_net");
$("say").onsubmit=async e=>{e.preventDefault();const m=$("msg").value.trim();if(!m||ctl||!sample||minor())return;if(hearing)dict.stop();$("msg").value="";const me=add("m me",m),el=add("m",t("thinking"));el.scrollIntoView({block:"nearest"});
 const my=ctl=new AbortController(),room=C;room.raw.push({role:"user",content:m});
 try{const r=await sample([{role:"user",content:brief()+"\n\nBegin the scene."},{role:"assistant",content:U[room.u].sc[0][0]+"\nFIX: none"},...room.raw],{cache:false,signal:my.signal,onText:({text})=>{el.textContent=text.split(/\n?\s*FIX:/)[0]}});
  if(C!==room)return;room.raw.push({role:"assistant",content:r.text});reply(r.text,el);speak(el.textContent);add5(5);save();home();$("report").disabled=room.raw.length<4}
 catch(x){if(C!==room)return;room.raw.pop();el.remove();me.remove();$("msg").value=m;$("talkNote").textContent=err(x)}
 finally{if(ctl===my)ctl=null}};
$("mic").onclick=()=>mic($("mic"),v=>{if(v)$("msg").value=v});
$("report").onclick=async()=>{if(ctl)return;const b=$("report"),room=C;b.disabled=true;const el=add("m",t("preparing"));const my=ctl=new AbortController();
 try{const v=await sample.json(`A learner of English (level ${S.set.level}, first language ${LN[S.set.lang]}) had this role-play with ${U[C.u].who}. Transcript:\n${C.raw.map(m=>(m.role==="user"?"LEARNER: ":"PARTNER: ")+m.content.split(/\n?\s*FIX:/)[0]).join("\n")}\n\nJudge only the learner's lines. Be honest and direct; do not flatter. Return JSON: {"well":"one specific thing done well, in ${LN[S.set.lang]}","work":"the one habit to fix first, in ${LN[S.set.lang]}","fixes":[{"said":"exact learner words","better":"natural English"}],"next":"one English sentence to practise"}. At most 3 fixes, none if there were no mistakes.`,{cache:false,signal:my.signal});
  if(C!==room)return;el.textContent=[v.well,v.work,...(Array.isArray(v.fixes)?v.fixes:[]).map(f=>`“${f.said}” → “${f.better}”`),v.next&&t("practise")+" "+v.next].filter(Boolean).join("\n\n")}
 catch(x){el.remove();$("talkNote").textContent=err(x)}finally{if(ctl===my)ctl=null;b.disabled=false}};

// ---------- learn: words, grammar ----------
function learn(){const d=S.set.div||"3",ul=unlocked();
 $("divs").innerHTML=["3","2","1"].map((v,j)=>{const gs=G.map((g,a)=>a).filter(a=>(a>=NU&&G[a].d===v)||(v==="1"&&a<NU)),k=gs.reduce((n,a)=>n+known(a),0),n=gs.reduce((n,a)=>n+size(a),0);return `<button data-d="${v}" aria-pressed="${v===d}">${t(DIVK[v])}${S.done?.[v]?" ✓":divOpen(v)?"":" 🔒"}<span>${t(["starter","inter","adv"][j])} · ${!divOpen(v)?t("ex_locked"):v==="1"&&!ul?t("premium"):t("of",{k,n})}</span><i class="mt"><b style="width:${n?k/n*100:0}%"></b></i></button>`}).join("");
 $("d3").hidden=d!=="3";$("coachBest").textContent=S.coachBest!=null?t("coach_best",{n:S.coachBest}):t("coach_new");$("coachBest").style.color="#d5eadb";$("tacBest").textContent=S.tacBest!=null?t("tac_best",{n:Math.min(6,S.tacBest)}):t("tac_new");$("tacBest").style.color="#d5eadb";$("luBest").textContent=S.luBest!=null?t("lu_best",{n:S.luBest}):t("lu_new");$("luBest").style.color="#d5eadb";$("spkC").hidden=!dict;$("spkBest").textContent=S.spkBest!=null?t("spk_best",{n:S.spkBest}):t("coach_new");$("hideW").checked=!!S.set.hideW;
 const dl=!divOpen(d),lk=dl||(d==="1"&&!ul);$("d3").hidden=d!=="3";$("lock").hidden=!lk;$("wordsB").hidden=lk;$("sitB").hidden=d!=="1"||lk;const ch=$("commB").hidden;$("commB").hidden=true;examPanel(d,lk);if(d==="2"&&(ch||talkUi!==S.set.ui))mRender();if(d!=="2"&&mPlaying)mStop(false);$("d1x").hidden=d!=="1"||lk;if(d==="1"&&!lk&&(!$("log").children.length||talkUi!==S.set.ui))talk();
 if(dl){$("lock").innerHTML=lockDiv(d)}else if(lk){const k=reqDone(),n=REQ().length;$("lock").innerHTML=`<div class="lockc"><svg viewBox="0 0 80 90" aria-hidden="true"><path d="M20 40V28a20 20 0 0 1 40 0v12" fill="none" stroke="currentColor" stroke-width="8"/><rect x="8" y="38" width="64" height="48" rx="8" fill="#ffd23f"/><circle cx="40" cy="58" r="6" fill="#221b00"/><rect x="37" y="60" width="6" height="14" rx="2" fill="#221b00"/></svg><div><span class="tag">${t("premium")}</span><h2>${t("lock_h")}</h2><p>${finished32()?t("lock_paid"):t("lock_p",{k,n})}</p><div class="meter"><i style="width:${k/n*100}%"></i></div></div></div>`}
 $("groups").innerHTML=G.map((g,a)=>[g,a]).filter(([g,a])=>a>=NU&&g.d===d).map(([g,a])=>{const k=known(a),n=size(a),cov=g.it.map(x=>IMG(x[0])).find(Boolean);return `<button class="grp" data-u="${a}">${cov||`<span class="ph0" lang="en">${g.it.slice(0,3).map(x=>esc(x[0])).join(", ")}…</span>`}<div><b lang="en">${esc(g.n)}</b><span class="s">${k===n?t("learned_again"):k?t("of",{k,n}):t("n_words",{n})}</span><span class="meter"><i style="width:${k/n*100}%"></i></span></div></button>`}).join("");
 $("gram").innerHTML=GR.map(g=>`<button data-g="${g.k}" class="${S.gram[g.k]!=null?"done":""}"><b lang="en">${esc(g.n)}</b><span lang="en">${esc(g.g)}</span><i>${S.gram[g.k]!=null?t("gram_best",{n:S.gram[g.k]}):t("gram_new")}</i></button>`).join("")}
$("divs").onclick=e=>{const b=e.target.closest("[data-d]");if(b){S.set.div=b.dataset.d;save();learn();home();const tgt=$("d3").hidden?($("lock").hidden?($("sitB").hidden?$("wordsB"):$("sitB")):$("lock")):$("d3");if(scrollY<10&&innerWidth<860)tgt.scrollIntoView({behavior:"smooth"})}};
$("groups").onclick=e=>{const b=e.target.closest("[data-u]");if(b)lesson(+b.dataset.u)};
$("gram").onclick=e=>{const b=e.target.closest("[data-g]");if(b)grammar(b.dataset.g)};

// ---------- book, review, me ----------
function bookFilter(){const v=$("fu").value;$("fu").innerHTML=`<option value="">${t("everything")}</option><optgroup label="${t("situations")}">`+U.map((u,i)=>`<option value="${i}">${u.n}</option>`).join("")+`</optgroup>`+["3","2","1"].map(d=>`<optgroup label="${t(DIVK[d])}">`+WG.map((g,j)=>g.d===d?`<option value="${NU+j}">${g.n}</option>`:"").join("")+`</optgroup>`).join("");$("fu").value=v}
let bookAll=1;function phrases(){const q=$("q").value.toLowerCase(),f=$("fu").value,r=all.filter(i=>(f===""||i.u==f)&&(i.x[0]+i.x[1]+T(i.x)).toLowerCase().includes(q));
 const lim=bookAll||q?r.length:10;$("list").innerHTML=r.slice(0,lim).map(i=>`<div class="ph"><h3 lang="en">${esc(i.x[0])}</h3><p>${tr(i.x)}</p><p class="s" lang="en">${esc(i.w?i.x[6]:i.x[1])}</p>${lis(i.x[0]+". "+i.x[1])}</div>`).join("")+(r.length>lim?`<div style="padding-top:16px"><button class="line" id="bookMore">${t("show_all",{n:r.length})}</button></div>`:"")||`<p>${t("nothing")}</p>`;$("bookMore")&&($("bookMore").onclick=()=>{bookAll=1;phrases()})}
$("q").oninput=phrases;$("fu").onchange=()=>{bookAll=1;phrases()};
addEventListener("claude:export",e=>e.detail.setRows("#list",all.map(i=>({English:i.x[0],Translation:T(i.x),Example:i.x[1],Group:G[i.u].n}))));
const SETS=[["ui","sUi"],["lang","sLang"],["level","sLevel"],["voice","sVoice"],["rate","sRate"],["goal","sGoal"]];
function draw(){applyI18n();langbar();crowdRender();window.gameLang?.();home();learn();certList();const d=due().length;$("due").textContent=d;$("startReview").disabled=!d;$("dueText").textContent=d?t("due_min",{n:Math.max(1,Math.ceil(Math.min(d,20)/4))}):metN()?t("due_none"):t("due_first");
 const ct=[0,1,2,3,4,5].map(b=>all.filter(i=>(S.cards[i.id]?.b||0)===b).length);$("boxes").innerHTML=ct.map((c,b)=>`<div><span>${t("box"+b)}</span><span><b style="width:${c/all.length*100}%"></b></span><span>${c}</span></div>`).join("");
 const w=[-6,-5,-4,-3,-2,-1,0].map(o=>[day(o),S.days[day(o)]||0]),mx=Math.max(+S.set.goal,...w.map(x=>x[1]));let wd;try{wd=new Intl.DateTimeFormat(S.set.ui,{weekday:"short"})}catch{wd=new Intl.DateTimeFormat("en",{weekday:"short"})}
 $("week").innerHTML=w.map(([k,v])=>`<div><span>${v}</span><b style="height:${v/mx*115}px"></b><span>${wd.format(new Date(k+"T12:00"))}</span></div>`).join("");
 $("sum").textContent=t("sum",{p:pts(),m:metN(),t:all.length,s:ct[4]+ct[5]});
 for(const [k,i] of SETS)$(i).value=S.set[k];$("saved").textContent=t(remote?"saved_acc":"saved_local");
 bookFilter();phrases();league()}
for(const [k,i] of SETS)$(i).onchange=e=>{S.set[k]=e.target.value;save();draw()};
const V=["learn","review","game","league","crowd","progress","phrases","sayit"];
function route(){let v=location.hash.slice(1);let jump=null;if(v==="talk"){jump="talkB";S.set.div="1";learn()}if(v==="words"||v==="pitch")v="learn";if(!V.includes(v)||(v==="league"&&!onCl()))v="learn";V.forEach(i=>$(i).hidden=i!==v);document.querySelectorAll("nav a").forEach(a=>a.hash==="#"+(v==="phrases"||v==="sayit"?"learn":v)?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));if(v==="progress")insights();if(v!=="crowd")crowdStop();if(v==="sayit")sayInit();if(v==="game")quizList();else{const qv=$("qzV");if(qv)qv.pause()}jump&&!$(jump).offsetParent?scrollTo(0,0):jump?$(jump).scrollIntoView():scrollTo(0,0)}
addEventListener("hashchange",route);

// ---------- league and squads (shared database) ----------
let db=null,uid=null,ME=null,PL=[],lgMsg="",sqMsg="",pushT,meWrite=Promise.resolve();
const myTier=()=>ME?.hist?.[monday()]?.[0]??ME?.tier??0;
function pushMe(){if(!db||!uid||!ME)return;clearTimeout(pushT);pushT=setTimeout(()=>{const w=monday();ME={...ME,uid,wk:w,hist:{...ME.hist,[w]:[myTier(),weekPts()]},met:metN(),strong:strongN(),last:day(),minor:minor()};writeMe()},2500)}
function writeMe(){const doc={...ME};meWrite=meWrite.then(()=>db.doc("players/"+uid).set(doc)).catch(()=>{lgMsg=t("lg_fail");league()});return meWrite}
function rollWeek(){const w=monday();if(!ME||ME.wk===w)return;const pw=ME.wk,mine=ME.hist?.[pw];let tier=mine?.[0]??ME.tier??0;
 if(mine&&mine[1]>0){const rows=PL.filter(p=>p.hist?.[pw]?.[0]===tier&&p.hist[pw][1]>0).sort((a,b)=>b.hist[pw][1]-a.hist[pw][1]),r=rows.findIndex(p=>p.uid===uid);
  if(r>=0&&rows.length>=4&&r<3&&tier<2){tier++;lgMsg=t("lg_promoted",{t:TIERS[tier]})}else if(r>=0&&rows.length>=6&&r>=rows.length-3&&tier>0){tier--;lgMsg=t("lg_relegated",{t:TIERS[tier]})}}
 ME={...ME,tier,wk:w,hist:{...ME.hist,[w]:[tier,weekPts()]}};writeMe()}
function league(){const lb=$("lgBody"),sb=$("sqBody");if(!lb)return;
 if(!db||!uid){lb.innerHTML=`<p class="note">${t("lg_off")}</p>`;sb.innerHTML="";return}
 if(!ME?.nick){lb.innerHTML=`<div class="form"><input id="nick" maxlength="20" aria-label="${t("nick")}" placeholder="${t("nick")}"><button class="go" id="join">${t("lg_join")}</button></div>${minor()?`<p class="s" style="margin-top:8px">${t("nick_minor")}</p>`:""}<p class="s" id="lgMsg">${esc(lgMsg)}</p>`;
  $("join").onclick=()=>{const n=$("nick").value.trim();if(n.length<2)return $("nick").focus();ME={uid,nick:n.slice(0,20),tier:0,wk:monday(),hist:{[monday()]:[0,weekPts()]},met:metN(),strong:strongN(),last:day(),squad:"",coachOf:"",squadName:"",minor:minor()};writeMe().then(league);league()};
  sb.innerHTML=`<p class="note">${t("sq_need_nick")}</p>`;return}
 const w=monday(),tier=myTier(),rows=PL.filter(p=>p.hist?.[w]?.[0]===tier).map(p=>p.uid===uid?{...p,hist:{...p.hist,[w]:[tier,weekPts()]}}:p);if(!rows.some(p=>p.uid===uid))rows.push({...ME,hist:{[w]:[tier,weekPts()]}});
 rows.sort((a,b)=>b.hist[w][1]-a.hist[w][1]);const n=rows.length;let fd;try{fd=new Intl.DateTimeFormat(S.set.ui,{day:"numeric",month:"long"}).format(new Date(w+"T12:00"))}catch{fd=w}
 lb.innerHTML=`<div class="tiers">${TIERS.map((x,i)=>`<span class="${i===tier?"on":""}" lang="en">${x}</span>`).join("")}</div><p class="s">${t("lg_week",{d:fd})}</p>${lgMsg?`<p class="note">${esc(lgMsg)}</p>`:""}
 <div class="table">${rows.map((p,i)=>`<div class="${p.uid===uid?"me ":""}${n>=4&&i<3&&tier<2?"up":n>=6&&i>=n-3&&tier>0?"dn":""}"><b>${i+1}</b><span dir="auto">${esc(p.nick)}${p.uid===uid?` (${t("lg_you")})`:""}</span><span>${p.hist[w][1]} ${t("pts")}</span></div>`).join("")}</div>
 ${n<2?`<p class="s" style="margin-top:10px">${t("lg_empty")}</p>`:`<div class="key s"><span>${t("lg_up")}</span><span>${t("lg_down")}</span></div>`}`;
 squad()}
function squad(){const sb=$("sqBody");
 if(ME.coachOf){const mem=PL.filter(p=>p.squad===ME.coachOf&&p.uid!==uid),w=monday();
  sb.innerHTML=`<p style="margin-top:14px">${t("sq_share")}</p><div class="code">${esc(ME.coachOf)}</div><p class="s" dir="auto">${esc(ME.squadName)}</p><div class="row" style="margin-top:10px"><button class="line" id="sqClose">${t("sq_leave")}</button></div>${mem.length?`<table class="stack"><thead><tr><th>${t("c_name")}</th><th>${t("c_week")}</th><th>${t("c_met")}</th><th>${t("c_strong")}</th><th>${t("c_last")}</th></tr></thead><tbody>${mem.sort((a,b)=>(b.hist?.[w]?.[1]||0)-(a.hist?.[w]?.[1]||0)).map(p=>`<tr><td dir="auto">${esc(p.nick)}</td><td>${esc(p.hist?.[w]?.[1]||0)}</td><td>${esc(p.met||0)}</td><td>${esc(p.strong||0)}</td><td>${esc(p.last||"")}</td></tr>`).join("")}</tbody></table>`:`<p class="note">${t("sq_none")}</p>`}`;$("sqClose").onclick=()=>{ME={...ME,coachOf:"",squadName:""};writeMe();squad()};return}
 if(ME.squad){const c=PL.find(p=>p.coachOf===ME.squad);sb.innerHTML=`<p class="note" dir="auto">${esc(t("sq_joined",{n:c?.squadName||ME.squad}))}</p><p class="s" style="margin-top:8px">${t("sq_notice")}</p><div class="row" style="margin-top:12px"><button class="line" id="sqLeave">${t("sq_leave")}</button></div>`;
  $("sqLeave").onclick=()=>{ME={...ME,squad:""};writeMe();squad()};return}
 sb.innerHTML=`<h3 style="margin-top:18px">${t("sq_join")}</h3><div class="form"><input id="sqCode" maxlength="6" placeholder="${t("sq_code")}" aria-label="${t("sq_code")}" style="text-transform:uppercase"><button class="go" id="sqJoin">${t("sq_join")}</button></div><p class="s" style="margin-top:6px">${t("sq_notice")}</p>
 <h3 style="margin-top:22px">${t("sq_create")}</h3><div class="form"><input id="sqName" maxlength="30" placeholder="${t("sq_name")}" aria-label="${t("sq_name")}"><button id="sqMake">${t("sq_create")}</button></div><p class="s" id="sqMsg">${esc(sqMsg)}</p>`;
 $("sqJoin").onclick=()=>{const c=$("sqCode").value.trim().toUpperCase();if(!PL.some(p=>p.coachOf===c)){sqMsg=t("sq_bad");return squad()}sqMsg="";ME={...ME,squad:c};writeMe();squad()};
 $("sqMake").onclick=()=>{const n=$("sqName").value.trim();if(n.length<2)return $("sqName").focus();let c;do{c=Array.from({length:6},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join("")}while(PL.some(p=>p.coachOf===c));ME={...ME,coachOf:c,squadName:n.slice(0,30)};writeMe();squad()}}

// ---------- usage for the owner's insights ----------
let usage=null,usageW=Promise.resolve();
function writeUsage(){if(!usage)return;const d={...usage};usageW=usageW.then(()=>db.doc("usage/"+uid).set(d)).catch(()=>{})}
function logQuit(k){if(!usage)return;usage={...usage,quit:{...usage.quit,[k]:(usage.quit?.[k]||0)+1}};writeUsage()}
async function insights(){if(!db||!uid)return;try{const s=await db.collection("usage").get(),rows=s.docs.map(d=>d.data());if(!rows.length)return;
 const today=day(),c1=rows.filter(r=>dayDiff(r.first,today)>=1),c7=rows.filter(r=>dayDiff(r.first,today)>=7);
 const d1=c1.filter(r=>r.days?.some(x=>dayDiff(r.first,x)===1)).length,d7=c7.filter(r=>r.days?.some(x=>dayDiff(r.first,x)>=7)).length;
 const q={};rows.forEach(r=>{for(const k in r.quit||{})q[k]=(q[k]||0)+r.quit[k]});const top=Object.entries(q).sort((a,b)=>b[1]-a[1]).slice(0,3),mx=top[0]?.[1]||1;
 const pc=(a,b)=>b?Math.round(a/b*100)+"%":"–";
 $("insBody").innerHTML=`<div class="bars"><div><span>${t("in_players")}</span><span></span><span>${rows.length}</span></div><div><span>${t("in_d1")}</span><span><b style="width:${c1.length?d1/c1.length*100:0}%"></b></span><span>${pc(d1,c1.length)}</span></div><div><span>${t("in_d7")}</span><span><b style="width:${c7.length?d7/c7.length*100:0}%"></b></span><span>${pc(d7,c7.length)}</span></div></div>
 <h3 style="margin-top:18px">${t("in_quit")}</h3>${top.length?`<div class="bars">${top.map(([k,n])=>`<div><span>${t("k_"+k)}</span><span><b style="width:${n/mx*100}%;background:var(--red)"></b></span><span>${n}</span></div>`).join("")}</div>`:`<p class="s">${t("in_none")}</p>`}`;$("ins").hidden=false}catch{$("ins").hidden=true}}

// ---------- chant when the app opens (browsers wait for the first tap) ----------
let chantA=null,chantDone=false;
function stopChant(){if(!chantA)return;const a=chantA;chantA=null;chantDone=true;const f=setInterval(()=>{a.volume=Math.max(0,a.volume-.07);if(a.volume<=0){clearInterval(f);a.pause()}},60)}
if(OPEN_SOUND){const go=()=>{if(chantDone||chantA)return;try{if(sessionStorage.getItem("fwk-chant"))return;sessionStorage.setItem("fwk-chant","1")}catch{}
  const crowd=()=>{if(chantDone)return;chantA=new Audio(encodeURI(OPEN_SOUND));chantA.loop=true;chantA.volume=.4;chantA.play().catch(()=>{chantA=null})};
  if(typeof INTRO_SOUND==="string"&&INTRO_SOUND){chantA=new Audio(INTRO_SOUND);chantA.volume=.45;chantA.onended=()=>{chantA=null;crowd()};chantA.play().catch(()=>{chantA=null;crowd()})}else crowd()};
 addEventListener("pointerdown",go,{once:true,capture:true});
 addEventListener("hashchange",stopChant);addEventListener("scroll",()=>{if(chantA&&scrollY>420)stopChant()},{passive:true})}
// ---------- bridge for the game ----------
window.FWK={pool:()=>{const met=all.filter(i=>i.w&&S.cards[i.id]);return met.length>=12?met:all.filter(i=>i.w&&G[i.u].d!=="1")},img:t0=>IMG(t0),T:x=>T(x),t:(k,v)=>t(k,v),add:n=>{add5(n);save();home()},speak:x=>speak(x),stop:()=>{stopChant();crowdStop()},sfx:ok=>sfx(ok)};
// ---------- boot ----------
const hot=window.claude?.hot;hot?.snapshot?.(()=>({P,C:{u:C.u,live:C.live,step:C.step,raw:C.raw},msg:$("msg").value}));
const start=d=>{draw();if(d?.C)C={...C,...d.C};if(d?.msg)$("msg").value=d.msg;route();if(d?.P){P=d.P;show()}else if(!S.set.onb)onboard(0)};
hot?.ready?hot.ready(start):start(hot?.data??{});
try{if("serviceWorker" in navigator&&location.protocol==="https:"&&!/claude/i.test(location.hostname))navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}
const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
use("sample").then(s=>{if(!s)return;sample=s;if(!$("d1x").hidden)talk()});
use("dictation").then(d=>{if(!d&&SRC)d=webDict();if(!d)return;dict=d;draw();$("mic").hidden=false;d.onPartial(({text})=>hearing?.part(text));d.onFinal(({text})=>hearing?.fin(text));d.onState(({state})=>{if(state==="idle")hearing?.end()})});
Promise.all([use("db"),use("user")]).then(async([d,user])=>{if(!d||!user)return;try{const id=await user.id();if(!id)return;
 const ref=d.doc("data/users/"+id+"/progress"),s=await ref.get();if(s.metadata?.fromCache)return;
 if(s.exists){const r=s.data();if((r.t||0)>S.t)S.set={...S.set,...r.set};for(const k in r.cards||{})if(!S.cards[k]||r.cards[k].t>S.cards[k].t)S.cards[k]={...r.cards[k]};for(const k in r.days||{})S.days[k]=Math.max(S.days[k]||0,r.days[k]);for(const k in r.gram||{})S.gram[k]=Math.max(S.gram[k]||0,r.gram[k])}
 remote=ref;db=d;uid=id;$("priv").hidden=false;
 const me=await d.doc("players/"+id).get();if(!me.metadata?.fromCache&&me.exists)ME={...me.data()};
 const u=await d.doc("usage/"+id).get();if(!u.metadata?.fromCache){const today=day();usage=u.exists?{...u.data()}:{first:today,days:[],quit:{}};if(!usage.days.includes(today)){usage={...usage,days:[...usage.days,today].slice(-120)};writeUsage()}}
 d.collection("players").onSnapshot(sn=>{PL=sn.docs.map(x=>({uid:x.id,...x.data()}));rollWeek();league()},()=>{});
 if(!P)draw();pushMe()}catch{}});
function quizList(){const L=$("qzList");$("qzPlay").hidden=true;$("qzV").pause();L.hidden=false;
 L.innerHTML=QUIZV.map(([f,n,s],i)=>{const dv=QZD[i]||"3",op=divOpen(dv);return `<button type="button" class="qzc${op?"":" qlock"}" data-q="${i}"${op?"":` aria-disabled="true"`}><img src="quiz/${f}.jpg" alt="" loading="lazy"><div><b>${esc(n)}</b><span ${op?'lang="en" dir="ltr"':""}>${op?esc(s):"🔒 "+esc(t("qz_lock",{d:t(DIVK[dv])}))}</span><small class="qzd">${esc(t(DIVK[dv]))}</small></div></button>`}).join("");
 L.onclick=e=>{const b=e.target.closest("[data-q]");if(!b)return;if(!divOpen(QZD[+b.dataset.q]||"3")){S.set.div=QZD[+b.dataset.q];save();location.hash="learn";return}const [f,n]=QUIZV[+b.dataset.q];L.hidden=true;$("qzPlay").hidden=false;$("qzT").textContent=n;const v=$("qzV");v.src="quiz/"+f+".mp4";crowdStop?.();v.play().catch(()=>{});scrollTo(0,0)};
 $("qzBack").onclick=quizList}

/* ---------- Say it in English (learner speaks or types in own language) ---------- */
var sayReady=false,sayRec=null,sayBusy=false;
var SAY_SR={fr:"fr-FR",es:"es-ES",pt:"pt-PT",ar:"ar-MA"};
var sayNorm=s=>(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f]/g,"").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
function sayBank(){const out=[];[...WG.flatMap(g=>g.it),...U.flatMap(u=>u.it)].forEach(x=>{if(x&&x[0])out.push(x)});return out}
function sayMatch(txt,lg){const q=new Set(sayNorm(txt).split(" ").filter(w=>w.length>2));if(!q.size)return[];const i=L[lg];
 return sayBank().map(x=>{const w=sayNorm(x[i]).split(" ").filter(z=>z.length>2);if(!w.length)return null;let hit=0;w.forEach(z=>{if(q.has(z))hit++});return{x,s:hit/Math.max(w.length,Math.min(q.size,w.length+2))}}).filter(r=>r&&r.s>=.34).sort((a,b)=>b.s-a.s).slice(0,4)}
function sayInit(){if(sayReady)return;sayReady=true;$("sayLang").value=L[S.set.lang]?S.set.lang:"fr";
 const msg=m=>$("sayMsg").textContent=m||"";
 $("sayLang").onchange=()=>{S.sayLang=$("sayLang").value;save()};if(S.sayLang&&L[S.sayLang])$("sayLang").value=S.sayLang;
 $("sayF").onsubmit=e=>{e.preventDefault();const v=$("sayIn").value.trim();if(v)sayGo(v)};
 const btn=$("sayMic");
 btn.onclick=()=>{if(sayRec){try{sayRec.stop()}catch{}return}
  const lg=$("sayLang").value;
  if(SRC){let fin="";const r=new SRC();sayRec=r;r.lang=SAY_SR[lg];r.interimResults=true;r.continuous=false;
   r.onresult=e=>{let part="";for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];x.isFinal?fin+=x[0].transcript:part+=x[0].transcript}$("sayIn").value=(fin+" "+part).trim()};
   r.onerror=e=>{msg(e.error==="not-allowed"?t("say_nomic"):t("say_again"))};
   r.onend=()=>{sayRec=null;btn.classList.remove("on");$("sayMicT").textContent=t("say_tap");const v=$("sayIn").value.trim();if(v&&fin)sayGo(v)};
   try{r.start();btn.classList.add("on");$("sayMicT").textContent=t("say_listening");msg("");$("sayIn").value=""}catch{sayRec=null;msg(t("say_nomic"))}
  }else if(dict&&dict!==null&&!(dict.start+"").includes("en-GB")){let fin="";sayRec={stop:()=>dict.stop()};
   hearing={part:x=>$("sayIn").value=(fin+" "+x).trim(),fin:x=>{fin=(fin+" "+x).trim();$("sayIn").value=fin},end:()=>{hearing=null;sayRec=null;btn.classList.remove("on");$("sayMicT").textContent=t("say_tap");if(fin)sayGo(fin)}};
   dict.start().then(()=>{btn.classList.add("on");$("sayMicT").textContent=t("say_listening")}).catch(()=>{hearing=null;sayRec=null;msg(t("say_nomic"))})
  }else msg(t("say_nomic"))};
 if(!SRC&&!dict)btn.hidden=true;
 sayHist()}
function sayHist(){const h=S.sayH||[];$("sayHist").innerHTML=h.length?`<h3 data-i="say_hist">${esc(t("say_hist"))}</h3>`+h.map((r,i)=>`<button type="button" data-h="${i}"><b lang="en">${esc(r.en)}</b><span dir="auto">${esc(r.src)}</span></button>`).join(""):"";
 $("sayHist").onclick=e=>{const b=e.target.closest("[data-h]");if(b)sayShow(S.sayH[+b.dataset.h])}}
function sayShow(r){const o=$("sayOut");o.hidden=false;
 const words=(r.words||[]).map(w=>`<span><b lang="en">${esc(w.en)}</b>${w.note?" · "+esc(w.note):""}</span>`).join("");
 o.innerHTML=`<p class="k">${esc(t("say_you"))}</p><p class="src" dir="auto">${esc(r.src)}</p><p class="k">${esc(t(r.near?"say_near_h":"say_en"))}</p><p class="en" lang="en">${esc(r.en)}</p>${r.via?`<p class="s">${esc(t(r.via==="chrome"?"say_via_c":"say_via_m"))}</p>`:""}
 <div class="row"><button type="button" class="go" id="sayPlay">${esc(t("say_play"))}</button><button type="button" class="line" id="sayTry">${esc(t("say_try"))}</button></div>
 ${r.simple?`<p class="alt">${esc(t("say_simple"))} <b lang="en">${esc(r.simple)}</b></p>`:""}${words?(r.near?`<p class="k" style="margin-top:12px">${esc(t("say_also"))}</p>`:"")+`<div class="sayw">${words}</div>`:""}${r.tip?`<p class="saytip" dir="auto">💡 ${esc(r.tip)}</p>`:""}
 ${r.near?`<p class="s" style="margin-top:12px">${esc(t("say_near_note"))}</p>`:""}<p id="sayScore" class="sayok" role="status"></p>`;
 $("sayPlay").onclick=()=>speak(r.en);
 const tb=$("sayTry");if(!dict){tb.hidden=true}else tb.onclick=()=>mic(tb,x=>$("sayScore").textContent="“"+x+"”",fin=>{if(!fin)return;const a=new Set(sayNorm(r.en).split(" ")),b=sayNorm(fin).split(" ");const n=b.filter(w=>a.has(w)).length,p=Math.round(100*n/Math.max(a.size,1));$("sayScore").textContent=(p>=80?t("say_great"):p>=50?t("say_close"):t("say_retry"))+` (${Math.min(100,p)}%)`;sfx(p>=80)});
 o.scrollIntoView({behavior:"smooth",block:"start"})}
var sayTr={};
// free translators: Chrome's built-in on-device model first, then MyMemory (free, no key, about 5,000 characters a day per visitor)
async function sayFree(src,lg){const q=src.trim().slice(0,450);if(!q)return null;
 const lim=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
 try{if("Translator" in self){const o={sourceLanguage:lg,targetLanguage:"en"};const av=await lim(Translator.availability(o),2500);if(av&&av!=="unavailable"){if(!sayTr[lg])sayTr[lg]=Translator.create(o).catch(()=>null);const tr=await lim(sayTr[lg],av==="available"?3000:1500);if(tr){const x=((await lim(tr.translate(q),5000))||"").trim();if(x)return{text:x,via:"chrome"}}else if(av==="available")delete sayTr[lg]}}}catch(e){delete sayTr[lg]}
 try{const c=new AbortController(),tm=setTimeout(()=>c.abort(),7000);const res=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(q)+"&langpair="+lg+"|en",{signal:c.signal});clearTimeout(tm);if(res.ok){const j=await res.json();const x=(j&&j.responseData&&j.responseData.translatedText||"").trim();if(j.responseStatus==200&&x&&!/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID/i.test(x))return{text:x.replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,"&"),via:"mymemory"}}}catch(e){}
 return null}
async function sayGo(src){if(sayBusy)return;sayBusy=true;const lg=$("sayLang").value,msg=m=>$("sayMsg").textContent=m||"";msg(t("say_working"));$("sayOut").hidden=true;
 let r=null;
 try{const sample=await Promise.race([use("sample"),new Promise(res=>setTimeout(()=>res(null),4000))]);
  if(sample){const v=await sample.json(`You help a ${LN[lg]}-speaking learner of football English. Translate the learner's sentence below into short, natural English as a footballer, coach or fan would really say it (on the pitch, in the dressing room, at training or in a press conference). Keep the meaning; use the right football words. If the sentence is already English, correct and improve it.
Reply with JSON only: {"en":"the English sentence","simple":"a shorter, easier version, or empty string","words":[{"en":"a football word or phrase used","note":"its meaning in ${LN[lg]}, max 6 words"}],"tip":"one short tip in ${LN[lg]} on how or when to say it, max 20 words"}. At most 3 words.
Learner's sentence (${LN[lg]}): """${src.slice(0,400)}"""`,{modelTier:"default"});
   if(v&&typeof v.en==="string"&&v.en.trim())r={src,en:v.en.trim(),simple:(v.simple||"").trim(),words:Array.isArray(v.words)?v.words.slice(0,3).filter(w=>w&&w.en):[],tip:(v.tip||"").trim()}}}
 catch(e){if(e&&e.code==="rate_limited")msg(t("say_busy"))}
 if(!r){const en=await sayFree(src,lg);if(en){const m=sayMatch(src,lg);r={src,en:en.text,simple:"",words:m.slice(0,3).map(z=>({en:z.x[0],note:z.x[L[lg]]})),tip:"",via:en.via}}}
 if(!r){const m=sayMatch(src,lg);if(m.length){const x=m[0].x;r={src,en:x[0],simple:"",words:m.slice(1,4).map(z=>({en:z.x[0],note:z.x[L[lg]]})),tip:"",near:true}}}
 sayBusy=false;
 if(!r){msg(t("say_none"));return}
 msg("");S.sayH=[{src:r.src,en:r.en,simple:r.simple,words:r.words,tip:r.tip,near:r.near},...(S.sayH||[]).filter(h=>h.src!==r.src)].slice(0,8);save();sayShow(r);sayHist();speak(r.en)}


/* ---------- division path: final tests, challenge tests, certificates ---------- */
function divOpen(v){const dn=S.done||{},sk=S.skip||{};return v==="3"||(v==="2"&&!!(dn["3"]||sk["2"]||sk["1"]))||(v==="1"&&!!(dn["2"]||sk["1"]))}
function divGs(v){return G.map((g,a)=>a).filter(a=>(a>=NU&&G[a].d===v)||(v==="1"&&a<NU))}
function divKN(v){const gs=divGs(v);return [gs.reduce((n,a)=>n+known(a),0),gs.reduce((n,a)=>n+size(a),0)]}
function divWordsDone(v){const [k,n]=divKN(v);return n>0&&k>=n}
function examDue(){return ["3","2","1"].find(v=>divOpen(v)&&!(S.done||{})[v]&&divWordsDone(v)&&(v!=="1"||unlocked()))||null}
function exPool(ds){return all.filter(i=>ds.includes(i.u<NU?"1":G[i.u].d)&&!/^\d/.test(i.x[0])&&T(i.x))}
function examStart(d,kind){const ds=kind==="final"?[d]:d==="2"?["3"]:["3","2"],pool=shuf(exPool(ds)).slice(0,EX_N),hk=canSpeak()?"hear":"pick";
 const q=pool.map((x,i)=>[x.id,i%4===3?hk:"pick"]);begin([["intro:"+(kind==="final"?"final":"chal"),"intro"],...q],{test:1,exam:{d,kind,n:q.length}})}
function examDone(){const st=$("stage"),e=P.exam,n=Object.keys(P.right).length,ok=n>=Math.min(EX_PASS,e.n);
 if(!P.fin){P.fin=1;if(ok){if(e.kind==="final"){S.done={...(S.done||{}),[e.d]:day()};const nx={"3":"2","2":"1"}[e.d];if(nx)S.set.div=nx}else{S.skip={...(S.skip||{}),[e.d]:1};S.set.div=e.d}}save()}
 const nm=t(DIVK[e.d]),nxt={"3":"2","2":"1"}[e.d];
 st.innerHTML=`<h2>${esc(t(e.kind==="final"?"ex_final_h":"ex_chal_h",{d:nm}))}</h2><div class="big">${n}/${e.n}</div><h3>${esc(ok?(e.kind==="final"?t("ex_pass_f",{d:nm}):t("ex_pass_c",{d:nm})):t("ex_fail",{k:EX_PASS,n:e.n}))}</h3>${ok&&e.kind==="final"&&nxt?`<p>${esc(t("ex_unlock",{d:t(DIVK[nxt])}))}</p>`:""}`;
 if(ok){playFile(SFX_START,.9);if(e.kind==="final")P.after=()=>certOpen(e.d)}
 $("cont").textContent=ok&&e.kind==="final"?t("ex_cert"):t("ob_done");$("cont").disabled=false;$("cont").focus()}
function lockDiv(d){const p=DPREV[d],[k,n]=divKN(p),pd=divWordsDone(p);
 return `<div class="lockc"><svg viewBox="0 0 80 90" aria-hidden="true"><path d="M20 40V28a20 20 0 0 1 40 0v12" fill="none" stroke="currentColor" stroke-width="8"/><rect x="8" y="38" width="64" height="48" rx="8" fill="#ffd23f"/><circle cx="40" cy="58" r="6" fill="#221b00"/><rect x="37" y="60" width="6" height="14" rx="2" fill="#221b00"/></svg><div><h2>${esc(t("ex_lock_h",{d:t(DIVK[d])}))}</h2><p>${esc(t(pd?"ex_lock_test":"ex_lock_p",{p:t(DIVK[p]),k,n}))}</p><div class="meter"><i style="width:${n?k/n*100:0}%"></i></div>
 <div class="row" style="margin-top:14px">${divOpen(p)?`<button class="go" data-ex="${p}" data-k="final"${pd?"":" disabled"}>${esc(t("ex_take_f",{d:t(DIVK[p])}))}</button>`:""}<button class="line" data-ex="${d}" data-k="chal">${esc(t("ex_take_c"))}</button></div><p class="s" style="margin-top:8px">${esc(t("ex_chal_p",{k:EX_PASS,n:EX_N}))}</p></div></div>`}
function examPanel(d,lk){let el=$("exam");if(!el){el=document.createElement("div");el.id="exam";$("lock").before(el)}
 if(lk||!divOpen(d)){el.hidden=true;return}const [k,n]=divKN(d),dn=(S.done||{})[d],wd=k>=n;el.hidden=false;
 el.innerHTML=`<div class="block"><div class="exc${dn?" won":""}"><div class="exi" aria-hidden="true">${dn?"🏆":wd?"📝":"⚽"}</div><div><h2>${esc(dn?t("ex_done_h",{d:t(DIVK[d])}):t("ex_goal_h",{d:t(DIVK[d])}))}</h2><p>${esc(dn?t("ex_done_p",{date:dn}):wd?t("ex_ready_p",{k:EX_PASS,n:EX_N}):t("ex_goal_p",{k,n}))}</p><div class="meter"><i style="width:${n?k/n*100:0}%"></i></div></div><div class="row">${dn?`<button class="go" data-cert="${d}">${esc(t("ex_cert"))}</button>`:`<button class="go" data-ex="${d}" data-k="final"${wd?"":" disabled"}>${esc(t("ex_take_f",{d:t(DIVK[d])}))}</button>`}</div></div></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-ex],[data-cert]");if(!b||b.disabled)return;if(b.dataset.cert)return certOpen(b.dataset.cert);examStart(b.dataset.ex,b.dataset.k)});
function certDraw(d,name){const W=1600,H=1130,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),gold="#ffd23f";
 x.fillStyle="#0b2418";x.fillRect(0,0,W,H);x.fillStyle="#123a26";for(let i=0;i<10;i++){if(i%2)x.fillRect(0,i*H/10,W,H/10)}
 x.strokeStyle=gold;x.lineWidth=14;x.strokeRect(40,40,W-80,H-80);x.lineWidth=3;x.strokeRect(70,70,W-140,H-140);
 x.strokeStyle="rgba(255,255,255,.12)";x.lineWidth=4;x.beginPath();x.arc(W/2,H/2,190,0,7);x.stroke();x.beginPath();x.moveTo(W/2,70);x.lineTo(W/2,H-70);x.stroke();
 x.textAlign="center";x.fillStyle=gold;x.font='700 40px "Barlow Condensed",sans-serif';x.fillText("FOOTBALL WORD KIT · DO YOU SPEAK FOOTBALL?",W/2,170);
 x.fillStyle="#fff";x.font='700 104px "Barlow Condensed",sans-serif';x.fillText("CERTIFICATE",W/2,300);
 x.font='500 38px Inter,sans-serif';x.fillStyle="#d5eadb";x.fillText("This certifies that",W/2,400);
 let fs=120;x.font=`700 ${fs}px "Barlow Condensed",sans-serif`;while(x.measureText(name).width>W-300&&fs>50){fs-=6;x.font=`700 ${fs}px "Barlow Condensed",sans-serif`}x.fillStyle=gold;x.fillText(name,W/2,540);
 x.fillStyle="#d5eadb";x.font='500 38px Inter,sans-serif';x.fillText("has completed the",W/2,630);
 x.fillStyle="#fff";x.font='700 92px "Barlow Condensed",sans-serif';x.fillText(STR.en[DIVK[d]].toUpperCase(),W/2,740);
 const [,n]=divKN(d);x.font='500 34px Inter,sans-serif';x.fillStyle="#d5eadb";x.fillText(`${n} football words and phrases learned · final test passed`,W/2,815);
 x.font='600 32px Inter,sans-serif';x.fillStyle="#fff";x.fillText("Date: "+((S.done||{})[d]||day()),W/2-330,960);x.fillText("Level: "+["Starter","Intermediate","Advanced"][["3","2","1"].indexOf(d)],W/2+330,960);
 x.fillStyle=gold;x.beginPath();x.arc(W/2,950,62,0,7);x.fill();x.fillStyle="#0b2418";x.font='700 60px "Barlow Condensed",sans-serif';x.fillText({"3":"3","2":"2","1":"1"}[d],W/2,972);
 return c}
function certOpen(d){if(!(S.done||{})[d])return;const sh=$("sheet"),b=$("sheetBody");const nm=S.certName||"";
 const paint=()=>{const v=($("cName")?.value||"").trim().slice(0,40)||t("cert_noname");const c=certDraw(d,v);const u=c.toDataURL("image/png");$("cImg").src=u;$("cDl").href=u;$("cDl").download="certificate-"+STR.en[DIVK[d]].toLowerCase().replace(/ /g,"-")+".png"};
 b.innerHTML=`<div class="certw"><h2>${esc(t("cert_h",{d:t(DIVK[d])}))}</h2><label class="s">${esc(t("cert_name"))}<input id="cName" maxlength="40" value="${esc(nm)}" autocomplete="nickname"></label><img id="cImg" class="certimg" alt="${esc(t("cert_h",{d:t(DIVK[d])}))}"><p class="s">${esc(t("cert_save"))}</p><div class="row"><a class="go btn" id="cDl" role="button">${esc(t("cert_dl"))}</a><button class="line" id="cClose">${esc(t("close"))}</button></div></div>`;
 sh.hidden=false;(document.fonts?.ready||Promise.resolve()).then(paint);$("cName").oninput=()=>{S.certName=$("cName").value.trim().slice(0,40);save();paint()};$("cClose").onclick=()=>{sh.hidden=true}}
function certList(){const el=$("certs");if(!el)return;const dn=S.done||{};const got=["3","2","1"].filter(v=>dn[v]);
 el.innerHTML=`<h2>${esc(t("cert_my"))}</h2>${got.length?`<div class="row">${got.map(v=>`<button class="line" data-cert="${v}">🏆 ${esc(t(DIVK[v]))}</button>`).join("")}</div>`:`<p class="s">${esc(t("cert_none"))}</p>`}`}
}
