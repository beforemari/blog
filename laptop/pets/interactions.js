// Desktop Pets: social actions. One unit = one pixel in the original sprite sheet.
// No global timers, DOM, persistence or adopted-pet state. Times in seconds.
function petFriends(pets, sheets) {
 const scenes=[
  ['Nose boops',6.2,[[4,6],[5,3],[18,17],[22,8],[4,25],[0,2],[7,6]]],
  ['Follow the leader',8.8,[[1,12,13,14],[0,14,12],[15,13,14],[24,12,13,14],[23,14,12,13]]],
  ['Cuddle puddle',8.2,[[7,4],[24,18],[0,5],[16,20],[22,25],[8,6],[1,2]]],
  ['Tag!',7.3,[[5,17],[3,4],[18,19],[2,0],[21,20],[8,6],[25,24]]],
  ['A berry for you',6.9,[[9,11],[10,9],[11,10]]],
  ['Grooming',7.2,[[3,7],[4,12],[5,11],[3,13],[4,10],[5,14],[5,7]]],
  ['Sleepy chain',8,[[7,4,20],[5,1,17],[6,10,3],[19,22,21],[2,25,11]]],
  ['Butterfly',12.2,[[3],[6],[12]]],
  ['A little gift',13.4,[[3,7],[17,15],[9,4],[6,20],[0,5],[12,21],[22,24],[16,2]]],
  ['Lily pad hop',9.4,[[6,22],[7,8],[3,12],[17,15],[0,9]]],
  ['Bubbles',9.6,[[4,9],[13,20],[25,16],[1,6],[24,23]]],
  ['Petal shower',10.6,[[16,6],[2,10],[5,13],[20,17],[23,22]]],
  ['Snack time',10,[[0,4],[8,12],[19,10],[21,15],[2,3]]],
  ['Lily pad umbrella',12.4,[[3,8],[17,6],[12,0],[21,22],[10,4]]],
  ['Group photo',12.4,[[4,0,6],[15,17,3],[12,20,10],[25,24,22]]],
  ['Little fish splash',11.2,[[5,20],[2,7],[13,4],[18,9],[16,1]]],
  ['Bubblegum',10.2,[[3,12],[9,18],[0,7],[22,25],[15,2]]],
  ['Dance party',11.2,[[6,13,4],[17,10,20],[1,23,12],[24,22,25]]]
 ].map(([title,length,casts])=>({title,length,casts}))
 const min=Math.min,max=Math.max,round=Math.round,fl=Math.floor
 const span=(t,a,b)=>min(1,max(0,(t-a)/(b-a)))
 const between=(t,a,b,u,v)=>u+(v-u)*span(t,a,b)
 const arc=(t,a,b)=>Math.sin(Math.PI*span(t,a,b))
 const byType=o=>pets.map(p=>o[p.species])
 const muzzle=byType({cat:18,bunny:14,fox:17,dog:17,duckling:18,hamster:12,fawn:16,lamb:21});muzzle[0]=19
 const noseY=byType({cat:15,bunny:14,fox:17,dog:20})
 const bed=byType({cat:15,bunny:16,fox:18,hamster:14,dog:18,fawn:16,lamb:17,duckling:13})
 const headUp=[27,27,27,23,23,23,21,20,21,19,19,19,24,23,23,26,26,24,24,24,25,25,21,26,24,23]
 const mouth=byType({cat:[14,11],bunny:[16,10],fox:[14,13],dog:[13,14],hamster:[14,8],duckling:[18,12],fawn:[14,15],lamb:[14,12]})
 const grip=[[10,16],[10,16],[10,16],[11,14],[11,14],[11,14],[12,14],[12,14],[12,14],[11,10],[11,10],[11,10],[16,13],[16,13],[16,13],[10,17],[10,17],[11,15],[11,15],[11,15],[10,14],[10,14],[12,14],[10,17],[11,15],[11,14]]
 const noseUp=byType({cat:16,bunny:13,fox:17,dog:18,hamster:13,duckling:14,fawn:19,lamb:15})
 const sequences={
   heart:['.oo...oo.','oppo.oppo','owppopppo','opppppppo','.opppppo.','..opppo..','...opo...','....o....'],
   small:['.p.p.','ppppp','ppppp','.ppp.','..p..'],
   star:['..w..','..w..','wwwww','..w..','..w..'],
   berry:['..g.g..','...g...','.orrro.','orpwrro','orrrpro','.orrro.','..oro..'],
   z:['zzzz','..z.','.z..','zzzz'],
   mark:['ooo','oyo','oyo','.o.','...','.o.'],
   fly0:['...b...b...','.44.b.b.44.','4114...4114','41224.42214','41114b41114','.413bbb314.','.4334b4334.','4334.b.4334','.44.....44.'],
   fly1:['..b.b..','.44.44.','414.414','422b224','411b114','433b334','.43b34.','.43b34.','..4.4..'],
   sit0:['.......44','.....4414','b...41214','.b.412134','.b.411114','..b44114.','..bb4334.','...bb44..'],
   sit1:['......44.','.....414.','b...4124.','.b..4134.','.b.4114..','..b4134..','..bb434..','...bb4...'],
   pad:['.....eeeeeeeeeee.....','..eehhhhhhhhjhhhhee..','ehhhhhhjjjjjhh...hhhe','.eejjjjjjjjjjjj.jjee.','...eeeeeeeeeeeeeee...'],
   drops:['m...........................m','..n.......................n..'],
   b1:['.mm.','mw.n','m..n','.nn.'],
   b2:['..mmm..','.m...n.','m.ww..n','m.w...n','m.....q','.n...q.','..nqq..'],
   b3:['...mmmm...','.mm....nn.','.m......n.','m..ww....n','m.ww.....n','m.w......q','m........q','.n......q.','.nn....qq.','...nqqq...'],
   pop:['n...m...q','.n.....q.','.........','m.......m','.........','.q.....n.','q...m...n'],
   pt0:['.uuu.','uqwqu','uqqqu','.uqu.','..u..'],
   pt1:['..uu.','.uqqu','uqwqu','uqqu.','.uu..'],
   pt2:['.uuuuu.','uqwwqqu','.uuuuu.'],
   ck0:['...ooooo...','.ooqqqqqoo.','oqqlqqqyqqo','oqyqooopqqo','oqqqo.oqlqo','otqqoooqqto','ottqqpqqtto','.ootttttoo.','...ooooo...'],
   ck1:['...ooo.....','.ooqqqo....','oqqlqqqo.oo','oqyqooooqqo','oqqqo.oqlqo','otqqoooqqto','ottqqpqqtto','.ootttttoo.','...ooooo...'],
   ck2:['...ooooo...','.ooqyqqqoo.','oqlqqqpqqqo','otqqoooqqto','ootoo.ootoo'],
   cloud:['..............555................','............5566655..............','...........566666665..55.........','..........566ww66666556655.......','........5566w66666666w66665......','......55656666666666w6666665.....','.....566666666666666666666665....','....56666666666666666666666665...','...566w666666666666666666666665..','...56w66666666666666666666666665.','...57766677667766677667766677665.','...57777777777777777777777777775.','....5777777777777555777777777775.','.....577777777755...55775777775..','......555555555.......55.55555...'],
   dome:['................eeeeeeeeeeeeeeeee................','...........eeeeehghhghhhghhhghhgheeeee...........','.......eeeehhhhhghhhghhhghhhghhhghhhhheeee.......','.....eehhhhiiigiiihghhhhghhhhghhhhghhhhhhhee.....','...eehhhhhhhhghhhhhghhhhghhhhghhhhhghhhhhhhhee...','..ehhhhhhhhhghhhhhghhhhhghhhhhghhhhhghhhhhhhhhe..','.ehhhhhhhhhghhhhhghhhhhhghhhhhhghhhhhghhhhhhhhhe.','ejjjjjjjjjgjjjjjjgjjjjjjgjjjjjjgjjjjjjgjjjjjjjjje','ejjjjjjjgjjjjjjjgjjjjjjjgjjjjjjjgjjjjjjjgjjjjjjje','.eejejjgjjejjjjjejjjjjejgjjjejjjgjejjjjjegjjjjee.','...e.eeeee.eeeee.eeeee.eeeee.eeeee.eeeee.eeeee...'],
   sun:['....x....','.x.....x.','...yyy...','..ywwyy..','x.ywyyy.x','..yyyyy..','...yyy...','.x.....x.','....x....'],
   cam:['..ooo....ooooooo..','.ollloooooqqwwqo..','oqqqqqqqqqqwwwqqoo','oqwqqqooooooqqqqqo','oqwqqoDSSSSDoqqyqo','oqqqoDSS33bSDoqqqo','oqqqoDS33bbSDoqqqo','oqpqoDS3wbbSDoqppo','oppqoDSSbbSSDoppqo','opppqoDSSSSDopppqo','.ooooooooooooooooo','.......DDDD.......','......D.DD.D......','.....D..DD..D.....','....D...DD...D....','...D....DD....D...'],
   burst:['w.....w.....w','.w....w....w.','..w...w...w..','...ww.w.ww...','...wyyyyyw...','....yywyy....','wwwwywwwywwww','....yywyy....','...wyyyyyw...','...ww.w.ww...','..w...w...w..','.w....w....w.','w.....w.....w'],
   n3:['ooooo','....o','.oooo','....o','ooooo'],
   n2:['ooooo','....o','ooooo','o....','ooooo'],
   n1:['..oo.','.ooo.','..oo.','..oo.','.oooo'],
   snap:['KKKKKKKKKKK','KwwwwwwwwwK','KwqqqqqqqwK','KwqlqpqyqwK','KwqlqpqyqwK','KwqqqqqqqwK','KwwwwwwwwwK','KwwwwwwwwwK','KKKKKKKKKKK'],
   d0:['xxx','x.x','x.x','x.x','xxx'],
   d5:['xxx','x..','xxx','..x','xxx'],
   dq:['x','x','.','.','.'],
   pud:['......3333333333333333333333333......','...333111111122222221111111111333....','.33111111222222211111111111111111133.','3111111111111111111111122222221111113','.33111111111111111111111111111111133.','...3333333333333333333333333333333...'],
   fish0:['..................','..................','..................','..................','..................','.............uuuu.','..........uuuqqqqu','.........uppqEpqu.','........upwqqEVu..','.......uuwqqqVu...','......uqqqqqVu....','......uqqqVVu.....','..uu.uqqqVuu......','.uppuqqVVpu.......','uppppqVupu........','.uuppuu.u.........','..upu.............','.upu..............','.upu..............','upu...............','.u................','..................'],
   fish1:['..................','..................','..................','...........u......','.........uupuuuu..','........uppqqqqqu.','..u....uqwwqqEpqqu','.upu.uuqqqqqqEVuu.','upppuqqqqqqVVVu...','.uuppqqqVVVuuu....','..uppuVVppu.......','.uppu.uuuu........','.upu..............','upu...............','.u................','..................'],
   fish2:['..................','.uu......uuu......','uppu...uupppuu....','.uppuuuqqwwqqquu..','..uppqqqqqqqqEqqu.','..uppqqqqqqqqEpqqu','.uppuuVVVVVVVVVuu.','uppu..uuppuuuuu...','.uu.....uu........','..................'],
   fish3:['..................','.u................','upu...............','.upu..............','.uppu..u.uu.......','..uppuuquppu......','.uuppqqqqwwpuu....','upppuqqqqqqqqqu...','.upu.uVVqqqqqEuu..','..u...uuVVVqqEqqu.','.......uppuVVVpqqu','........uu.uuuVuu.','..............u...','..................','..................','..................'],
   fish4:['..................','.u................','upu...............','.upu..............','.upu..............','..upu.............','.uuppu............','uppppquuuu........','.uppuqqqqpuu......','..uu.uqqqwppu.....','.....uVqqqwqu.....','......uVVqqqqu....','.......upVqqqqu...','........upVVqEuu..','.........uuuVEqqu.','............uVpqu.','.............uVuqu','..............u.u.','..................','..................','..................','..................'],
   shred:['p...q...p','.q.....p.','....p....','q.......q','..p...p..','.q.....p.','p...q...p'],
   splat:['...p....p....','..pqp.ppqp...','.pqqqpqqqqpp.','pqqqwqqqqqqqp','pqqwqqqqqqqpp','.pqqqqqqqqppp','pqqqqqqqqppp.','.pqqpqqpqpp..','..pppqqppqp..','.....pp..p...'],
   box:['.....ooooooooooooooooo.....','....oo...............oo....','....o.................o....','ooooooooooooooooooooooooooo','oqqqqqqqqqqqqqqqqqqqqqqqqqo','oqwwqqqllqqyyyyyqqllqqqwwqo','oqqDDDDqqoooooooooqqDDDDqqo','oqDSSSSDqowwwwwwwoqDSSSSDqo','oDSSDDSSDowDwwwDwoDSSDDSSDo','oDSDEEDSDowwwwwwwoDSDEEDSDo','oDSDEEDSDoooooooooDSDEEDSDo','oDSSDDSSDqqqqqqqqqDSSDDSSDo','oqDSSSSDqpppppppppqDSSSSDqo','opqDDDDqpppppppppppqDDDDqpo','opppppppppppppppppppppppppo','ooooooooooooooooooooooooooo'],
   ntz:['..zzz','..z.z','..z.z','.zz..','zzz..','.z...'],
   ntx:['..xxx','..x.x','..x.x','.xx..','xxx..','.x...'],
   gift:['ooooooooooo','oqqqqlqqqqo','oqwqqlqqqqo','ooooooooooo','.oqwplpqpo.','.oqpplpppo.','.oqpplpppo.','.oqpplpppo.','.ooooooooo.'],
   open:['.ooooooooo.','.oaaaaaaao.','.oqwplpqpo.','.oqpplpppo.','.oqpplpppo.','.oqpplpppo.','.ooooooooo.'],
   lid:['ooooooooooo','oqqqqlqqqqo','oqwqqlqqqqo','ooooooooooo'],
   note:['..ppp','..p.p','..p.p','.pp..','ppp..','.p...']}
 const colors={o:'#a92957',p:'#ff6292',w:'#fffef5',y:'#ffe047',z:'#6556ad',g:'#70953e',r:'#eb3656',l:'#c3e655',b:'#5b2340',q:'#ffa9cc',a:'#7d1f49',e:'#5f8a2c','5':'#7779b3','6':'#e6e9ff','7':'#b9bfea',K:'#94405f',S:'#dcd8e8',E:'#4a2338',V:'#ffdfe9',D:'#6d6285',j:'#9aca48',t:'#f0b878',u:'#d63d7c',x:'#e39a1c',h:'#c6e46a',m:'#a9dcff',n:'#6fb3ea','1':'#8fd0f5','2':'#e4f8ff','3':'#5da3dc','4':'#2f5f96'}
 function stamp(c,pat,x,y){
  const rows=sequences[pat]||pat
  const l=round(x-rows[0].length/2),top=round(y-rows.length/2)
  rows.forEach((line,j)=>{for(let a=0;a<line.length;a++){
   let f=colors[line[a]];if(f){c.fillStyle=f;c.fillRect(l+a,top+j,1,1)}
  }})
 }
 function drawPet(c,n,x,r=1,f=0,h=0,flip=false,shadow=false){
   x=round(x);h=round(h)
   if(shadow){let s=[9,10,11].includes(n)?7:[12,13,14].includes(n)?9:r===1?10:14
    c.fillStyle='#5c3e5426';c.beginPath();c.ellipse(x,0,s,1.45,0,0,Math.PI*2);c.fill()}
   c.save();c.translate(x,-h);if(flip)c.scale(-1,1);c.imageSmoothingEnabled=false
   c.drawImage(sheets[n],44*f,34*r,44,34,-22,-32,44,34);c.restore()
 }
 // Walking is driven by feet planted on the ground. Hops get a distinct airborne phase.
 function stride(c,n,x,end,u,seconds,up=0){
   const m=pets[n].motion,d=Math.abs(end-x),sign=end>x?1:-1
   const bunny=pets[n].species==='bunny'
   const count=max(1,round(d/m.stride))
   const cycles=min(.999999,max(0,u))*count,j=fl(cycles),col=fl((cycles-j)*6)
   const frac=bunny?(j+m.offsetX[col]/m.stride)/count:u
   const pos=x+sign*d*frac
   drawPet(c,n,pos,sign>0?9:8,col,up+m.lift[col])
   return pos
 }
 // Render around (0,0) at the centre of an unobstructed stretch of ground.
 function paint(c,which,cast,t,show=true){
  let [a,b,d]=cast
  t=min(scenes[which].length,max(0,t))
  let positions=[]
  const pet=(n,x,r=1,f=0,h=0,flip=false)=>{positions[cast.indexOf(n)]=round(x);if(show)drawPet(c,n,x,r,f,h,flip)}
  const icon=(p,x,y,back)=>{if(!show)return;if(back)p=sequences[p].map(v=>[...v].reverse().join(''));stamp(c,p,x,-y)}
  // a round bubble of gum
  const ball=R=>Array.from({length:2*R+1},(_,j)=>Array.from({length:2*R+1},(_,i)=>{const d=Math.hypot(i-R,j-R),e=Math.hypot(i-R*.58,j-R*.58);return d>R+.3?'.':d>R-.75?'p':e<R*.24?'w':Math.hypot(i-R*.78,j-R*.78)>R*.98?'p':'q'}).join(''))
  function walk(n,x,end,start,finish,h=0){
   let u=span(t,start,finish)
   positions[cast.indexOf(n)]=show?round(stride(c,n,x,end,u,finish-start,h)):round(x+(end-x)*u)
  }
  const blink=(s)=>t>s&&t<s+.15?3:0
  const reaction=(n,x,r,start)=>pet(n,x,r,min(5,max(0,fl((t-start)/.16))))
  function love(x,y,start,life=1.4){
   let u=(t-start)/life;if(u<0||u>=1)return
   icon(u<.12||u>.84?'small':'heart',x,y+u*11)
   if(u>.14&&u<.55){icon('star',x-8,y+4);icon('star',x+8,y+8)}
  }
  function zzz(x,start,h=21){
    if(t<start)return
    let u=(t-start)%1.65
    if(u<1.43)icon('z',x+u*5,h+u*7)
    if(u>.58)icon('z',x+(u-.58)*4,h+(u-.58)*6)
  }
  const action=(n,start)=>pets[n].actionColumns[fl(max(0,t-start)/.14)%12]
  switch(which){
   case 0: {
    let l=muzzle[a],r=muzzle[b]
    for(let j=0;j<2;j++){
     let n=cast[j],sg=j?1:-1,edge=sg*(j?r:l),x=edge+sg*34,delay=j ? .4 : 0
     if(t<.55+delay)pet(n,x,j?0:2,blink(.23+j*.28))
     else if(t<2.28+delay)walk(n,x,edge+sg*3,.55+delay,2.28+delay)
     else if(t<4.15){
       let gap=3-3*span(t,2.82,3.1)+3*span(t,3.9,4.14)
       pet(n,edge+sg*gap,j?0:2,t>=3.11&&t<3.84?3:0)
     }else if(t<4.65)pet(n,edge+sg*4,j?0:2,0,3*arc(t,4.15,4.65))
     else if(t<5.61)reaction(n,edge+sg*4,10,4.65)
     else pet(n,edge+sg*4,1,blink(5.86+j*.12))
    }
    if(t>=3.07&&t<3.96)icon(['pp'],0,min(noseY[a],noseY[b])+1)
    love(0,max(noseY[a],noseY[b])+9,3.05,1.32)
    break
   }
   case 1:{
    const num=cast.length-1,begin=4+15*(3-num),end=88-13*(3-num)
    const gap=33
    for(let j=0;j<cast.length;j++){
     let n=cast[j],last=j===num,x=begin-j*gap-(j?5:0),y=end-j*gap-(j?5:0)
     let start=.38+j*.34+(last ? .84 : 0),stop=5.13+j*.34+(last?1.15:0)
     if(t<start){
      if(last&&t>.52&&t<1.48)reaction(n,x,11,.52)
      else pet(n,x,t<start-.28&&j?1:2,blink(.13*j))
     }else if(t<stop){
      let h=last&&t>stop-.65?4*arc(t,stop-.65,stop):0
      walk(n,x,y,start,stop,h)
     }else if(!j&&t<7.68)pet(n,y,t<5.45?1:0,blink(6.13))
     else if(last&&t<stop+.8)pet(n,y,4,action(n,stop))
     else if(t>7.72)reaction(n,y,10,7.72)
     else pet(n,y,1,blink(5.85+.23*j))
    }
    break
   }
   case 2:{
    const x=-(bed[a]-2),y=bed[b]-2
    pet(a,x,6,0,0,true);zzz(x-5,.2,22)
    if(t<.8)pet(b,y+48,0,blink(.28))
    else if(t<3.15)walk(b,y+48,y,.8,3.15)
    else if(t<3.68)pet(b,y,0,blink(3.41))
    else if(t<4.55)pet(b,y,7,t>4.1?3:0)
    else{pet(b,y,6);love(0,20,4.49);zzz(y+7,5.47)}
    break
   }
   case 3:{
    const contact=-16-muzzle[b]-muzzle[a]
    if(t<1.14){walk(a,-82,contact,0,1.14);pet(b,-16,0,blink(.36))}
    else if(t<1.62){
     pet(a,contact,2,0,2*arc(t,1.14,1.5));pet(b,-16,0,0,4*arc(t,1.21,1.62))
     icon('mark',-16,36);icon('star',contact+muzzle[a],21)
    }else if(t<3.95){
     if(t<1.9)pet(a,contact,2)
     else walk(a,contact,32,1.9,3.95)
     if(t<3.57)walk(b,-16,74,1.62,3.57)
     else pet(b,74,t<3.79?1:0)
    }else if(t<4.44){
     pet(a,32,2,0,4*arc(t,3.95,4.4));pet(b,74,0)
     icon('mark',32,36)
    }else if(t<6.72){
     if(t<6.4)walk(a,32,-72,4.44,6.4)
     else pet(a,-72,t<6.57?1:2)
     if(t<4.8)pet(b,74,0)
     else walk(b,74,-26,4.8,6.72)
    }else{pet(a,-72,1,blink(7));pet(b,-26,1,blink(6.91));love(-49,23,6.65,.65)}
    break
   }
   case 4:{
    if(t<1.24)walk(a,-42,-15,0,1.24)
    else if(t<2.5)pet(a,-15,4,action(a,1.24))
    else pet(a,-15,1,t<3?0:blink(3.82))
    if(t<1.45)pet(b,27,0,blink(.42))
    else if(t<2.45)walk(b,27,15,1.45,2.45)
    else if(t<3.48)pet(b,15,1,0,2*arc(t,3.16,3.48))
    else if(t<5.52)pet(b,15,4,action(b,3.48))
    else pet(b,15,1,blink(5.88))
    if(t>=2.5&&t<3.48)icon('berry',between(t,2.5,3.48,-15,15),8+13*arc(t,2.5,3.48))
    if(t>4.08&&t<5.14)icon('note',-6,24+(t-4)*5)
    love(0,23,5.39)
    break
   }
   case 5:{
    const x=-14,y=b===7?14:12
    if(t<1.85)walk(a,-55,x,0,1.85)
    else if(t<2.18)pet(a,x,2)
    else if(t<5.68){
     let k=(t-2.18)%.86,h=arc(k,.07,.67)
     pet(a,x+2*h,5,0)

    }else pet(a,x,1,blink(6.55),0,true)
    if(t<1.21)pet(b,y,1,blink(.7))
    else if(t<2)pet(b,y,0)
    else if(t<5.74)pet(b,y,6)
    else reaction(b,y,15,5.74)
    if(t>=2.18&&t<5.68){let u=(t-2.18)%.86,h=arc(u,.07,.67);if(h>.15)icon(h>.62?['pp.','prp','.pp']:['pp','pp'],x+11+3*h,13-2*h)}
    if(t>3&&t<5.7)icon('small',y+6,21+((t-3)%1.35)*6)
    break
   }
   case 6:{
    for(let j=0;j<cast.length;j++){
     let n=cast[j],x=(j-(cast.length-1)/2)*44,u=t-.46-j*1.37
     const mouth={cat:[-3,14],bunny:[-1,11],hamster:[-1,9],lamb:[-1,13],dog:[-1,16],fox:[-1,15]}[pets[n].species]
     if(u<0)pet(n,x,1,blink(.19+j*.53))
     else if(u<1.7){
      let h=round(2*arc(u,.1,1.48));pet(n,x,1,u>.23?3:0,h)
      if(u>.29&&u<1.38){
       let w=u>.5&&u<1.17
       icon(w?['.oo.','oooo','oooo','.pp.']:['oo','pp'],x+mouth[0]+.5,mouth[1]+h)
      }
     }else if(u<2.32)pet(n,x,7,3)
     else {pet(n,x,6);zzz(x+6,t-u+2.6,20)}
    }
    break
   }
   case 7:{
    const end=-36,hx=end-(pets[a].species==='cat'?2:0),up=headUp[a]+3
    if(t<.7)pet(a,0,1,blink(.3))
    else if(t<1.65)pet(a,0,2)
    else if(t<2.15)pet(a,0,1)
    else if(t<2.75)pet(a,0,0)
    else if(t<4.6)walk(a,0,end,2.75,4.6)
    else if(t<5.75)pet(a,end,0,0,6*arc(t,4.75,5.15)+6*arc(t,5.25,5.65))
    else if(t<9.1)pet(a,end,1,blink(6.1)||blink(7.55)||(t>8.75?3:0))
    else if(t<9.4)pet(a,end,1,3,3*arc(t,9.1,9.4))
    else if(t<10.35)reaction(a,end,13,9.4)
    else if(t<11.4)reaction(a,end,10,10.35)
    else pet(a,end,1,blink(11.7))
    // the butterfly's route: time, x, height
    const path=[[0,96,38],[.9,38,34],[1.6,12,41],[2.3,-22,36],[3.2,-40,31],[4.6,-68,30],[5.0,-63,37],[5.5,-72,40],[6.1,-54,43],[6.7,hx,up],[9.12,hx,up],[9.45,-24,up+11],[10.2,-46,43],[11,-14,41],[12.2,72,45]]
    let k=1;while(k<path.length-1&&t>path[k][0])k++
    const p=path[k-1],q=path[k],u=span(t,p[0],q[0]),e=u*u*(3-2*u),still=t>=6.7&&t<9.12
    const x=p[1]+(q[1]-p[1])*e,y=p[2]+(q[2]-p[2])*e+(still?0:1.6*Math.sin(t*9)*min(1,Math.abs(t-6.7)*3))
    icon(still?(t<6.85||t%1.2<.25?'sit1':'sit0'):['fly0','fly1','sit1','fly1'][fl(t/.075)%4],x,min(y,45))
    if(t>10.5)love(end,up+6,10.5,1.4)
    break
   }
   case 8:{
    const sleep=34,start=-60,m=mouth[a],grow=start+m[0],leave=sleep-30,stop=leave-m[0],mid=round((start+stop)/2),back=stop-24
    if(t<.45)pet(b,sleep,1)
    else if(t<1.4)reaction(b,sleep,12,.45)
    else if(t<1.9)pet(b,sleep,7,t>1.65?3:0)
    else if(t<4.55)pet(b,sleep,6)
    else if(t<5.35)pet(b,sleep,7,3)
    else if(t<9.1)pet(b,sleep,6)
    else if(t<10.3)pet(b,sleep,7,t<9.35||(t>9.55&&t<9.7)?3:0)
    else if(t<11.2)reaction(b,sleep,13,10.3)
    else if(t<12.3)reaction(b,sleep,15,11.2)
    else pet(b,sleep,0,0)
    if(t>=1.9&&t<4.5)zzz(sleep-6,2.1,20)
    if(t>=5.7&&t<9.1)zzz(sleep-6,5.7,20)
    if(t<1.75)pet(a,start,1,blink(.8))
    else if(t<2.9)pet(a,start,2,0,2*arc(t,2.3,2.7))
    else if(t<4.6)walk(a,start,mid,2.9,4.6)
    else if(t<5.6)pet(a,mid,2,blink(5))
    else if(t<7.3)walk(a,mid,stop,5.6,7.3)
    else if(t<7.85)pet(a,stop,2)
    else if(t<9)walk(a,stop,back,7.85,9)
    else if(t<9.4)pet(a,back,2)
    else if(t<11.35)pet(a,back,t<10.4?1:2,blink(9.9))
    else if(t<12.4)reaction(a,back,10,11.35)
    else pet(a,back,1)
    const ax=positions[0]
    if(t>1&&t<2.45)icon('gift',grow,4.5+(t<1.55?9*(1-span(t,1,1.3))+3*arc(t,1.3,1.55):0))
    if(t>1.3&&t<1.8){icon('star',grow-9,12);icon('star',grow+9,15)}
    if(t>=2.45&&t<7.4)icon('gift',ax+m[0],between(t,2.45,2.7,4.5,m[1]))
    if(t>=7.4&&t<11.1)icon('gift',leave,between(t,7.4,7.65,m[1],4.5))
    if(t>=11.1&&t<13.05){
     let u=t-11.1
     icon('open',leave,3.5)
     if(u<.55)icon('lid',leave+round(-9*u/.55),9+13*arc(u,0,.55)*1+(u>.4?-6:0))
     else icon('lid',leave-11,2)
    }
    if(t>=13.05&&t<13.35){icon('star',leave-4,5);icon('star',leave+4,9)}
    love(leave,14,11.2,1.5);if(t>11.5&&t<12.6){let u=t-11.5;icon('small',leave-8-3*u,12+13*u);icon('small',leave+8+3*u,10+14*u)}
    break
   }
   case 9:{
    // everyone hops across, one after the other
    const pads=[-38,0,38],two=cast.length>1,stops=[...pads],rise=j=>3*span(t,.3+j*.2,.8+j*.2)*(1-span(t,7.3+j*.15,7.8+j*.15))
    let press=[0,0,0]
    const plan=cast.map((n,j)=>({n,x:[j?-104:-76,...stops,j||!two?76:104],go:1.3+j*1.5}))
    const now=plan.map(({n,x,go})=>{
     let u=(t-go)/.95,k=fl(u),v=(u-k)/.52
     if(u<0)return {n,x:x[0],h:0,f:0,r:t>.75?2:1}
     if(k>3)return {n,x:x[4],h:0,r:t<8?1:10,s:8}
     let on=i=>i>0&&i<4?i-1:-1
     if(v<1){let hop=Math.sin(Math.PI*v);return {n,x:x[k]+(x[k+1]-x[k])*v,h:15*hop+(on(k)>=0?3*(1-v):0)+(on(k+1)>=0?3*v:0),f:min(5,fl(v*6)),r:9}}
     if(on(k+1)>=0){press[on(k+1)]=v<1.35?1:0;return {n,x:x[k+1],h:3-press[on(k+1)],r:2,splash:v<1.4,b:v>1.55&&v<1.75}}
     return {n,x:x[k+1],h:0,r:k===3?1:2}
    })
    pads.forEach((x,j)=>{let q=rise(j);if(q>.3)icon('pad',x,q-1.5-press[j])})
    now.forEach(q=>{
     if(q.r===10)reaction(q.n,q.x,10,q.s);else pet(q.n,q.x,q.r,q.b?3:q.f||0,q.h)
     if(q.splash)icon('drops',q.x,7)
    })
    if(two)love(90,28,8.1,1.2)
    break
   }
   case 10:{
    const l=cast.length>1?-32:0,q=34,hop=t>5.55&&t<6.15?9*arc(t,5.55,6.15):0
    const top=n=>headUp[n]
    if(t<1)pet(a,l,1,blink(.4))
    else if(t<2)pet(a,l,0)
    else if(t<3.6)pet(a,l,1,blink(2.9))
    else if(t<4.55)reaction(a,l,13,3.6)
    else if(t<6.3)pet(a,l,cast.length>1?2:1,blink(5.2))
    else if(t<7.3)reaction(a,l,10,6.3)
    else pet(a,l,1,blink(8.1))
    if(b!=null){
     if(t<1.4)pet(b,q,1)
     else if(t<3.7)pet(b,q,0,blink(2.5))
     else if(t<4.4)pet(b,q,0)
     else if(t<5.5)pet(b,q,1,blink(4.9))
     else if(t<6.3)pet(b,q,1,0,hop)
     else if(t<7.4)reaction(b,q,10,6.3)
     else pet(b,q,1,blink(8.6))
    }
    // size, start, speed, height, wobble
    ;[[2,-104,17,30,0],[3,-118,15,38,2],[2,-134,20,42,4],[1,-140,24,41,5],[3,-150,19,34,2.5],[1,-60,16,43,1.7]].forEach(([z,x,v,y,w])=>{
     icon('b'+z,x+v*t,min(44,y+3*Math.sin(t*1.7+w)))
    })
    const burst=(x,y,at,z)=>{if(t<at)return false;if(t<at+.22)icon('pop',x,y);return true}
    if(t<3.55)icon('b3',l+30*(1-span(t,0,3.5))+4*Math.sin(t*2)*(1-span(t,2.8,3.5)),between(t,0,3.5,44,top(a)+4))
    else burst(l,top(a)+4,3.55)
    if(b!=null){const y=min(43,top(b)+15);if(t<5.85)icon('b2',q-34*(1-span(t,2,5.4)),y+2*Math.sin(t*2.4)*(1-span(t,5,5.6)));else burst(q,y,5.85)}
    break
   }
   case 11:{
    const l=cast.length>1?-22:0,q=24,cat=pets[a].species==='cat'?-2:0,up=headUp[a]
    if(t<1.2)pet(a,l,1,blink(.5))
    else if(t<2)pet(a,l,2)
    else if(t<4)pet(a,l,1,blink(3))
    else if(t<4.3)pet(a,l,1,3)
    else if(t<6.7)pet(a,l,1,blink(5.2)||blink(6))
    else if(t<7.3)pet(a,l,1,3,3*arc(t,6.7,7)+3*arc(t,7,7.3))
    else if(t<8.3)reaction(a,l,10,7.3)
    else pet(a,l,1,blink(9))
    if(b!=null){
     if(t<1.6)pet(b,q,1,blink(1))
     else if(t<2.6)pet(b,q,0)
     else if(t<4.4)pet(b,q,1,blink(3.5))
     else if(t<5.1)pet(b,q,0)
     else if(t<6.1)reaction(b,q,10,5.1)
     else if(t<7.4)pet(b,q,0)
     else pet(b,q,1,blink(8.4))
     love((l+q)/2,24,7.4,1.3)
    }
    const kinds=['pt0','pt1','pt2','pt1']
    for(let k=0;k<17;k++){
     const s0=(k*.43)%6.4,fall=3.4+(k%4)*.35,v=(t-s0)/fall
     const x=((k*47)%178)-89+7*Math.sin(t*1.8+k)*(1-span(v,.85,1))
     if(v<=0||(v>1&&t>s0+fall+1.4))continue
     icon(v>1?'pt2':kinds[(fl(t*3)+k)%4],x-6*min(1,v),max(1.5,49-48*v))
    }
    // the one that lands on somebody
    if(t>1.2){
     if(t<4)icon(kinds[fl(t*3)%4],l+cat+13*Math.sin((4-t)*2)*(4-t)/2.8,between(t,1.2,4,50,up+1))
     else if(t<6.75)icon('pt2',l+cat,up+1)
     else if(t<8.6)icon(t<7.9?kinds[fl(t*4)%4]:'pt2',l+cat+between(t,6.75,7.9,0,-19),t<7.05?up+1+6*arc(t,6.75,7.35):max(1.5,between(t,7.05,7.9,up+6,1.5)))
    }
    break
   }
   case 12:{
    const solo=b==null,l=-22,q=24
    if(t<1.1)pet(a,-60,1,blink(.4))
    else if(t<1.7)pet(a,-60,2)
    else if(t<2.75)walk(a,-60,l,1.7,2.75)
    else if(t<4.7)pet(a,l,1,t>3.3?(fl(t*4)%2?3:0):0,t>3.3?fl(t*8)%2:0)
    else if(t<6.3&&!solo)pet(a,l,1,blink(5.2))
    else if(t<8.1)pet(a,l,1,fl(t*4)%2?3:0,fl(t*8)%2)
    else if(t<9.1)reaction(a,l,15,8.1)
    else pet(a,l,1,blink(9.5))
    if(!solo){
     if(t<1.2)pet(b,60,1,blink(.8))
     else if(t<1.8)pet(b,60,0)
     else if(t<3.15)walk(b,60,q,1.8,3.15)
     else if(t<3.6)pet(b,q,0)
     else if(t<5)reaction(b,q,14,3.6)
     else if(t<5.5)pet(b,q,0)
     else if(t<6.3)pet(b,q,1)
     else if(t<8.1)pet(b,q,1,fl(t*4+.5)%2?3:0,fl(t*8+1)%2)
     else if(t<9.1)reaction(b,q,15,8.1)
     else pet(b,q,1,blink(9.6))
    }
    const y=9,hold=n=>pets[n].species==='cat'?-3:-1
    if(t<.95)icon('ck0',-4,between(t*t,.09,.9,54,4.5))
    else if(t<1.5)icon('ck0',-4,4.5+(t<1.27?6*arc(t,.95,1.27):2*arc(t,1.27,1.45)))
    else if(t<2.8)icon('ck0',-4,4.5)
    else if(t<4)icon('ck0',between(t,2.8,3.05,-4,l+hold(a)),between(t,2.8,3.05,4.5,y))
    else if(t<7.2)icon(solo&&t>5.6||t>5.2?'ck2':'ck1',l+hold(a),y)
    if(!solo&&t>5.2&&t<7.4)icon('ck2',between(t,5.2,6,l+hold(a),q+hold(b)),y+13*arc(t,5.2,6))
    if(t>1.1&&t<1.65)icon('mark',-60,34)
    if((t>3.3&&t<4.7)||(t>6.3&&t<7.4)){let u=(t*2.6)%1;icon(['o'],l-5-3*u,6-5*u);icon(['p'],l+5+2*u,6-5*u);if(!solo&&t>6.3){icon(['o'],q-5-3*u,6-5*u);icon(['p'],q+4+2*u,6-5*u)}}
    if(!solo)love(0,24,8.1,1.3)
    break
   }
   case 13:{
    if(b==null){
     const cx=t<1.8?between(t,.3,1.8,-110,0):t<7?0:between(t,7,9.2,0,120),cy=headUp[a]+22+Math.sin(t*2.2)
     if(t<1.9)pet(a,0,1,blink(.9))
     else if(t<2.9)reaction(a,0,13,1.9)
     else if(t<4.4)reaction(a,0,14,2.9)
     else if(t<7.2)pet(a,0,1,t>4.9&&t<6.6?3:0)
     else if(t<8)pet(a,0,1,3,0,fl(t/.075)%2>0)
     else if(t<9.3)reaction(a,0,10,8)
     else pet(a,0,1,blink(9.8))
     if(t>1.7&&t<7)for(let k=0;k<11;k++){
      const s0=1.7+k*.09,v=((t-s0)%1)/.62;if(t<s0||v>1||t-v*.62>6.4)continue
      icon(['m','n','n'],cx-13+(k*11)%27,cy-8-(cy-9)*v)
     }
     if(t>2.6&&t<7.2)for(let k=0;k<3;k++)icon(['n','m'],-7+k*7,20-((t*13+k*7)%19))
     if(t>7.2&&t<8)for(let k=0;k<6;k++){const u=(t-7.2)/.8;icon(['m','n'],(k-2.5)*13*u,16+20*u*(1-u)-14*u*u)}
     if(t>8)icon('sun',4,headUp[a]+16+5*span(t,8,8.6)+(t>11.7?6*span(t,11.7,12.1):0))
     icon('cloud',cx,cy)
     break
    }
    const l=-32,far=60,m=grip[b],near=l+17+m[0],full=[27,30,30,25,25,25,30,20,30,21,21,21,24,23,23,29,29,27,27,27,25,25,30,29,27,25],top=max(full[a],full[b])+8,cy=full[a]+16+(top-full[a])*span(t,5,5.9)
    const cx=t<1.8?between(t,.3,1.8,-128,l):t<8.6?l+between(t,5.6,6.4,0,10):between(t,8.6,10.6,l+10,150)
    const bx=t<4.2?far:near+(far-near)*(1-span(t,4.2,5.9)),dx=t<3.9?far:bx-m[0]
    const dy=t<3.5?-6+11*span(t,2.9,3.3):t<4?between(t,3.5,4,5,top)+6*arc(t,3.5,4):top,held=t>=3.9&&t<9.7
    if(t>8.7&&t<12.1)icon('sun',l+17,46+5*span(t,8.7,9.3)+(t>11.7?6*span(t,11.7,12.1):0))
    // rain, stopped by the lily pad
    if(t>1.7&&t<8.8)for(let k=0;k<13;k++){
     const s0=1.7+k*.077,v=((t-s0)%1)/.62;if(t<s0||v>1||t-v*.62>8.2)continue
     const x=cx-13+(k*11)%27,floor=held&&Math.abs(x-dx)<24?dy+4-6*((x-dx)/24)**2:1,y=cy-8-(cy-8)*v
     if(y>floor)icon(['m','n','n'],x,y);else if(y>floor-7){icon(['n'],x-2,floor+1);icon(['n'],x+2,floor+2)}
    }
    // drawn first, so the stem sits behind their head
    if(t>2.9&&t<9.7){
     if(held){const n=round(dy-m[1]);for(let k=0;k<n;k++)icon(['e'],dx,m[1]+k)}
     icon(t<3.55?'pad':'dome',dx,dy)
    }
    if(t<1.1)pet(a,l,1,blink(.5))
    else if(t<1.9)pet(a,l,1)
    else if(t<2.9)reaction(a,l,13,1.9)
    else if(t<5.9)reaction(a,l,14,2.9)
    else if(t<6.4)pet(a,l,1)
    else if(t<7.4)reaction(a,l,10,6.4)
    else if(t<10)pet(a,l,1,blink(8)||blink(9.3))
    else if(t<11.2)reaction(a,l,15,10)
    else pet(a,l,1)
    if(t<2.3)pet(b,far,1,blink(1.3))
    else if(t<4.2)pet(b,far,0,blink(2.8))
    else if(t<5.9)walk(b,far,near,4.2,5.9)
    else if(t<9.9)pet(b,near,0,blink(7)||blink(8.7))
    else if(t<11.1)reaction(b,near,10,9.9)
    else pet(b,near,1)
    if(t>2.35&&t<2.95)icon('mark',far,headUp[b]+9)
    if(t>=9.7&&t<10.05){icon('star',dx-14,dy);icon('star',dx,dy+5);icon('star',dx+14,dy)}
    if(t>2.9&&t<6)for(let k=0;k<3;k++)icon(['n','m'],l-7+k*7,20-((t*13+k*7)%19))
    icon('cloud',cx,cy+Math.sin(t*2.2))
    love((l+near)/2,headUp[a]+5,10.1,1.4)
    break
   }
   case 14:{
    const n=cast.length,mid=(n-1)/2,end=j=>-18+(j-mid)*25,from=j=>-18+(j-mid)*52,cam=68,oops=1
    const cy=t<.75?between(t*t,.09,.5625,80,8):8+(t<1.05?4*arc(t,.75,1.05):0)
    cast.forEach((v,j)=>{
     const x0=from(j),x=end(j),still=Math.abs(x-x0)<2
     if(t<1.1)pet(v,x0,1,blink(.35+j*.2))
     else if(t<1.7)pet(v,x0,2)
     else if(t<2.7&&!still)walk(v,x0,x,1.7,2.7)
     else if(t<4.75)pet(v,x,1,j===oops&&t>4.62?3:blink(3.1+j*.4))
     else if(t<5.25)pet(v,x,1,j===oops?3:0)
     else if(t<6.4)pet(v,x,1,blink(5.8+j*.1))
     else if(t<8.9&&j===oops)reaction(v,x,t<7.4?13:14,t<7.4?6.4:7.4)
     else if(t<7.6)reaction(v,x,10,6.4+j*.1)
     else if(t<8.9)pet(v,x,j<oops?2:0,blink(8.2))
     else if(t<10.3)reaction(v,x,15,8.9+j*.08)
     else pet(v,x,1,blink(11))
    })
    if(t>.3&&t<11.3)icon('cam',cam,cy)
    if(t>2.8&&t<4.6){const k=fl((t-2.8)/.6),u=(t-2.8)/.6-k;if(u<.75)icon('n'+(3-k),cam,24+2*span(u,0,.2))}
    if(t>4.7&&t<4.98){icon('burst',cam+4,15);if(show){const v=1-span(t,4.78,4.98),q=c.createRadialGradient(cam,-12,4,cam,-12,110);q.addColorStop(0,'rgba(255,254,245,'+v+')');q.addColorStop(1,'rgba(255,254,245,0)');c.fillStyle=q;c.fillRect(cam-110,-90,220,90)}}
    if(t>5.25&&t<6.2){const u=span(t,5.25,6.2);icon('snap',cam+(-18-cam)*u,20+42*u+10*arc(u,0,1))}
    if(t>=6.2&&t<11.2&&show){
     const w=25*n+8,h=42,x=round(-18-w/2),y=-round(82+Math.sin(t*1.8))
     c.fillStyle=colors.K;c.fillRect(x-1,y,w+2,h);c.fillRect(x,y-1,w,h+2)
     c.fillStyle='#fffef5';c.fillRect(x,y,w,h)
     c.save();c.beginPath();c.rect(x+4,y+4,w-8,h-12);c.clip()
     c.fillStyle='#ffecf3';c.fillRect(x,y,w,h)
     c.fillStyle='#c3e655';c.fillRect(x,y+h-14,w,8)
     c.translate(0,y+h-9);cast.forEach((v,j)=>drawPet(c,v,end(j)+(pets[v].species==='cat'?1:0),j===oops?1:j?10:15,j===oops?3:j?3:4,j===oops?0:0))
     c.restore()
     ;['dq','d0','d5'].forEach((d,k)=>icon(d,x+w-17+[0,3.5,7.5][k],-(y+h-4)))
    }
    if((t>6.2&&t<6.5)||(t>11.2&&t<11.5)){icon('star',-54,78);icon('star',20,72);icon('star',-18,48)}
    break
   }
   case 15:{
    const l=-34,q=38,wide=span(t,.4,1)*(1-span(t,10.1,10.7)),shake=(n,x)=>pet(n,x,1,3,0,fl(t/.075)%2>0)
    const spray=(x,y,at,dirs,reach,up,life=.75)=>{const u=(t-at)/life;if(u>0&&u<1)dirs.forEach((d,k)=>icon(k%3?['m','n']:['.m.','mwn','nnn'],x+d*reach*u,y+up*(.6+.4*((k*5)%3)/2)*4*u*(1-u)-y*u*u))}
    const all=[-1,-.72,-.5,-.25,.15,.4,.65,.9]
    if(wide>0){const w=3+2*round(17*wide);icon(sequences.pud.map(v=>Array.from({length:w},(_,i)=>v[fl(i*37/w)]).join('')),0,3)}
    if(t>2.3&&t<3.5){const u=(t*1.6)%1;icon(['2'.repeat(3+2*round(6*u))],2,3);if(t>2.7)icon('b1',5,4+5*((t*1.5)%1))}
    // the fish
    const u=(t-3.5)/1.15
    if(u>0&&u<1)icon('fish'+min(4,fl(u*5)),-9+22*u,-9+4*62*u*(1-u))
    const v=(t-8.2)/.95;if(v>0&&v<1)icon('fish'+min(4,fl(v*5)),11-16*v,-6+4*34*v*(1-v),true)
    if(t<1.2)pet(a,l-22,1,blink(.5))
    else if(t<1.6)pet(a,l-22,2)
    else if(t<2.5)walk(a,l-22,l,1.6,2.5)
    else if(t<3.55)pet(a,l,2,blink(2.9))
    else if(t<4.75)reaction(a,l,13,3.55)
    else if(t<5.7)pet(a,l,1,3)
    else if(t<6.4)shake(a,l)
    else if(t<7.9)pet(a,l,1,blink(7.2))
    else if(t<9)reaction(a,l,10,7.9)
    else pet(a,l,1,blink(9.6))
    if(b!=null){
     if(t<1.8)pet(b,q,1,blink(1))
     else if(t<3.6)pet(b,q,0,blink(2.6))
     else if(t<4.7)reaction(b,q,10,3.6)
     else if(t<6)pet(b,q,1,blink(5.2))
     else if(t<6.9)reaction(b,q,13,6)
     else if(t<7.5)shake(b,q)
     else if(t<8)pet(b,q,1)
     else if(t<9.1)reaction(b,q,10,8)
     else pet(b,q,1,blink(9.8))
    }
    spray(-8,3,3.5,all,30,26);spray(13,3,4.6,all,34,30);spray(9,3,8.2,all,18,14,.55);spray(-4,3,9.1,all,18,14,.55);spray(-10,8,4.62,[-1,-.85,-.7,-.55],26,22,.6)
    if(t>4.75&&t<5.75)for(let k=0;k<4;k++)icon(['n','m'],l-8+k*5,21-((t*15+k*6)%20))
    for(let k=0;k<4;k++){spray(l,16,5.7+k*.16,k%2?all:[-.9,-.4,.5,1],k===3?78:40,12,.6);if(b!=null)spray(q,16,6.9+k*.14,all,30,12,.5)}
    love(3,32,8.7,1.2)
    break
   }
   case 16:{
    const l=b==null?0:-18,q=20,safe=40,ny=noseUp[a],mx=l+(pets[a].species==='cat'?-3:-1)
    // breath in, breath out: it grows a little more each time
    const steps=[[1.2,1],[1.5,2],[1.8,3],[2.1,4],[2.5,3],[2.75,5],[3.05,6],[3.5,5],[3.75,7],[4.1,8],[4.5,7],[4.75,9],[5,11],[5.2,12],[5.35,13]]
    let R=0;for(const [at,v] of steps)if(t>=at)R=v
    const shake=t>5.05&&t<5.6?(fl(t*24)%2?.6:-.6):0
    if(t<1.2)pet(a,l,1,fl(t*5)%2?3:0,fl(t*5)%2)
    else if(t<5.6)pet(a,l,1,R>8?0:blink(2.3)||blink(3.6))
    else if(t<7.3)pet(a,l,1,3,t<5.9?2*arc(t,5.6,5.9):0)
    else if(t<7.9)pet(a,l,1,3,0,fl(t/.075)%2>0)
    else if(t<8.4)pet(a,l,1)
    else if(t<9.5)reaction(a,l,10,8.4)
    else pet(a,l,1,blink(9.8))
    if(b!=null){
     if(t<1.6)pet(b,q,1,blink(.9))
     else if(t<3.8)pet(b,q,0,blink(2.6))
     else if(t<4.5)walk(b,q,safe,3.8,4.5)
     else if(t<5.6)pet(b,safe,0,blink(5.1))
     else if(t<6.4)reaction(b,safe,13,5.6)
     else if(t<7.9)reaction(b,safe,10,6.4+(t>7.15?.75:0))
     else if(t<8.4)pet(b,safe,1)
     else if(t<9.5)reaction(b,safe,15,8.4)
     else pet(b,safe,1,blink(9.7))
    }
    if(R&&t<5.6)icon(ball(R),mx+shake,ny-1-(R>6?(R-6)*.25:0))
    if(t>=5.6&&t<5.85){icon('shred',mx,ny+6);icon('shred',mx-11,ny-3);icon('shred',mx+11,ny-3)}
    if(t>=5.6&&t<7.3)icon('splat',mx,ny)
    if(t>=7.3&&t<8){const u=(t-7.3)/.7;[-1,-.6,.55,1].forEach((d,k)=>icon(k%2?['pq','qp']:['.p.','pqp','.p.'],mx+d*34*u,ny+18*u*(1-u)*1.6-ny*u*u))}
    break
   }
   case 17:{
    const n=cast.length,at=n===3?[-40,38,82]:n>1?[-36,36]:[-36],beat=.46,go=2.2,end=9.2
    const m=(t-go)/beat,k=fl(m),u=m-k,on=t>=go&&t<end,box=t<.8?between(t*t,.09,.64,96,8.5):8.5+(t<1.08?4*arc(t,.8,1.08):0)+(on&&u<.4?1:0)
    if(t>.3&&t<10.2)icon('box',0,box)
    if(t>=10.2&&t<10.5){icon('star',-9,6);icon('star',0,13);icon('star',9,6)}
    cast.forEach((v,j)=>{
     const x=at[j],turn=(k+j)%2,hop=(H,wait=0)=>H*Math.sin(Math.PI*min(1,max(0,u-wait)/.75))
     if(t<1)pet(v,x,1,blink(.4+j*.2))
     else if(t<go)pet(v,x,x<0?2:0,blink(1.7))
     else if(!on){if(t<end+1)reaction(v,x,10,end);else pet(v,x,1,blink(10.6+j*.1))}
     else if(k<4)pet(v,x,1,turn?3:0,hop(3))
     else if(k<8)pet(v,x+(turn?-4:4)*min(1,u*2.5),turn?0:2,0,hop(2))
     else if(k<12)pet(v,x,1,3,k%n===j?hop(13):hop(2))
     else pet(v,x,10,2+(k+j)%2*2,hop(6),false)
    })
    if(t>1.5&&t<end+.4)for(let i=0;i<17;i++){
     const s0=1.5+i*.46,v=(t-s0)/1.9;if(v<=0||v>=1)continue
     const side=i%2?1:-1;icon(['note','ntz','ntx'][i%3],side*(10+13*v)+3*Math.sin(t*4+i),14+(i%3)*2+44*v)
    }
    break
   }
  }
  return positions
 }
 // AUTONOMY
 // Optional director. The caller owns positions, clock, animation loop and removal.
 // Coordinates in sprite pixels. Pass one occupied surface at a time.
 function director({random=Math.random,wait=[23,46],rest=58}={}){
  let active=null,next=null,visit=0,played=0
  const seen=new Map()
  const cooldown=new Map()
  // how far each scene spreads from its middle: alone, with a friend, with more
  const reach=(which,n)=>{const [one,two,all]=[[76],[113],[91],[106],[67],[79],[71],[60],[82],[96,120],[24,56],[26,48],[80],[24,80],[80,80,90],[76],[26,60],[58,58,102]][which];return n===1||two==null?one:n===2||all==null?two:all}
  const soon=(now)=>now+wait[0]+random()*(wait[1]-wait[0])
  function cancel(now=0){active=null;next=soon(now)}
  function tick(now,actors,width,enabled=true){
   if(!enabled){cancel(now);return null}
   const lookup=new Map(actors.map(a=>[a.id,a]))
   if(active&&active.members.some(m=>!lookup.get(m.id)||lookup.get(m.id).busy||lookup.get(m.id).n!==m.n)){cancel(now);return null}
   if(active&&width!==active.width){cancel(now);return null}
   if(next==null)next=soon(now)
   if(!active&&now>=next){
    next=now+3
    const available=actors.filter(a=>!a.busy&&now>=(cooldown.get(a.id)??0)&&pets[a.n])
    if(!available.length)return null
    const choices=[]
    function offer(which,members,weight=1){
     const cast=members.map(m=>m.n)
     if(new Set(cast).size!==cast.length)return
     const start=paint(null,which,cast,0,false)
     const range=reach(which,cast.length)
     if(width<range*2)return
     let best=Infinity,mid,dir
     // the photo has numbers in it, so it is never mirrored
     for(const sign of which===14?[1]:[-1,1]){
      const avg=members.reduce((sum,m,j)=>sum+m.x-sign*start[j],0)/members.length
      const base=round(max(range,min(width-range,avg)))
      const dist=members.map((m,j)=>Math.abs(base+sign*start[j]-m.x))
      const cost=dist.reduce((s,d)=>s+d,0)
      if(max(...dist)<=81&&cost<best){best=cost;mid=base;dir=sign}
     }
     if(mid==null)return
     // Other pets keep their own state. Never recruit a pet that is being picked up.
     choices.push({which,cast,dir,mid,zone:[mid-range,mid+range],start,members,score:weight/(1+best/90)})
    }
    const sample=available.map(m=>[random(),m]).sort((a,b)=>a[0]-b[0]).slice(0,12).map(x=>x[1])
    const kind=m=>pets[m.n].species
    const ducks=available.filter(m=>kind(m)==='duckling')
    const canYawn=m=>['dog','cat','bunny','lamb','fox','hamster'].includes(kind(m))
    for(let a of sample){
     if(actors.length===1||now>=visit)offer(7,[a])
     if(actors.length===1)[9,10,11,12,13,15,16,17].forEach(which=>offer(which,[a]))
     if(kind(a)!=='duckling'&&ducks.length){
      let line=[...ducks].sort((b,c)=>Math.abs(b.x-a.x)-Math.abs(c.x-a.x))
      for(let k=min(3,line.length);k>=1;k--)offer(1,[a,...line.slice(0,k)],k*k)
     }
     for(let b of sample){
      if(a.n===b.n)continue
      let pair=[a,b],ka=kind(a),kb=kind(b)
      if(noseY[a.n]&&noseY[b.n]&&Math.abs(noseY[a.n]-noseY[b.n])<=1)offer(0,pair)
      if(a.n<b.n)offer(2,pair,[4,7,18,24].some(n=>n===a.n||n===b.n)?2:1)
      if(Math.abs(muzzle[a.n]-muzzle[b.n])<4&&ka!=='duckling'&&kb!=='duckling')offer(3,pair,[5,8,17,21].includes(a.n)?2:1)
      if(ka==='hamster'&&kb==='hamster')offer(4,pair)
      if(ka==='cat'&&a.n!==25&&(kb==='duckling'||kb==='hamster'||b.n===7))offer(5,pair)
      if(canYawn(a)&&canYawn(b)){
       const third=sample.find(v=>v!==a&&v!==b&&canYawn(v)&&Math.abs(v.x-b.x)<86)
       offer(6,third?[a,b,third]:pair,a.n===7?2:1)
      }
      ;[8,9,10,11,12,13,15,16].forEach(which=>offer(which,pair))
      const more=sample.filter(v=>v!==a&&v!==b).sort((v,w)=>Math.abs(v.x-b.x)-Math.abs(w.x-b.x))[0]
      ;[14,17].forEach(which=>{
       const inOrder=list=>[...list].sort((v,w)=>v.x-w.x)
       if(a.n<b.n)offer(which,inOrder(pair))
       if(more&&a.n<b.n)offer(which,inOrder([a,b,more]),3)
      })
     }
    }
    if(!choices.length)return null
    // First pick a scene, favouring the ones not seen for a while, then who is in it
    const pick=(list,weigh)=>{let roll=random()*list.reduce((s,q)=>s+weigh(q),0);return list.find(q=>(roll-=weigh(q))<=0)||list[0]}
    const kinds=[...new Set(choices.map(q=>q.which))]
    const which=pick(kinds,k=>seen.has(k)?max(.01,min(1,(played-seen.get(k))/9)**3):1)
    const job=pick(choices.filter(q=>q.which===which),q=>q.score)
    seen.set(which,played++)
    // with friends around, the butterfly waits so they have time to find each other
    if(which===7)visit=now+130+random()*60
    let from=job.members.map(m=>m.x)
    const entry=from.map((x,j)=>Math.abs(job.mid+job.dir*job.start[j]-x)/25)
    active={...job,width,from,entry,began:now,lead:max(...entry)}
   }
   if(!active)return null
   let {which,cast,mid,dir,from,entry,began,lead,members}=active
   const elapsed=now-began,time=elapsed-lead
   const start=active.start.map(x=>mid+dir*x)
   if(time>=scenes[which].length){
    let end=paint(null,which,cast,scenes[which].length,false)
    members.forEach((m,j)=>{lookup.get(m.id).x=mid+dir*end[j];cooldown.set(m.id,now+rest)})
    cancel(now);return null
   }
   let pos=time<0?from.map((x,j)=>entry[j]?between(elapsed,0,entry[j],x,start[j]):start[j]):paint(null,which,cast,time,false).map(x=>mid+dir*x)
   const selected=members.map((m,j)=>{lookup.get(m.id).x=pos[j];return m.id})
   return {which,selected,zone:active.zone,draw(c){
    c.save()
    if(time<0){
     cast.forEach((n,j)=>{
      if(elapsed<entry[j])stride(c,n,from[j],start[j],elapsed/entry[j],entry[j])
      else drawPet(c,n,start[j])
     })
    }else{c.translate(mid,0);c.scale(dir,1);paint(c,which,cast,time)}
    c.restore()
   }}
  }
  return {tick,cancel}
 }
 return {scenes,paint,director,drawPet,stride}
}
