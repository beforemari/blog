// sudoku phone. the settings are in the blogger gadget
(function(){
 const me=document.currentScript,DIR=me.src.replace(/[^\/]*([?#].*)?$/,''),host=document.querySelector('.sudoku-gadget:not([data-ready])'),C=window.sudokuSettings
 if(!host)return
 host.dataset.ready=1
 if(!C){host.textContent="the sudoku settings have a typo. look for a missing backtick or comma.";return}
 const font=document.createElement('style')
 font.textContent='@font-face{font-family:BerryCreamRound;src:url('+DIR+'round.woff) format("woff");font-weight:700}'
 document.head.append(font)
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=`<style>
:host{display:block;width:100%;margin:auto;isolation:isolate;line-height:1}
*{box-sizing:border-box}
#holder{width:100%;display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;align-items:center;aspect-ratio:1052/1495}
#console{position:relative;user-select:none;-webkit-user-select:none;touch-action:manipulation;font:700 14px BerryCreamRound,Arial,sans-serif;color:#8b2447}
#console.mini{cursor:pointer;width:100%;outline-offset:2px}
#console.mini svg{pointer-events:none}
#charm{outline:none;touch-action:manipulation}
#charm:focus-visible .hit{stroke:#a72357;stroke-width:3;stroke-dasharray:6 8}
#charm:active #swing{filter:brightness(1.06)}
#console svg{width:100%;height:auto;aspect-ratio:1052/1495;display:block;overflow:visible;filter:drop-shadow(1px 5px 4px #72253c30)}
#console:focus{outline:none}
#console.mini:focus-visible{outline:2px dashed #a72357}
#console.mini svg{filter:drop-shadow(1px 3px 2px #72253c2a)}
#console.mini.sticker svg{filter:drop-shadow(2.5px 0 0 #fff) drop-shadow(-2.5px 0 0 #fff) drop-shadow(0 2.5px 0 #fff) drop-shadow(0 -2.5px 0 #fff) drop-shadow(0 4px 4px #78285040)}
.action{cursor:pointer;outline:none}
.action:focus-visible .press,.action:focus-visible .cell{stroke:#43802a;stroke-width:2.7}
.action:focus-visible .press{filter:drop-shadow(0 0 2px #457820)}
.action:hover .cell{stroke:#fb759d;stroke-width:1.6px}
.action:hover .press{filter:brightness(1.045)}
.action:active .press{transform:translateY(1.7px);filter:brightness(.94)}
.action .press{transition:transform 65ms ease-out}
nav{display:flex;justify-content:center;padding:5px 0 10px}
button{background:#fff9f9;border:1px solid #db8ba3;color:#9a2952;font:700 13px BerryCreamRound,Arial,sans-serif;border-radius:28px;padding:6px 16px;cursor:pointer}
button:hover{background:#ffe1eb}
#msg{position:absolute;top:99%;left:1%;width:98%;text-align:center;line-height:1.25;font-size:13px;pointer-events:none}
#msg.bad{color:#c81122}
#console.mini #msg{display:none}
dialog{border:0;padding:0;background:transparent;width:100vw;max-width:100vw;max-height:100svh;overflow:auto}
dialog::backdrop{background:rgba(57,17,36,.53)}
dialog #console{margin:0 auto 22px;width:min(100%,calc(68vh - 44px),550px);width:min(100%,calc(68svh - 44px),550px)}
</style><div id="holder"><div id="console"><svg viewBox="0 0 1052 1495" stroke-linecap="round" stroke-linejoin="round" aria-label="Berry Cream Sudoku">
<defs><image id="cap-berry" width="60" height="60" href="${DIR}key-berry.webp"/><image id="cap-daisy" width="60" height="60" href="${DIR}key-daisy.webp"/><image id="cap-cream" width="90" height="60" href="${DIR}button-cream.webp"/><image id="cap-lime" width="90" height="60" href="${DIR}button-lime.webp"/><image id="cap-lit" width="90" height="60" href="${DIR}button-lit.webp"/>
<clipPath id="glass"><rect x="268" y="320" width="608" height="694" rx="15"/></clipPath>
<linearGradient id="shine" x1=".22" y1="0" x2=".68" y2="1"><stop stop-color="white" stop-opacity=".12"/><stop offset=".40" stop-color="white" stop-opacity=".05"/><stop offset=".404" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#e76d9d" stop-opacity=".025"/></linearGradient>
<linearGradient id="shade" x2="0" y2="1"><stop stop-color="#30142a" stop-opacity=".28"/><stop offset=".009" stop-color="#30142a" stop-opacity=".08"/><stop offset=".021" stop-color="#30142a" stop-opacity="0"/><stop offset=".99" stop-color="#30142a" stop-opacity="0"/><stop offset="1" stop-color="#30142a" stop-opacity=".1"/></linearGradient>
<linearGradient id="edge"><stop stop-color="#30142a" stop-opacity=".17"/><stop offset=".014" stop-color="#30142a" stop-opacity="0"/><stop offset=".987" stop-color="#30142a" stop-opacity="0"/><stop offset="1" stop-color="#30142a" stop-opacity=".12"/></linearGradient>
<g id="seeds"><g transform="translate(-17 -7) rotate(13.26)"><ellipse rx="1.55" ry="2.45"/></g><g transform="translate(-5 -4) rotate(3.9)"><ellipse rx="1.55" ry="2.45"/></g><g transform="translate(8 -6) rotate(-6.24)"><ellipse rx="1.55" ry="2.45"/></g><g transform="translate(19 -8) rotate(-14.82)"><ellipse rx="1.55" ry="2.45"/></g><g transform="translate(-11 6) rotate(8.58)"><ellipse rx="1.55" ry="2.45"/></g><g transform="translate(2 8) rotate(-1.56)"><ellipse rx="1.55" ry="2.45"/></g><g transform="translate(13 5) rotate(-10.14)"><ellipse rx="1.55" ry="2.45"/></g><g transform="translate(-5 18) rotate(3.9)"><ellipse rx="1.55" ry="2.45"/></g><g transform="translate(6 18) rotate(-4.68)"><ellipse rx="1.55" ry="2.45"/></g><g transform="translate(0 28) rotate(0)"><ellipse rx="1.55" ry="2.45"/></g></g></defs>
<image x="0" y="0" width="1052" height="1495" href="${DIR}phone.webp"/>
<g id="sprig"><path d="M287 177 C264 181 240 158 221 173 C206 185 218 202 230 194 C237 189 232 178 225 183" fill="none" stroke="#bf587a" stroke-width="3.2"/><path d="M259 218 Q260 189 287 177 Q309 178 321 207" fill="none" stroke="#bf587a" stroke-width="3.6"/><path d="M287 177 C268 172 259 160 256 148 Q280 150 287 177 Z M289 176 Q293 151 322 151 Q314 175 289 176Z" fill="#bf587a"/><path d="M285 175 L264 155 Q276 164 285 175 M291 174 L313 157 Q299 165 291 174" fill="#ffe6e6"/><g transform="translate(253 236) rotate(14) scale(0.72)"><path d="M-1 -16 C-15 -25 -33 -19 -29 -1 C-26 13 -12 36 0 36 C12 36 26 13 29 -1 C33 -19 15 -25 -1 -16Z M-1 -22 Q-12 -36 -22 -33 Q-20 -27 -14 -24 Q-24 -25 -32 -17 Q-17 -21 -10 -17 Q-5 -14 -1 -11 Q4 -18 14 -19 Q23 -20 31 -16 Q24 -25 13 -24 Q20 -27 21 -34 Q8 -33 -1 -22Z" fill="#da7794"/><use href="#seeds" fill="#fffcf3"/></g><g transform="translate(331 229) rotate(-21) scale(1.1)"><path d="M-1 -16 C-15 -25 -33 -19 -29 -1 C-26 13 -12 36 0 36 C12 36 26 13 29 -1 C33 -19 15 -25 -1 -16Z M-1 -22 Q-12 -36 -22 -33 Q-20 -27 -14 -24 Q-24 -25 -32 -17 Q-17 -21 -10 -17 Q-5 -14 -1 -11 Q4 -18 14 -19 Q23 -20 31 -16 Q24 -25 13 -24 Q20 -27 21 -34 Q8 -33 -1 -22Z" fill="#b95173"/><use href="#seeds" fill="#fff4e7"/></g></g><use href="#sprig" transform="translate(1144 0) scale(-1 1)"/><g fill-rule="evenodd" aria-label="Sudoku"><g transform="translate(419.75 193) rotate(0) scale(1)"><path d="M37 13H27C26 9 23 8 18.5 8C13 8 11 10 11 13C11 16 15 17 21 18.5C31 20.7 38 23.6 38 32C38 40.7 31 46 19 46C8 46 0 41 0 31H10C10.6 35.8 14 37.7 19 37.7C24 37.7 27.4 36 27.4 32.6C27.4 29.4 24.7 28.2 16.7 26.5C7 24.2 1 21 1 13.6C1 5 8 0 19 0C29 0 36.2 4.6 37 13Z" fill="#71324b"/></g><g transform="translate(468.25 193) rotate(0) scale(1)"><path d="M0 0H10V26C10 34 14 37 20 37C26 37 30 34 30 26V0H40V26C40 39 32 46 20 46C8 46 0 39 0 26Z" fill="#71324b"/></g><g transform="translate(518.75 193) rotate(0) scale(1)"><path d="M0 0H18C33 0 43 8 43 23S33 46 18 46H0ZM10 9V37H18C27.5 37 33 32 33 23S27.5 9 18 9Z" fill="#71324b"/></g><g transform="translate(572.25 193) rotate(0) scale(1)"><path d="M24 0C38 0 48 9.6 48 23S38 46 24 46S0 36.4 0 23S10 0 24 0ZM24 9C15 9 10 15 10 23S15 37 24 37S38 31 38 23S33 9 24 9Z" fill="#71324b"/></g><g transform="translate(630.75 193) rotate(0) scale(1)"><path d="M0 0H10V19L29 0H42L22 20L43 46H30L15 27L10 32V46H0Z" fill="#71324b"/></g><g transform="translate(684.25 193) rotate(0) scale(1)"><path d="M0 0H10V26C10 34 14 37 20 37C26 37 30 34 30 26V0H40V26C40 39 32 46 20 46C8 46 0 39 0 26Z" fill="#71324b"/></g></g><defs><linearGradient id="glare" x1="0" y1=".8" x2="1" y2=".2"><stop offset=".51" stop-color="white" stop-opacity="0"/><stop offset=".514" stop-color="#fff" stop-opacity=".145"/><stop offset=".69" stop-color="#fff" stop-opacity=".02"/><stop offset=".9" stop-color="white" stop-opacity="0"/></linearGradient></defs><rect x="179" y="112" width="786" height="1274" rx="82" fill="url(#glare)" stroke="none" stroke-width="1"/><defs><linearGradient id="glint" ><stop offset="0" stop-color="#9a7881"/><stop offset="0.2" stop-color="#ffffff"/><stop offset="0.4" stop-color="#e7d8cc"/><stop offset="0.6" stop-color="#645358"/><stop offset="0.8" stop-color="#85727c"/><stop offset="1" stop-color="#e1ddde"/></linearGradient><filter id="berryblush" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix type="matrix" values="0.89 0 0 0 .11  .21 .79 0 0 0   .34 -.04 .70 0 0   0 0 0 1 0"/></filter><clipPath id="pendantOnly"><rect x="42" y="630" width="90" height="84"/></clipPath><image id="jewels" x="8" y="251" width="158" height="474" href="${DIR}charm.webp"/></defs><rect x="154.7" y="215" width="12" height="36" rx="5.7" fill="url(#glint)" stroke="#816777" stroke-width="1.1"/><rect x="155.2" y="218" width="9.8" height="30" rx="4.4" fill="#4a3c43" stroke="none" stroke-width="1"/><g id="charm" role="button" aria-label="Shake the strawberry charm" tabindex="0" style="cursor:pointer;pointer-events:all"><g id="swing"><g transform="rotate(3 159 233) translate(144 233) scale(1.42) translate(-87.4 -270.6)"><use href="#jewels"/><g clip-path="url(#pendantOnly)"><use href="#jewels" filter="url(#berryblush)"/></g></g></g><path class="hit" fill="transparent" d="M99 198H178L212 285V472L234 502V723L183 767V866H26V702L6 672V487L58 462L74 260Z"/></g><rect x="161" y="219" width="4.5" height="28" rx="2" fill="url(#glint)" stroke="#79666c" stroke-width="0.7"/>
<g id="devices"></g></svg><div role="status" id="msg"></div></div></div><dialog aria-label="Sudoku"><nav><button type="button" id="close">Close</button></nav></dialog>`
 const $=q=>root.querySelector(q),devices=$('#devices'),unit=$('#console'),holder=$('#holder'),modal=$('dialog')
 unit.classList.toggle('sticker',C.whiteOutline!==false)
 const bank={"6":[["d512fcf2c4155d63b1c1be46a3dfebb6e13d","b5fadcad325ffc4ebae126c44f531bc21465","1d3f5b5bf4caf1e24cbcd5a6d6a325c521f4","dec1b6a2fe4cb4ec6af314e2e12f3436db15","5f34ab1bdef3c4ea2fba635463a245debf31","f2ad3e5d31b635d612a6bc5d41eb6c2cfe4a","621cd534eb6a162d5353dabf2ecf1d4afe3b","4ac6e26eb31dcdfa2e52ad63135b46b6dec1","f4be3ac51d26ebd6a313fbd5da536b2631ed","cd1256efba34ab4c6e63e42ad5c61b2a65dc"],["dac6e26ebc1dcdfa2e52adf3135bd6b6dec1","a642ecc2eaf4ecb4afdafc2ebe3f416da532","fe2c4a1cdbfee2fdac4a3e2fb6ea3434a6e2","6dbc1e5c1bd631de6bbfe1cda2fde34ec62a","ced2f1f1bd5c4cf1beebacdf1d56c2b635a4","4eacb632f1def4e21cba3efda3d6e2ef2d3a","1becf434fe1bfcd25ae12fdcde31bfbf14c5","b45a3fc162e46ebda3dcaf2ea6c5db5bd3fa","13eb4fdf2caeedaf2c623d51ced16bb1fec4","d632a5be1c46e1fdbc3dbf5aac45fb6bea3d"],["fe243ad3abef1fc5b4bdeafc5afcd2cbd6ae","ad263ee6cdabcba5dffe4ab32aec6ddcfbe1","eadf3b2fcea44c2a5f6eadbcabfc4ecd5bf1","ced2faf1bd5c4cf1beebacdfad56cbb63ea4","4eacb6c2f1def4e21cba3efdacd6ebef2dca","6eba43adcfeb4aecbfc2f5adb61dceec4b6a","cf2e4a4eabcffa432ebcefadedc1fba26d5c","ed1bfc3bfa4edf531bacbfedf5cdba2ad53f","1ecf2df2dc5ac6eadb2da5cf4cf2aeeabdf3","64bce1a5cd2fbfda3ecaebf44cfeabeb1fd3"]],"9":[["c8572afida7i4f8b5c6bdie317h59bfa48c74a3ehg9b676h3ib54ab3614ighe95g836da2hd12g5369","2g19638d5ihe4gacfb463h2e79aed628iag3a98fcg524c271ed9h6659gabd38had3i62e7gc25d861i","2f7318ie43dig52a6heh14i6cg2d7c621h9e6i2ehc74a8aei74f23g3h2di516i26aced8g1e48f723i","983aeb76d7adcfhi25b5f47918c4f5ib1c781g2h3e649h397d65ab5216idhcg6dg58c2ia398ba7def","ic24fg85aaf832e9d75gdhi126cde7fh3a9bc2ai745h68if5ab37424ia56gc86a57ch429g8c24i61e","1267ecid89eh214fg33d7896abe4gc1fe8ib2aid7he36865c2i7adf3ae4g289e8b931d6g7i4f8bc51","g64b9c1eh1h3e6gd9252ia847f34g63be81i3i56ahb4721h7die3693g45bfhah419g6cbefebh3197d","4378afie2fai7e234h25h3i4f719d5ab87633b1f7i4h5h76dceb19eh29dg136aide6c8b7g6cbha594","12eg6d93hd86ie3b7aicgb816d58f1d953bg5i2fcga84c7dha2eif6a9cd87522d35g6h197e8ab9463","h27e61c4ifie432a783d179hf52ba9f478ce48c9b5gafge6ha3i2dig2c564haaf827459c534a8i2fg"],["2ga963hd5ihe4gacfb463h2e79aed628iagca98fcg52dc2g1ed9h66e9gabdc8had3i62e7gc25d8f1i","bfg318ie43dig5ba6heh1di6cg2dgc6b1h9e6i2ehc74a8aei74f23g3h2die1fi26aced8g1e48f723i","9h3aebg6d7adcfhi25b5f4g91hc4f5ib1cg81g2h3e6d9hc97d65ab5216idhcg6dg5hc2ia398ba7def","icb4fg85aaf8c2e9dg5gdhi1b6cde7fh3a9bc2ai74ehf8if5ab37424iae6gc86a57ch429g8cb4i61e","g6db9c1eh1hcefgd92e2ia847f34g6cbe81ici56ahb47b1h7die3693gd5bfhah419g6cbefebh3197d","4c78afie2fai7eb34h2eh3i4f719d5ab87633b1f7idheh76dceb19eh2idgac6aide6c8b7g6cbha594","12eg6di3hd8fie3bgaicgb8a6d58f1d95cbg5i2fcga84c7dha2eif6aicd87522d35gfh197e8ab9d63","h27e6ac4ifie43ba783d1g9hf52baif4g8cedhc9b5gafge6ha3i2dig2c564haaf82g459c534a8i2fg","4egifcbahabcg58dfi6i8a4bg5c3a2d8ef979hd627e3157f3a98bdhc1eg69d2bd5hi13gfgfi23da85","8bgi5dfacdicg162hef5a3b8gdibdifg3a58c75hi14fba6h5d2i37g364hie21eh216g3i491db35hgf"],["2gai63hd5ihedgacfbdf3h2e79aed6b8iagca98fcg52dc2g1ed9h66e9gabdc8hadci62e7gc25dhf1i","icb4fg85aaf8c2e9dg5gdhi1bfcde7fh3a9bc2aig4ehf8if5ab37424iaefgc86a57chd29ghcbdi6ae","a267ecidh9eh2a4fg33d78ifabe4gc1fe8ib2aid7he36hf5cbi7adfcaedg289e8bi31d6ggidf8bcea","g6db9caeh1hcefgdi2e2ia847f34g6cbe81icie6ahb47bah7die3693gd5bfhah41ig6cbefebhc1i7d","4ebgc6h9a7fihadbe3haceib6g4b4gaf39h5eh6d79a32ic1behgd6a9hcb54fgcbd6h75aifg594acbh","g86ac9debieab46ghcbdc758if15bi8ag6c4a3gd6ehbih6dibce17fi23hdag5d1efgbc983ghei12df","idchfbg5ab6ae3gdih5gh941f324bgahicf5hei6gcbad3afd2eih7a8dg9fe236c52ad87i7i2ce8adf","7fa2dch95bi4ahef3gce8i6gba45b38ia47fahid7f52cf4g5cbahiicef2h74ahg63a4ie2dabge9cfh","fcihb1deg8ae7idc2f24gfc5aihdhceaifgbg9bdhf513ef1b7c984c5hidb7fa9b4a67h3ea7f358bdi","hegfa2i3d1fc9d8egb29dgechf1ec1d2i6hgfh9acg4b5dgbh6ec1iidf3gabe87285i6adc315bhdg9f"]]},levels=['Easy','Medium','Hard']
let N=C.board===9?9:6,level=Math.max(0,levels.findIndex(l=>l.toLowerCase()===String(C.difficulty).trim().toLowerCase())),state='menu',seconds=0,mode='mini',pencil=false,notice='',marks=[],locked=[],solution=[],values=[],sel=0,historyStack=[],running=false,peers=[]
const range=n=>Array.from({length:n},(_,i)=>i)
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// every square that shares a row, column or box
function link(){
 const n=N,h=n/3,box=i=>Math.floor(i/n/h)*h+Math.floor(i%n/3)
 return range(n*n).map(i=>range(n*n).filter(k=>k!==i&&(k%n===i%n||Math.floor(k/n)===Math.floor(i/n)||box(i)===box(k))))
}
function start(){
 const n=N,h=n/3,groupOrder=k=>shuffle(range(n/k)).flatMap(v=>shuffle(range(k)).map(i=>v*k+i))
 const pool=bank[n][level],pick=pool[Math.floor(Math.random()*pool.length)],digits=shuffle(range(n)).map(v=>v+1)
 let rows=groupOrder(h),cols=groupOrder(3),data=rows.flatMap(r=>cols.map(c=>parseInt(pick[r*n+c],20)))
 solution=data.map(v=>digits[(v-1)%9]);locked=data.map((v,i)=>v>9?0:solution[i])
 peers=link()
 values=locked.slice();marks=Array(n*n).fill(0);historyStack=[];seconds=0;running=false;pencil=false;notice=''
 sel=range(n*n).filter(i=>!locked[i]).sort((a,b)=>distance(a)-distance(b))[0]
 function distance(i){return (i%n-(n-1)/2)**2+(Math.floor(i/n)-(n-1)/2)**2}
 state='play'
}
function move(a){
 notice=''
 if(state==='menu'){
 if(a==='size6'||a==='size9')N=Number(a.slice(4))
 else if(/^level[012]$/.test(a))level=Number(a.slice(5))
 else if(a==='start')start()
 return
 }
 if(a==='menu'&&(state==='pause'||state==='win')){state='menu';pencil=false;running=false;seconds=0;return}
 if(a==='resume'&&state==='pause'){state='play';return}
 if(a==='again'&&state==='win'){start();return}
 if(state!=='play')return
 if(a==='pause'){state='pause';return}
 if(a==='notes'){pencil=!pencil;return}
 if(a==='undo'){
 let h=historyStack.pop()
 if(h){values=h.v;marks=h.m;sel=h.s}
 else notice='Nothing to undo yet.'
 return
 }
 if(/^c\d+$/.test(a)){let j=Number(a.slice(1));if(j<N*N)sel=j;return}
 if(a==='erase'||/^n[1-9]$/.test(a)){
 const n=a==='erase'?0:+a[1]
 if(n>N)return
 if(locked[sel]){notice='Choose an empty square to fill in.';return}
 if(pencil&&n&&values[sel]){notice='Erase the number first to add notes.';return}
 if(!n&&!values[sel]&&!marks[sel])return
 running=true;historyStack.push({v:values.slice(),m:marks.slice(),s:sel})
 if(pencil&&n){marks[sel]^=1<<(n-1);return}
 values[sel]=n;marks[sel]=0
 if(n&&n===solution[sel])for(let k of peers[sel])marks[k]&=~(1<<(n-1))
 if(n&&n!==solution[sel])notice='Try a different number in that square.'
 if(values.every((n,i)=>n===solution[i])){state='win';running=false;pencil=false}
 }
}

const ink='#8f2046',berry='#ff639d',green='#a8c948',olive='#576c22',dark='#74203a',white='#fffdf5'
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const g=(x,y,v,s=1,r=0,sy=s)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s} ${sy})">${v}</g>`
const p=(d,f='none',c='none',w=2.5,ext='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" ${ext}/>`
const rect=(x,y,a,b,r,f,c='none',w=2.5,ext='')=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="${w}" ${ext}/>`
const dot=(x,y,r,f,c='none',w=2.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
const word=(s,x,y,n,c=ink,attr='')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="BerryCreamRound,Arial,sans-serif" font-size="${n}" font-weight="700" ${attr}>${s}</text>`
const act=(a,label,v)=>`<g class="action" role="button" aria-label="${label}" tabindex="${mode=='mini'?'-1':'0'}" data-a="${a}">${v}</g>`
const fruit=()=>p('M-2 -23C-39 -32 -30 12 -10 30Q0 40 10 30 C34 7 34 -33 -2 -23Z',berry,ink,2.6)+p('M-1 -22Q-8 -37 -20 -37Q-21 -30 -14 -24Q-29 -26 -33 -14Q-20 -9 -8 -16Q-8 -8 0 -4Q7 -9 8 -16Q21 -10 31 -15Q27 -26 12 -25Q19 -31 16 -38Q4 -36 -1 -22Z',green,olive,2.5)+[[-18,-7],[-9,3],[0,13],[9,3],[18,-7],[-12,15],[12,15],[0,25]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.65" ry="3.1" transform="rotate(${-x*.78} ${x} ${y})" fill="#fff2b2"/>`).join('')
const loops=[
 '',
 'M-5.6 -5 Q-2.1 -7.2 1 -10 V9.5 M-5.4 9.5 H7',
 'M-6.7 -5.6 C-5.9 -11.6 5.4 -12.2 6.1 -5.7 C6.9 1.5 -5.2 3 -6.9 9.2 Q-1.3 8.8 6.9 9.3',
 'M-6.4 -7.1 C-3.1 -12.4 6 -10.4 5.5 -5.2 Q5.3 -.4 -.9 -.5 C10.4 -.7 8 10.2 -.1 10 Q-4.5 10 -6.9 6.7',
 'M3.8 9.8 V-9.8 L-7.5 3.3 H8.1',
 'M5.8 -9.8 H-4.9 L-6 -.8 C.5 -4.8 7 -1.6 6.6 4.1 C6.1 10.5 -2.6 12 -6.7 7',
 'M4.4 -9.9 C-2.5 -9.8 -6.6 -2 -6.6 3.2 C-6.6 11.9 6.8 12.6 6.8 3.6 C6.8 -4.2 -4 -4 -6.5 2'
]
function numeral(n,x,y,size,color){
 return g(x,y,p(loops[n],'none',color,4.85,'transform="skewX(-4)"'),size/24)
}
const layout={x:220,y:158,w:252,screen:'#fffdf1',hilite:'#e0ea98',strip:'#e6efa9',line:'#d77a86'}
function clock(){let n=seconds;return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
loops.push('M-7 -10 H7 Q-1 -1 -3 10','M0 0C-8 -1 -9 -10 0 -10C9 -10 8 -2 0 0C-9 1 -9 10 0 10C9 10 9 1 0 0','M-4.4 9.9 C2.5 9.8 6.6 2 6.6 -3.2 C6.6 -11.9 -6.8 -12.6 -6.8 -3.6 C-6.8 4.2 4 4 6.5 -2')
const rose='#c52d65',rasp='#992044'
const soft=(s,x,y,n,c=rasp,w=.6)=>word(s,x,y,n,c,'stroke="'+c+'" stroke-width="'+w+'"')
function ribbonButton(cmd,title,y,large=false){
 const f=large?'#ffb1ca':'#ffecf0',color='#b02c5d',w=large?154:142,h=large?36:30
 let base=rect(-w/2,-h/2+2.6,w,h,h/2,'#ee7c9c',color,1.8)
 let label=soft(title,0,large?6.5:5.2,large?19:15,rasp,large?.95:.55)
 return act(cmd,title,g(220,y,base+'<g class="press">'+rect(-w/2,-h/2,w,h,h/2,f,color,1.8)+
 label+'</g>'))
}
function selector(cmd,s,x,y,w,chosen,kind){
 let h=kind?35:32,edge=chosen?'#c6326b':'#e495a6',f=chosen?'#ffc0d6':'#fff9f4',r=kind?11:13
 let art=rect(-w/2,-h/2,w,h,r,f,edge,chosen?2.3:1.4)
 if(kind){
  const rows=kind===6?2:3
  art+=g(-28,0,rect(-9,-9,18,18,2,'#fff9ec',edge,1.25)+seq(rows-1,i=>p('M'+(-9+18*(i+1)/rows)+' -9v18','none',edge,1.2))+p('M-9 -3H9M-9 3H9','none',edge,1.2))
  art+=soft(s,12,6.4,18,rasp,.68)
 }else art+=soft(s,0,5,14.2,rasp,.46)
 return act(cmd,s,g(x,y,'<g class="press">'+art+'</g>')).replace('role="button"','role="button" aria-pressed="'+chosen+'"')
}
function titleBar(s){
 return soft(s,220,146,18.4,rasp,.82)
}
function menu(){
 return titleBar('Pick a puzzle')+g(220,189,fruit(),.59,13)+
 soft('Board size',220,228,14.5,rose,.55)+
 selector('size6','6 \u00d7 6',166,254,98,N===6,6)+selector('size9','9 \u00d7 9',274,254,98,N===9,9)+
 soft('Difficulty',220,298,14.5,rose,.55)+
 selector('level0','Easy',145,323,62,level===0)+selector('level1','Medium',220,323,76,level===1)+selector('level2','Hard',295,323,62,level===2)+
 ribbonButton('start','Play',374,true)
}
function result(){
 let solved=state==='win',label=solved?'Sweet!':'Paused',image=g(220,208,fruit(),1.02,13)
 let bubble=word(label,220,281,39,'white','stroke="#ed4b86" stroke-width="7"')+soft(label,220,281,39,'#ffffff',1.3)
 return titleBar(N+' \u00d7 '+N+'  \u00b7  '+levels[level])+image+bubble+
 soft((solved?'Solved in ':'Time ')+clock(),220,307,15,rose,.55)+
 ribbonButton(solved?'again':'resume',solved?'Play again':'Resume',341,true)+
 ribbonButton('menu',solved?'Change puzzle':'End &amp; exit',385)
}
function board(){
 const {x,y,w,screen,hilite,strip,line}=layout,left=x-w/2,step=w/N
 let v=rect(left-1,y-37,w+2,38,0,strip)+rect(left-1,y,w+2,w+1,0,screen,ink,1.8)
 if(state==='menu')return v+menu()
 if(state!=='play')return v+result()
 v+=g(left+18,y-18,dot(0,0,8,'none',ink,2)+p('M0 -5 V0L4 3','none',ink,2))
 v+=word(clock(),left+65,y-11,20,rasp,'class="timer"')+soft(levels[level],left+152,y-12,14.5,rasp,.4)
 v+=act('pause','Pause',g(left+w-24,y-18,rect(-17,-12,34,24,9,white,ink,2,'class="press"')+p('M-4 -5V5 M4 -5V5','none',ink,3.8)))
 v+=seq(N*N,i=>{
 const a=left+(i%N)*step,b=y+Math.floor(i/N)*step,l=locked[i],n=values[i],focused=i===sel,matching=n&&n===values[sel],wrong=n&&n!==solution[i]
 const f=wrong?'#ffd3d5':focused?hilite:matching?'#ffe1e5':screen
 let r=rect(a,b,step,step,0,f,'none',1,'class="cell"')
 if(n)r+=numeral(n,a+step/2,b+step/2,step*.575,l?'#ce3068':wrong?'#d3081b':'#922062')
 else r+=seq(N,k=>marks[i]&(1<<k)?word(k+1,a+(k%3+.5)*step/3,b+(Math.floor(k/3)+.79)*step/(N/3),step*(N===9?.294:.32),'#9c2254'):'')
 if(wrong)r+=rect(a+1.6,b+1.6,step-3.2,step-3.2,3,'none','#ef2630',focused?2.6:1.5)+g(a+step*.84,b+step*.16,dot(0,0,5.4,'#df1425')+p('M-2 -2L2 2M-2 2L2 -2','none','#fff',1.55),step/42)
 return act('c'+i,'Row '+(Math.floor(i/N)+1)+', column '+(i%N+1)+', '+(n||'blank')+(l?', given':wrong?', incorrect':''),r)
 })

 // Paint all minor rules first. Only major rules and the frame cross them.
 let fine='',major=''
 for(let k=1;k<N;k++){
  const col='M'+(left+k*step)+' '+y+'v'+w
  const row='M'+left+' '+(y+k*step)+'h'+w
  if(k%3===0)major+=col;else fine+=col
  if(k%(N/3)===0)major+=row;else fine+=row
 }
 return v+'<g pointer-events="none">'+p(fine,'none',line,1.1)+p(major,'none',dark,2.7)+rect(left,y,w,w,0,'none',dark,2.5)+'</g>'
}
const icons=[
 p('M-4 -11L-16 -3L-4 5V0H3Q10 0 10 5Q10 10 3 10Q16 13 16 4Q16 -6 3 -6H-4Z','#fa6d9a','#ab2c5a',1.8),
 g(0,-1,rect(-14,-5,29,10,3,'#ff95b8','#963452',1.8)+p('M-11 -5V5L-20 0Z','#ffedbe','#963452',1.7)+p('M-19 0L-15 -2V2Z','#762041')+rect(5,-5,4.5,10,.7,'#eef4bf','#963452',1.6)+p('M-8 0 H2','none','#ffedde',2),.99,-41),
 g(0,-1,rect(-14,-8,28,16,4,'#ff82a7','#a4345a',1.9)+p('M-3 -8H10Q14 -8 14 -4V4Q14 8 10 8H-3Z','#fff6db','#a4345a',1.9),1,-34)
]
function face(name,w){
 return '<use href="#cap-'+name+'" x="'+(-w/2)+'" y="-30" width="'+w+'" height="60"/>'
}
function candyKey(n){
 const strawberry=n%2===1
 const h=strawberry?19.4:19.2,y=strawberry?1.8:0
 return rect(-23,-24,46,49,0,'transparent')+'<g class="press">'+face(strawberry?'berry':'daisy',60)+
 numeral(n,0,y+.5,h,'#fff0de')+numeral(n,0,y,h,strawberry?'#85344e':'#ad3656')+'</g>'
}
function utility(k){
 const active=k===1&&pencil
 return rect(-38,-24,76,49,4,'transparent')+'<g class="press">'+face(k!==1?'cream':active?'lit':'lime',90)+g(0,0,icons[k],.93)+(active?dot(22,-7,2.6,'#588110'):'')+'</g>'
}
function keys(){
 const row=seq(N,i=>act('n'+(i+1),'Enter '+(i+1),g(572+(i-(N-1)/2)*(N===6?119:79),1131,candyKey(i+1),N===6?2.40:1.71)))+
 seq(3,k=>act(['undo','notes','erase'][k],['Undo','Pencil notes','Erase'][k],g(572+(k-1)*224,1262,utility(k),2.63)))
 return state==='play'?row:'<g aria-hidden="true" pointer-events="none">'+row.replaceAll('tabindex="0"','tabindex="-1"')+'</g>'
}
function render(){
 return '<g clip-path="url(#glass)"><g transform="translate(268 320) scale(2.412 2.41) translate(-94 -122)">'+board()+'</g><g pointer-events="none">'+rect(267,319,610,697,0,'url(#shine)')+rect(267,319,610,697,0,'url(#shade)')+rect(267,319,610,697,0,'url(#edge)')+'</g></g>'+keys()
}

 // the puzzle is kept in the browser, so it is still there after a refresh or on another page
 const KEY='berry.sudoku'
 function save(){try{state==='play'||state==='pause'?localStorage.setItem(KEY,JSON.stringify({N,level,seconds,marks,locked,solution,values,sel,running,historyStack:historyStack.slice(-60)})):localStorage.removeItem(KEY)}catch(e){}}
 try{
  const o=JSON.parse(localStorage.getItem(KEY)),full=a=>Array.isArray(a)&&a.length===o.N*o.N
  if(o&&(o.N===6||o.N===9)&&levels[o.level]&&[o.marks,o.locked,o.solution,o.values].every(full)){({N,level,seconds,marks,locked,solution,values,sel,running,historyStack}=o);peers=link();state='pause'}
 }catch(e){}
 function update(){
  const a=root.activeElement?.dataset?.a
  devices.innerHTML=render()
  if(a)(devices.querySelector('[data-a="'+a+'"]')||unit).focus({preventScroll:true})
  const msg=$('#msg')
  msg.textContent=notice||(state==='play'&&pencil?'Pencil on \u00b7 Tap a number to add or remove a note.':'')
  msg.className=notice.startsWith('Try')?'bad':''
  unit.classList.toggle('mini',mode==='mini')
  unit.tabIndex=mode==='mini'?0:-1
  unit.setAttribute('aria-label',mode==='mini'?'Open Sudoku':'Sudoku')
  unit.setAttribute('role',mode==='mini'?'button':'group')
 }
 function size(){
  const open=mode==='mini'
  mode=open?'all':'mini';notice=''
  if(open){modal.prepend(unit);modal.showModal();document.documentElement.classList.add('sudoku-open')}
  else{if(state==='play')move('pause');save();holder.prepend(unit);if(modal.open)modal.close();document.documentElement.classList.remove('sudoku-open')}
  update()
  unit.focus({preventScroll:true})
 }
 $('#close').onclick=size
 modal.oncancel=e=>{e.preventDefault();size()}
 modal.onclick=e=>{if(e.target===modal)size()}
 const charm=$('#charm'),swing=$('#swing')
 let frame=null
 function shake(){
  if(frame!==null)cancelAnimationFrame(frame)
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
   swing.removeAttribute('transform')
   frame=null
   return
  }
  const startTime=performance.now()
  function sway(now){
   const t=Math.max(0,now-startTime)/1000
   if(t>=1.02){swing.removeAttribute('transform');frame=null;return}
   const angle=6.1*Math.exp(-3.6*t)*Math.sin(18.48*t)
   swing.setAttribute('transform','rotate('+angle+' 159 233)')
   frame=requestAnimationFrame(sway)
  }
  frame=requestAnimationFrame(sway)
 }
 charm.onclick=e=>{e.stopPropagation();shake()}
 charm.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){
   e.preventDefault();e.stopPropagation()
   if(!e.repeat)shake()
  }
 }
 unit.onclick=e=>{
  if(mode==='mini'){size();return}
  const target=e.target.closest('[data-a]')
  if(target){move(target.dataset.a);save();update()}
 }
 function handleKey(e){
  if(mode==='mini'&&e.target===unit&&['Enter',' '].includes(e.key)){e.preventDefault();size();return}
  if(e.target.tagName==='BUTTON'&&['Enter',' '].includes(e.key))return
  if(e.key==='Escape'&&state!=='play')return
 if(mode==='mini'||e.ctrlKey||e.metaKey||e.altKey)return
 let a
 if(e.key==='Escape')a='pause'
 if(state==='play'){
 if(['Backspace','Delete','p','z'].includes(e.key))a=({'Backspace':'erase','Delete':'erase','z':'undo','p':'notes'})[e.key]
 if(/^[1-9]$/.test(e.key))a='n'+e.key
 if(e.key.startsWith('Arrow')){
 const r=Math.floor(sel/N),c=sel%N
 a='c'+({ArrowUp:(r+N-1)%N*N+c,ArrowDown:(r+1)%N*N+c,ArrowLeft:r*N+(c+N-1)%N,ArrowRight:r*N+(c+1)%N})[e.key]
 }}
 if(e.key==='Enter'||e.key===' ')a=e.target.dataset?.a
 if(a){e.preventDefault();move(a);save();update()}
 }
 root.addEventListener('keydown',handleKey)
 setInterval(()=>{
 if(mode==='all'&&!document.hidden&&running&&state==='play'){seconds++;$('.timer').textContent=clock();if(seconds%5===0)save()}},1000)
 update()
})()
