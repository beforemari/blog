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
  ['Sleepy chain',8,[[7,4,20],[5,1,17],[6,10,3],[19,22,21],[2,25,11]]]
 ].map(([title,length,casts])=>({title,length,casts}))
 const min=Math.min,max=Math.max,round=Math.round,fl=Math.floor
 const span=(t,a,b)=>min(1,max(0,(t-a)/(b-a)))
 const between=(t,a,b,u,v)=>u+(v-u)*span(t,a,b)
 const arc=(t,a,b)=>Math.sin(Math.PI*span(t,a,b))
 const byType=o=>pets.map(p=>o[p.species])
 const muzzle=byType({cat:18,bunny:14,fox:17,dog:17,duckling:18,hamster:12,fawn:16,lamb:21});muzzle[0]=19
 const noseY=byType({cat:15,bunny:14,fox:17,dog:20})
 const bed=byType({cat:15,bunny:16,fox:18,hamster:14,dog:18,fawn:16,lamb:17,duckling:13})
 const sequences={heart:['.oo...oo.','oppo.oppo','owppopppo','opppppppo','.opppppo.','..opppo..','...opo...','....o....'],
   small:['.p.p.','ppppp','ppppp','.ppp.','..p..'],star:['..w..','..w..','wwwww','..w..','..w..'],
   berry:['..g.g..','...g...','.orrro.','orpwrro','orrrpro','.orrro.','..oro..'],z:['zzzz','..z.','.z..','zzzz'],
   mark:['ooo','oyo','oyo','.o.','...','.o.'],note:['..ppp','..p.p','..p.p','.pp..','ppp..','.p...']}
 const colors={o:'#a92957',p:'#ff6292',w:'#fffef5',y:'#ffe047',z:'#6556ad',g:'#70953e',r:'#eb3656'}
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
  const icon=(p,x,y)=>{if(show)stamp(c,p,x,-y)}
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
  }
  return positions
 }
 // AUTONOMY
 // Optional director. The caller owns positions, clock, animation loop and removal.
 // Coordinates in sprite pixels. Pass one occupied surface at a time.
 function director({random=Math.random,wait=[23,46],rest=58}={}){
  let active=null,next=null,last=-1
  const cooldown=new Map()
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
    if(available.length<2)return null
    const choices=[]
    function offer(which,members,weight=1){
     const cast=members.map(m=>m.n)
     if(new Set(cast).size!==cast.length)return
     const start=paint(null,which,cast,0,false)
     const range=[76,113,91,106,67,79,71][which]
     if(width<range*2)return
     let best=Infinity,mid,dir
     for(const sign of [-1,1]){
      const avg=members.reduce((sum,m,j)=>sum+m.x-sign*start[j],0)/members.length
      const base=round(max(range,min(width-range,avg)))
      const dist=members.map((m,j)=>Math.abs(base+sign*start[j]-m.x))
      const cost=dist.reduce((s,d)=>s+d,0)
      if(max(...dist)<=81&&cost<best){best=cost;mid=base;dir=sign}
     }
     if(mid==null)return
     // Other pets keep their own state. Never recruit a pet that is being picked up.
     const score=weight*(which===last ? .11 : 1)/(1+best/90)
     choices.push({which,cast,dir,mid,zone:[mid-range,mid+range],start,members,score})
    }
    const sample=available.map(m=>[random(),m]).sort((a,b)=>a[0]-b[0]).slice(0,12).map(x=>x[1])
    const kind=m=>pets[m.n].species
    const ducks=available.filter(m=>kind(m)==='duckling')
    const canYawn=m=>['dog','cat','bunny','lamb','fox','hamster'].includes(kind(m))
    for(let a of sample){
     if(kind(a)!=='duckling'&&ducks.length){
      let line=[...ducks].sort((b,c)=>Math.abs(b.x-a.x)-Math.abs(c.x-a.x))
      for(let k=min(3,line.length);k>=1;k--)offer(1,[a,...line.slice(0,k)],k*k*1.7)
     }
     for(let b of sample){
      if(a.n===b.n)continue
      let pair=[a,b],ka=kind(a),kb=kind(b)
      if(noseY[a.n]&&noseY[b.n]&&Math.abs(noseY[a.n]-noseY[b.n])<=1)offer(0,pair,2.4)
      if(a.n<b.n)offer(2,pair,[4,7,18,24].some(n=>n===a.n||n===b.n)?2:1)
      if(Math.abs(muzzle[a.n]-muzzle[b.n])<4&&ka!=='duckling'&&kb!=='duckling')offer(3,pair,[5,8,17,21].includes(a.n)?1.7:.65)
      if(ka==='hamster'&&kb==='hamster')offer(4,pair,5)
      if(ka==='cat'&&a.n!==25&&(kb==='duckling'||kb==='hamster'||b.n===7))offer(5,pair,4)
      if(canYawn(a)&&canYawn(b)){
       const third=sample.find(v=>v!==a&&v!==b&&canYawn(v)&&Math.abs(v.x-b.x)<86)
       offer(6,third?[a,b,third]:pair,a.n===7?2.8:.65)
      }
     }
    }
    if(!choices.length)return null
    let roll=random()*choices.reduce((s,q)=>s+q.score,0)
    const job=choices.find(q=>(roll-=q.score)<=0)||choices[0]
    let from=job.members.map(m=>m.x)
    const entry=from.map((x,j)=>Math.abs(job.mid+job.dir*job.start[j]-x)/25)
    active={...job,width,from,entry,began:now,lead:max(...entry)}
    last=job.which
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
