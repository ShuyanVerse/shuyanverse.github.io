/* Original painted cutouts. All bones and silhouettes are in 100-unit local space.
   +X is the direction of attack. The public anchor is the ground between the feet. */
(function () {
'use strict';
const pi=Math.PI, tau=pi*2, sin=Math.sin, cos=Math.cos, abs=Math.abs;
const ink='#181624',deep='#100f19',hair='#201b22', bronze='#956037', gold='#edbf69', glint='#fff0b5',
      bone='#fff0ce', steel='#8fadb4', white='#f8ffff', shadow='#382332', skin='#e4a074', light='#ffd49a';
const clip=v=>v<0?0:v>1?1:v;
const paths=new Map(), cache=new Map();
let c;
function p(d,fill,edge=ink,w=1.8){
 let path=paths.get(d);
 if(!path){path=new Path2D(d);paths.set(d,path)}
 if(fill){c.fillStyle=fill;c.fill(path)}
 if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(path)}
}
function s(d,col,w=1){p(d,null,col,w)}
function ellipse(x,y,w,h,fill,edge=null,lw=1.4,angle=0){
 c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);c.fillStyle=fill;c.fill();
 if(edge){c.lineWidth=lw;c.strokeStyle=edge;c.stroke()}
}
function stroke(x1,y1,x2,y2,col,w){
 c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=w;c.strokeStyle=col;c.stroke()
}
function curve(x,y,a,b,u,v,r,h,col,w){
 c.beginPath();c.moveTo(x,y);c.bezierCurveTo(a,b,u,v,r,h);c.strokeStyle=col;c.lineWidth=w;c.stroke()
}
function put(x=0,y=0,r=0,scale=1,sy=scale){
 c.save();c.translate(x,y);if(r)c.rotate(r);if(scale!==1||sy!==1)c.scale(scale,sy)
}
function done(){c.restore()}
function wash(x,y,u,v,a,b,f){
 const g=c.createLinearGradient(x,y,u,v);g.addColorStop(0,a);
 if(f){g.addColorStop(.46,b);g.addColorStop(1,f)}else g.addColorStop(1,b);
 return g
}
function orb(x,y,r,fill){
 const g=c.createRadialGradient(x,y,.1,x,y,r);g.addColorStop(0,fill);g.addColorStop(1,'rgba(5,21,25,0)');ellipse(x,y,r,r,g)
}
const warm={light:'#ff7250',mid:'#bb2b21',dark:'#6c1723',fold:'#3c1421',metal:'#684c3d',mail:'#402f30',trim:'#dca35c',shine:'#ffd799',cloth:'#53413b'};
const cool={light:'#6392a5',mid:'#2f5468',dark:'#192c42',fold:'#15172a',metal:'#375668',mail:'#203543',trim:'#aac4c4',shine:'#e2f6ec',cloth:'#435260'};
const chief={...cool,light:'#3c9b94',mid:'#135861',trim:'#ebb75c',shine:'#fff0a7',metal:'#2b5961',mail:'#203646'};
const captain=[
 {...cool,light:'#b6976d',mid:'#735543',dark:'#3c292c',fold:'#291e25',metal:'#5e5254',trim:'#d1a374',shine:'#ffdfa0'},
 chief,
 {...cool,light:'#7a9bda',mid:'#24477d',dark:'#223151',fold:'#14142a',metal:'#617885',mail:'#2b404e'},
 {...cool,light:'#55c7c6',mid:'#147581',dark:'#163b4c',metal:'#346473',trim:'#f7c376',shine:'#ffd9a5'},
 {...cool,light:'#817cbb',mid:'#3e3557',dark:'#241d34',fold:'#181126',metal:'#734531',mail:'#291e2c',trim:'#fac258',shine:'#fff5bf'}
];
const heroPal=[
 {...warm,mid:'#de2920',light:'#ff8756',metal:'#cc7d30',mail:'#593426',trim:'#ffc964',shine:'#fff8c3'},
 {...warm,mid:'#af221a',metal:'#596974',mail:'#263748',trim:'#f3bd65',shine:'#fff1bd',cloth:'#713028'},
 {...warm,light:'#ff9964',mid:'#c93520',metal:'#88492c',mail:'#422327',trim:'#ffd98e',shine:'#fff4c8',cloth:'#463742'},
 {...warm,light:'#ff694a',mid:'#bc1c23',metal:'#ad743b',mail:'#473632',trim:'#edb650',shine:'#fff4bb',cloth:'#3a2527'}
];
function foot(x,y,angle,far,a){
 put(x,y,angle);
 p('M-6-14L4-14L5-7Q6-4 12-4Q15 0 10 0H-5Q-8-5-6-14Z',far?deep:hair);
 s('M-5-1L7-1L12-2',far?'#927c68':'#c6b699',1.7);
 p('M-7-15L5-16L5-11L-6-10Z',far?a.mail:a.metal,ink,1.2);
 s('M-5-14L4-15M-5-8L3-8',far?bronze:a.trim,1.4);
 done()
}
function leg(x,y,fx,fy,far,a,m,step){
 let kx=x*.55+fx*.45+3+sin(step)*3*m,ky=(y+fy)*.5-3;
 stroke(kx,ky,fx,fy-8,ink,14);stroke(kx,ky,fx,fy-8,far?a.fold:a.mail,10);
 stroke(x,y,kx,ky,ink,18);stroke(x,y,kx,ky,far?a.dark:a.cloth,14);
 if(!far){stroke(x+4,y+2,kx+5,ky-2,'#a28f74',1.4);stroke(kx-5,ky-1,kx+4,ky-4,a.trim,1.6)}
 foot(fx,fy,m*.32*cos(step),far,a)
}
function cape(a,wave,move,champ){
 put(-8,-62,.04+move*.27+wave*.055,champ?1:.78,champ?1:.8);
 p('M1-1C-15 2-21 18-35 20Q-46 23-52 30L-41 28Q-57 44-67 38Q-59 48-43 44L-46 47Q-29 44-18 39Q-20 43-24 46Q-5 41 5 23L9 4Z',wash(-26,4,-19,41,a.light,a.mid,a.fold),ink,2.3);
 p('M-8 11Q-25 30-48 42Q-26 42-8 11M-1 15Q-5 26-16 39Q-5 37 5 21Z',a.dark,null);
 s('M-58 42Q-50 44-40 41M-35 41Q-22 38-17 34M-10 36Q-2 30 2 24',champ?a.trim:a.light,1.3);
 s('M-9 7Q-26 24-35 23M-6 10Q-16 27-34 32',a.light,1.5);
 done()
}
function skirt(a,wind,plain){
 put(0,-36,wind);
 p('M-13-5Q-20 10-30 19Q-22 22-11 22L-15 28Q-4 26 6 24L12 20L23 18Q13 2 11-6Z',wash(-15,0,-10,23,a.mid,a.dark,a.fold));
 s('M-24 18L-12 17M-11 24L5 20M14 16L19 16',a.trim,1.5);
 if(!plain){
  p('M-11-5L-1-3L-3 15L-18 19Q-14 9-11-5ZM1-3L10-4L17 12L5 16Z',wash(0,-3,5,15,a.metal,a.mail),ink,1.6);
  s('M-12 0L-3 1M-13 5L-3 5M-15 10L-4 9M3 0L10-1M4 5L12 4M5 9L14 8',a.trim,1.1);
  s('M-17 16L-5 13M6 13L15 11',a.shine,1.7)
 }
 p('M-4-4L5-4L7 14L2 22L-4 18Z',a.mid,ink,1.2);
 s('M-2 3L3 4L1 16L0 11',a.light,1.4);
 done()
}
function torso(a,plain,champ){
 p('M-5-68L7-67L16-59L13-39L10-34L-11-35L-17-57Z',wash(4,-65,-3,-35,a.light,a.mid,a.dark),ink,2.3);
 p('M-5-68L5-59L11-68L15-62L4-52L-10-63Z',bone,ink,1.4);
 p('M13-65L16-60L-8-39L-14-44Z',a.dark,ink,1.2);
 s('M13-63L-11-42',a.trim,1.4);
 if(!plain){
  p('M-14-60Q-2-52 6-54Q12-55 14-58L13-37L-12-37Z',wash(11,-60,-1,-39,a.metal,a.mail));
  s('M-10-51Q5-45 14-50M-11-46Q2-41 13-45M-9-41Q4-37 13-41',a.trim,1.5);
  s('M-7-53L-6-40M-1-51L-1-39M6-51L6-39M11-53L10-40',a.mail,1.45);
  p('M-10-62L5-56L14-62L14-56L6-49L-12-55Z',wash(11,-64,8,-50,a.shine,a.metal,a.mail),ink,1.4);
  s('M-9-60L5-54L13-59',a.shine,1.6);
  if(champ){
   ellipse(5,-52,6,6.5,bronze,ink,1.4);ellipse(5.7,-52.7,4.7,4.8,a.trim);
   p('M6-57L9-53L6-49L3-53Z',a.dark,null);
   ellipse(6.8,-54,1.2,1.1,white)
  }
 }
 p('M-14-41Q1-38 13-42L14-36Q3-32-15-36Z',hair);
 s('M-12-38L-4-37M6-37L13-39',a.trim,1.4);
 p('M-3-40L5-40L6-35L-2-34Z',a.trim,ink,1.1);ellipse(1.5,-37.3,1.8,1.6,a.dark);
 p('M-12-39Q-22-34-28-40Q-18-30-35-27L-26-26Q-19-26-10-36Z',a.light,ink,1.1)
}
function arm(sx,sy,x,y,a,near,plain,bend=1){
 const elx=(sx+x)*.5-4*bend,ely=(sy+y)*.5+10*bend;
 stroke(sx,sy,elx,ely,ink,17);stroke(sx,sy,elx,ely,near?a.mid:a.dark,13.5);
 stroke(elx,ely,x,y,ink,13.2);stroke(elx,ely,x,y,near?a.cloth:a.mail,10);
 stroke(sx+3,sy,elx+3,ely-1,near?a.light:a.mid,2.6);
 let dir=Math.atan2(y-ely,x-elx),len=Math.hypot(y-ely,x-elx);
 put(x,y,dir);
 put(0,0,0,Math.min(1.3,len/15),1);
 p('M-15-7L-5-5L-4 4L-15 7Z',wash(-9,-7,-9,6,near?a.metal:a.mail,a.mail,ink),ink,1.4);
 s('M-13-6L-13 6M-6-5L-6 4',a.trim,2);s('M-12-4L-7-3',a.shine);
 done();done();
 put(sx,sy,Math.atan2(ely-sy,elx-sx)-pi*.5);
 if(!plain){
  p('M-11 8L-10-4Q-2-13 7-7L10 5Q3 11-11 8Z',wash(-6,-9,-6,10,a.shine,a.metal,a.mail));
  s('M-9 2Q0 4 8 0M-10 7Q0 9 9 5',a.trim,1.7);
  ellipse(-2,-3,2,2,a.shine,bronze,1)
 }else{
  s('M-7-3Q-2-6 4-4M-6 2L-1 1',a.light,1.4)
 }
 done()
}
function grip(x,y,r,gauntlet){
 put(x,y,r);
 p('M-5-3L-2-5L3-4Q6-2 5 3L2 5L-3 4L-5 1Z',gauntlet?'#915848':skin,ink,1.6);
 p('M-3-4L2-4L4-1L0-2L-3-1Z',gauntlet?'#e4ac72':light,null);
 s('M0-1L4 0M0 1L4 2','#783a35',1);
 done()
}
function ribbon(x,y,a,wave,length){
 put(x,y,.08*sin(wave)-.01, length,1);
 p('M2-1Q-10-7-22-2Q-33 2-38-4Q-34 6-23 4L-28 8Q-21 6-15 3Q-9 0 0 4Z',a.mid,ink,1.3);
 s('M-32 0Q-27 3-19 0Q-9-3 1 0',a.light,1.9);
 done()
}
function head(a,style,wave,t,champ,captainId){
 const wrapped=style==='wrap',helmed=style==='helm'||style==='lord'||style==='crest',lord=style==='lord',beard=lord||style==='crest'||captainId===0,tail=style==='pony';
 if(!helmed||lord){
  if(tail||champ){
   put(-7,-10,sin(t)*.17);
   p('M1-3Q-14-11-18 1Q-24 14-34 10Q-24 22-12 11L-16 17Q-6 13 0 2Z',hair,ink,1.8);
   s('M-5-3Q-15-3-17 6L-22 11','#68515a',2);
   done()
  }
  ribbon(-7,-7,a,t,champ?1.12:.73)
 }
 // In three-quarter view, the nearer cheek and eye span most of the lit plane.
 p('M-8-10L8-9Q12-7 12-1L14 3L12 4L11 9L7 12L0 11L-7 6Z',wash(6,-8,0,12,'#fdd59a',tail?'#ffd5a4':skin,tail?'#cc7860':'#a0503f'),ink,1.9);
 p('M-6-7L7-5L0-2L-3 4L1 11L-7 6Z','#b96647',null);
 p('M-10-3Q-6-6-5-1L-4 5Q-10 5-10-3Z',skin,ink,1.2);
 s('M-8 0L-6 2M8 2L10 3M5 7L9 7','#883a32',1.1);
 p('M-2-4L6-1L5 0L0-1ZM9-1L12-3L12-1L9 0Z',deep,null);
 p('M-1 0L6 .5L5 3L1 2Z',white,null);
 ellipse(4.6,1.4,1.6,1.8,deep);ellipse(5,.7,.5,.5,white);
 s('M11 0L11 1.5',ink,1.7);
 if(captainId===0||captainId===4)s('M-1-3L3 5','#872f30',1.25);
 if(tail){
  s('M1 2L-2 0M2 0L-2-1',hair,.95);
  s('M-1 4L2 5M6 7L9 7','#ad3d38',1.4)
 }
 s('M0 3L3 4M10-4L11-5','#ffdbab',1.1);
 if(beard){
  p('M-4 3L3 9L6 11L11 8Q10 17 5 20L5 16L2 20Q-3 14-4 3Z',hair,ink,1.1);
  p('M8 5L12 7L12 10L8 7L1 9L3 6Z',deep,null);s('M2 11L4 16M8 11L7 15','#665253',1.1)
 }
 if(wrapped||captainId===3){
  p('M-8 5L9 2L14 4L12 11L4 14L-5 9Z',a.fold,ink,1.5);
  s('M-3 6L8 4L12 5M3 8L8 6',a.metal,1.4)
 }
 p('M-10-1Q-17-9-9-15Q3-22 12-10L11-5Q5-4 3-8Q0-3-5-2L-4 5L-7 2L-8-2Z',hair,ink,1.7);
 if(helmed){
  p('M-9-7L-5-3L-5 6L-11 12L-17 8L-13-5Z',wash(-8,-4,-11,11,a.metal,a.mail),ink,1.7);
  s('M-11-2L-7 0M-13 2L-7 4M-15 6L-9 9',a.trim,1.3);
  p('M-14-5Q-15-16-4-19L-3-21L2-21L3-18Q10-17 12-8L16-5L9-4Q1-8-14-3Z',wash(6,-20,-4,-3,a.shine,a.metal,a.mail),ink,1.9);
  s('M-13-5Q-2-9 10-6L14-6M-2-19Q6-17 6-7',a.trim,1.8);
  p('M5-12L9-8L6-4L3-7Z',a.trim,ink,1.1);ellipse(6,-8,1.3,1.5,a.mid);
  if(lord||champ){
   put(-2,-20,.12*wave);
   p('M0 2Q-1-11-18-9Q-30-8-32-15Q-30-5-23-4L-28-3Q-22 0-13-3L-16 1Q-8-2-4 3Z',a.mid,ink,1.6);
   s('M-3 0Q-7-8-18-6L-25-7',a.light,2);
   done();
   p('M-4-19L-6-24L1-24L1-19Z',gold,ink,1.4);
   if(lord){
    p('M-9-10Q-20-14-22-27Q-17-20-10-20L-15-23L-6-18L-4-11Z',wash(-17,-21,-9,-11,glint,gold,bronze),ink,1.6);
    s('M-16-19L-9-14',glint,1.2)
    if(captainId===4){
     p('M7-11L3-23L9-33L11-20L17-26L14-13Z',wash(4,-28,9,-10,glint,gold,bronze),ink,1.6);
     p('M-10-4Q-19-19-33-19L-29-22L-39-29Q-22-30-11-19L-5-8Z',wash(-29,-26,-8,-9,a.shine,a.metal,a.dark),ink,1.7);
     s('M-32-26L-18-19L-11-12',a.trim,1.7)
    }
   }
  }
 }else{
  if(!wrapped){
   put(-5,-16,wave*.08);
   p('M-6 1Q-12-7-7-10Q-2-14 2-11Q10-8 4 0Z',hair,ink,1.4);
   s('M-7-5Q-4-11 1-8M1-6L2-3','#71595a',1.5);
   s('M-10-2L6-3',a.trim,2.9);
   if(champ){s('M-13-1L10-5',gold,1.5);ellipse(-11,-1,2,2,a.shine,ink,1)}
   done()
  }
  if(wrapped)p('M-13-8Q-9-22 2-19L12-13L13-8Q-4-4-13-3Z',a.mid);
  p('M-13-7Q-4-13 11-10L13-6Q3-8-11-2Z',a.mid,ink,1.3);
  s('M-10-6Q-3-9 10-9',a.light,1.8);
  if(champ)p('M2-9L6-11L9-8L6-5Z',a.trim,ink,1)
  if(captainId===0){
   p('M-13-5Q-16-21-1-23L8-21L14-14L15-7L11-9L8-4L7-10L-8-9L-8-4Z',wash(0,-23,1,-8,a.shine,a.mid,a.fold),ink,1.7);
   p('M-8-16L8-15L4-11L-1-11Z',ink,null);
   s('M-11-19L-7-16M-3-23L-1-18M7-20L8-17',a.fold,2);
   ellipse(3,-13.5,2.3,1.1,'#f98f3e');ellipse(12,-12,2.2,2.5,ink);
   p('M-4-9L0-9L-2-4Z',bone,ink,1)
  }
  if(tail){
   p('M-6-9L-2-10Q2-5-6 5Q-4-2-6-9Z',hair,ink,1);
   s('M-9 2L-9 8',gold,1.4);
   ellipse(-9,8,1.6,2.4,a.shine,ink,.9);
   put(-6,-17,.17*wave);
   p('M0 0Q-21-10-24 7Q-28 15-39 15Q-25 29-15 14L-16 21Q-9 18-10 7Q-11-1 0 0Z',hair,ink,1.5);
   s('M-32 18Q-22 21-18 7Q-16 0-11 0','#624450',1.8);
   p('M-7-4L1 1L-4 6L-9 1Z',a.trim,ink);
   done()
  }
 }
 p('M-12 7Q-1 13 9 11L6 16Q-2 17-14 13Z',a.mid,ink,1.2);
 s('M-10 10L-1 13L4 13',a.light,1.4)
}
function shield(a,champ){
 put(0,0,-.15,.88,1);
 ellipse(0,0,19,22,ink,deep,2);
 ellipse(0,0,17,20,wash(0,-18,0,16,a.shine,a.trim,bronze),ink,1);
 ellipse(0,0,14.8,17.7,wash(-12,-15,7,13,a.mid,a.dark,a.fold),ink,1.4);
 for(let i=0;i<8;i++){let k=i*pi/4;ellipse(cos(k)*15.8,sin(k)*19,1.2,1.2,a.shine)}
 p('M-11-9L-3-6L0-14L3-6L11-9L8-2L11 4L6 5L3 12L0 15L-4 11L-7 5L-11 4L-8-1Z',wash(2,-10,-1,13,a.shine,a.trim,bronze),ink,1.4);
 p('M-8-5L-2-2L-3 2L-6 0ZM8-5L2-2L3 2L6 0ZM-3 5L0 2L3 5L0 8Z',ink,null);
 ellipse(0,-2,1.7,2,a.shine);
 done()
}
function blade(a,kind){
 // The cutting edge is a broad brushed plane with a narrow cold rim.
 stroke(-12,0,5,0,ink,7);stroke(-12,0,4,0,'#8c4d33',4);ellipse(-12,0,2,3,a.trim,ink,1);
 if(kind==='bandit'){
  stroke(4,0,31,0,ink,7);stroke(3,0,30,0,'#a67044',4);
  p('M21 3Q27 14 18 16Q29 21 40 12L31 4L32-12L24-13L23-4Z',wash(25,-10,32,16,steel,'#526573',white));
  s('M22 17Q32 18 39 12',white,2);ellipse(27,0,3,4,a.trim,ink,1.2)
 }else{
  ellipse(-14,0,4.1,4.1,a.trim,ink,1.9);ellipse(-14,0,2,2,ink);
  p('M5-3L37-4L55-10Q49 4 31 5L7 4Z',wash(28,-5,30,5,'#658390','#c5dbdb',white),ink,2.1);
  s('M8 3L32 3Q45 2 53-8',white,1.5);s('M8-1L34-2L42-4','#426070',1.35);
  p('M4-9L8-8L8 6L5 8L2 4L2-5Z',a.trim,ink,1.4);
  ellipse(6,0,2,2,a.shine,bronze,1)
 }
}
function pole(a,heavy,t,variant){
 stroke(-40,0,56,0,ink,6.2);stroke(-40,0,56,0,heavy?a.dark:'#8c4730',3.8);
 stroke(-38,-1,54,-1,heavy?a.trim:'#edac63',1.1);
 p('M-48 0L-40-3L-38 0L-40 3Z',steel,ink,1.2);
 put(51,1,-.5-.08*sin(t),.7,.95);ribbon(0,0,a,t,1);done();
 if(heavy&&variant===0){
  stroke(51,0,70,0,ink,8);stroke(51,0,70,0,bronze,5);
  p('M57-4L53-15Q65-21 79-15L72-4L69-2L72 5L84 16Q67 29 48 18L56 10L59 3Z',wash(69,-14,65,22,steel,a.mail,white),ink,2.3);
  s('M49 17Q65 26 82 16M55-14Q67-19 76-15',white,2.8);
  p('M59-4L66-6L72 0L65 8L58 4Z',a.trim,ink,1.7);
  ellipse(65,0,3.2,3.2,bronze,ink,1.2)
 }else if(heavy&&variant===2){
  p('M53 0L67-7L94 0L67 7ZM61 3L67 5L65 11L75 7Q72 15 61 17L57 6Z',wash(67,-7,67,15,white,steel,a.mail),ink,2.2);
  p('M63 0L69-6L90 0Z',white,null);s('M66 1L86 1',a.mail,1.4);
  stroke(56,-4,56,4,a.trim,3.1)
 }else if(heavy&&variant===3){
  p('M51 0L65-13L80-12L72-8L65-8L60-2L68-3L73-6L91 0L73 6L67 3L60 2L65 8L72 8L80 12L65 13Z',wash(62,-11,65,13,white,steel,a.mail),ink,2);
  s('M53 0L86 0',white,1.3);ellipse(57,0,3,3,gold,ink,1.4)
 }else if(heavy){
  p('M52-4L61-8L59-11L69-7L65-13L76-9Q87-8 92-16Q91 7 64 8L52 4Z',wash(71,-11,74,9,steel,a.mail,white),ink,2.3);
  s('M61 6Q88 8 91-13',white,2.5);
  s('M58-3Q69-6 79-1L69 0L66 3',a.trim,1.8);
  ellipse(61,0,2,3,a.shine,ink,1)
 }else{
  p('M50 0L59-6L77 0L59 6Z',wash(60,-4,61,5,white,steel,'#596575'),ink,1.65);
  p('M54 0L59-4L73 0Z',white,null);
  s('M54 0L73 0','#334452',1.3)
 }
 stroke(49,-3,49,3,ink,6);stroke(49,-3,49,3,a.trim,3.2);stroke(45,-2,45,2,a.shine,1.8)
}
function bow(a,x,y,pull){
 put(x,y,0,1,1);
 const ny=-7-pull*24;
 stroke(-7,-28,ny,0,bone,1.35);stroke(-7,28,ny,0,bone,1.35);
 p('M-10-31Q-1-25 1-11Q5 0 1 11Q-1 25-10 31L-7 25Q-1 17-3 6L-3-6Q-1-17-7-25Z',a.trim,ink,1.9);
 s('M-6-26Q4 0-6 26',a.shine,1.5);
 put(ny,0);
 stroke(-5,0,45,0,ink,3.4);stroke(-5,0,45,0,gold,1.5);
 p('M38-4L48 0L38 4L40 0Z',white,ink,1.1);
 p('M1-1L-7-4L-3 1L-7 3L1 1Z',a.light,null);
 done();done()
}
function soldier(kind,champ,skinId,a,phase,m,lunge,wind,slash,hit,dash){
 const ranged=kind==='bow'||kind==='archer',shielded=kind==='guard',heavy=kind==='general',long=kind==='spear'||heavy;
 const plain=kind==='bandit'||(ranged&&!champ);
 const style=heavy?['bun','lord','crest','bun','lord'][skinId]:champ?['bun','helm','pony','crest'][skinId]:
    (kind==='bandit'?'wrap':ranged?'pony':kind==='blade'?'bun':'helm');
 const wave=sin(phase),hop=m*abs(wave)*3+sin(phase*.5)*1.3;
 const drop=-hop+3*lunge+wind*3+dash*4;
 const move=.14*m+.17*lunge-.12*wind-.24*hit+.21*dash;
 const forward=lunge*9-wind*5-hit*5+dash*5,steps=m*(1-lunge*.65);
 const near=-10+wave*steps*15-6*lunge-5*dash,far=10-wave*steps*15+10*lunge+5*dash;
 leg(6+forward*.5,-34+drop,far,-2-Math.max(0,cos(phase))*8*steps,true,a,steps,phase);
 put(forward*.5,-35+drop,move);c.translate(0,35);
 if(champ||heavy||shielded||kind==='blade')cape(a,wave,m,champ||heavy);
 if(heavy&&skinId===4){
  put(-15,-49,-.38-.04*wave);
  stroke(0,0,0,-60,ink,4.7);stroke(0,-6,0,-60,gold,1.6);
  p('M0-65L4-59L0-56L-4-59Z',glint,ink,1.2);
  put(0,-53,-.07*wave);
  p('M-1 0L-12-3Q-29-6-37-1L-32 1L-41 5Q-29 6-26 13L-31 19L-16 16L-6 19L-1 19Z',a.mid,ink,1.6);
  s('M-1 1L-13-1Q-23-4-32 0M-1 17L-15 14L-24 15',gold,1.3);
  p('M-17 1L-11 5L-6 3L-10 8L-9 12L-16 10L-24 12L-20 7L-23 4L-17 5Z',gold,null);
  done();done()
 }
 if(ranged){
  put(-14,-52,-.52);
  p('M-5-8L-4 17L4 18L6-8Z',a.dark,ink,1.7);
  for(let i=-4;i<5;i+=4){
   stroke(i,-20,i,-7,ink,2.7);stroke(i,-20,i,-7,a.trim,1.1);
   stroke(i-1,-19,i+1,-16,bone,2.7)
  }
  done()
 }
 done();
 leg(-6+forward*.5,-34+drop,near,-Math.max(0,-cos(phase))*8*steps,false,a,steps,phase+pi);
 put(forward*.5,-35+drop,move);
 c.translate(0,35);
 skirt(a,wave*steps*.12,plain);
 // Place hands before the forearm sweep so both hands remain fixed to the shaft.
 const ax=16+lunge*14-wind*6+wave*m*2,ay=-42+wave*2-6*(lunge+wind);
 const shaftX=-3+15*lunge-5*wind,shaftY=-40-12*lunge-2*wind;
 const angle=-.35-.07*wave+.26*lunge-move;
 const leadX=shaftX+22*cos(angle),leadY=shaftY+22*sin(angle);
 const bowX=23+lunge*5,bowY=-51-5*wind+wave*1.7,draw=clip(.48+.58*wind-.47*lunge);
 const sabreAngle=-.78+wave*.08-1.26*wind+1.19*slash-.06*m;
 if(long)arm(9,-57,leadX,leadY,a,false,plain,.75);
 else if(ranged)arm(10,-58,bowX,bowY,a,false,plain,.4);
 else if(shielded){
  arm(10,-58,ax+4,ay-6,a,false,plain,.55);
  put(ax+4,ay-6,sabreAngle, .87);blade(a,kind);done();
  grip(ax+4,ay-6,sabreAngle,true)
 }else{
  const q=17+sin(phase+.9)*7*steps-4*lunge;
  arm(8,-58,q,-46,a,false,plain,1);grip(q,-46,.3,false)
 }
 torso(a,plain,champ||heavy);
 put(0,-78-.6*wave,-.5*move+.06*wind-.045*sin(phase+1),champ||heavy?.99:1.07);
 head(a,style,wave,phase,champ,heavy?skinId:-1);
 done();
 if(long){
  put(shaftX,shaftY,angle);pole(a,heavy,phase,skinId);done();
  grip(leadX,leadY,angle,true);
  arm(-10,-57,shaftX,shaftY,a,true,plain,.8);
  grip(shaftX,shaftY,angle,true)
 }else if(ranged){
  put(bowX,bowY,-move);c.translate(-bowX,-bowY);
  bow(a,bowX,bowY,draw);
  grip(bowX,bowY,.3,false);
  done();
  let reach=7+draw*24,px=bowX-reach*cos(move),py=bowY+reach*sin(move);
  arm(-10,-57,px,py,a,true,plain,.6);grip(px,py,.2,false)
 }else if(shielded){
  arm(-11,-57,0,-40,a,true,plain,.8);
  put(-4+7*wind,-44+wave*1.4,-.12+wind*.22);shield(a,champ);done()
 }else{
  let x=ax-4+5*slash,y=ay+8-16*wind-7*lunge;
  arm(-11,-57,x,y,a,true,plain,.75);
  put(x,y,sabreAngle);blade(a,kind);done();
  grip(x,y,sabreAngle,!plain)
 }
 done()
}
// The three quadrupeds share paw contacts and gait but have individual heads,
// mane profiles, tails and markings. The glowing blue antlers belong to the 狰.
const wolfFur={rim:'#b1c2c7',top:'#8a9698',mid:'#555a62',low:'#313140',dark:'#21202c',white:'#e1d0b3',eye:'#ffcc66'};
const catFur={rim:'#ffe4a5',top:'#efaf4d',mid:'#ca621e',low:'#8c3b20',dark:'#2b1b1b',white:'#fff3ce',eye:'#fae568'};
const yaoFur={rim:'#8cebea',top:'#34747c',mid:'#2c4856',low:'#2c293c',dark:'#1b1429',white:'#96e7db',eye:'#ff685b'};
function paw(x,y,fx,fy,front,far,f,cat){
 const kx=x+(fx-x)*.37+(front?-4:9),ky=y+(fy-y)*.52;
 const hx=fx+(front?-2:-5),hy=fy-10;
 const col=far?f.low:f.mid,sh=far?f.dark:f.low;
 stroke(x,y,kx,ky,ink,16);stroke(kx,ky,hx,hy,ink,10);stroke(hx,hy,fx,fy-3,ink,8);
 stroke(x,y,kx,ky,col,12);stroke(kx,ky,hx,hy,sh,7);stroke(hx,hy,fx,fy-3,col,5.5);
 if(!far){
  // Overlap the hip with the rib cage, leaving a continuous fur silhouette.
  put(x,y,Math.atan2(ky-y,kx-x)-pi/2,front?1:1.13,Math.hypot(ky-y,kx-x)/16);
  p('M-6 17Q-7 13-9 5Q-11-4-7-8Q-2-11 4-8Q11-4 8 5L6 17Z',wash(9,-3,-6,13,f.top,col,sh),null);
  s('M-6-4Q-10 1-6 10L-7 7L-5 17M6-2Q9 4 5 15',ink,1.45);
  p('M-6-5Q-2-8 3-6L5-2L-2-4L-6 5Z',f.top,null);
  if(!cat)p('M-6-3L4-9L2-4L7-3L3-1L5 5L0 2L-4 5L-3 0Z',f.mid,null);
  done();
  stroke(kx-3,ky,hx-1,hy-2,col,2.8);
  if(cat){stroke(kx-5,ky-6,kx+2,ky-5,f.dark,2.6);stroke(kx-3,ky-2,kx+5,ky-3,f.dark,2)}
 }
 put(fx,fy);
 p('M-4-4Q-3-8 2-6L8-4L9-1Q4 1-5-1Z',far?f.low:cat?f.white:f.top,ink,1.7);
 s('M4-3L4-1M7-3L7-1',ink,1.1);done()
}
function jaws(f,cat,yao,bite,wave){
 const length=cat?.8:1;
 put(0,0,0,length,1);
 if(yao){
  p('M-7-9Q-26-23-21-38L-16-27L-11-24Q-17-34-10-42Q-12-29 0-24L3-28L6-19L3-10Z',wash(-19,-35,1,-11,glint,gold,bronze),ink,2);
  s('M-17-29L-12-22L-6-20L-8-25M-5-17L0-12',bone,1.9);
  put(4,-12,wave*.13);
  p('M0-1Q8-23 27-22L13-16L9-9L18-12Q13-3 4 1Z',wash(20,-21,6,-1,bone,'#57d3cd','#155057'),ink,1.5);
  done()
 }
 if(cat){
  ellipse(-10,-14,7.5,7,f.dark,ink,2);ellipse(-10,-14,4,3.9,f.white);
  ellipse(10,-15,6,5,f.dark,ink,1.4);ellipse(10,-15,3.4,2.6,f.white)
 }else{
  p('M-15-5L-21-24L-5-15L4-25L10-9Z',f.top,ink,2);
  p('M-15-7L-18-19L-9-13Z',f.low,null);
  s('M-18-21L-9-15M5-21L7-16',f.rim,1.5)
 }
 put(1,4,.08+.51*bite);
 p('M-2-4L21-2L23 2L17 7L4 8L-3 4Z',f.low,ink,1.7);
 p('M3-3L22-1L19 3L8 5Z','#9c323a',ink,1.2);
 p('M16 3L20-4L20 3ZM7 4L10 0L11 4Z',bone,ink,1.1);
 s('M5 6L18 5',f.white,2.3);done();
 p('M-14-14Q-2-22 11-13L16-6L26-3L25 4L13 5L3 2L-4 8L-14 13L-12 7L-20 11L-16 0Z',wash(6,-18,0,9,f.rim,f.mid,f.low),ink,2.1);
 p('M-14-4L0-8L-9-11L4-8L11-4L4 2L-6 3L-2 6L-14 10L-9 2Z',f.dark,null);
 p('M13-3Q23-3 25 2L11 4L1 1L-7 5L-4 1L7-2Z',f.white,null);
 p('M21-4L27-4L26 1L22 2L19-1Z',ink);
 p('M-1-7L9-4L3-2Z',f.eye,f.dark,1.5);
 s('M2-5L5-4',yao?'#fffacf':white,1.2);
 s('M-2-10L8-6L10-5',f.rim,1.5);
 p('M13 3L18 4L16 11Z',bone,ink,1.2);
 if(cat){
  p('M-9-14L1-12L6-8ZM3-16L9-14L11-9ZM-16-8L-10-7L-5-4L-13-5ZM-12 1L-5-1L-10 3Z',f.dark,null);
  s('M14 1L-2 7M14 2L1 10M13 0L0-1',f.white,.95)
  ellipse(4,-4,3,1.7,'#f5351c',ink,1,-.1);ellipse(4.6,-4,1.1,1.2,'#ffc055')
 }
 if(yao){
  orb(5,-4,12,'#ff4935ab');s('M-2-8L7-4L4-3','#ff8e54',2.9);
  p('M-5-13L1-17L9-10L16-7L7-8Z',gold,ink,1.4)
 }
 done()
}
function animal(kind,phase,m,lunge,wind,hit,dash){
 let cat=kind==='tiger',yao=kind==='beast',f=cat?catFur:yao?yaoFur:wolfFur;
 const wave=sin(phase),sway=cos(phase),rise=m*abs(wave)*3+wave*1.4;
 const dy=-rise+wind*5-lunge*4,lean=6*lunge-5*wind+5*dash-5*hit;
 // Extend the forelegs, trail the hind paws and lift the body off
 // its shadow. The same simulation progress drives the hit position.
 const stretch=cat?dash:0;
 const stride=15*m;
 const tailHeight=yao?-36:cat?-20:-6;
 const tx=-61-7*m,ty=dy-38+tailHeight+8*sway;
 const tail=(color,w)=>curve(-24,-40+dy,-46,-44+dy,-51+wave*11,ty+24,tx,ty,color,w);
 tail(ink,cat?9:16);tail(f.low,cat?5:12);
 if(!cat){
  put(tx,ty,-.4+wave*.12);
  p('M3 15Q-12 1-6-14L-2-7L1-22Q4-9 12-4L9-1L17 13Z',wash(3,-11,9,11,f.white,f.top,f.low),ink,1.8);
  s('M1-9L4 3L6 0L9 8',f.rim,1.4);done()
 }else{
  stroke(tx,ty,tx+2,ty+7,f.dark,7);stroke(tx+2,ty+8,tx+5,ty+12,f.top,5)
 }
 paw(-20,-36+dy,-21-stride*wave-13*stretch,-3-12*stretch-8*m*Math.max(0,sway),false,true,f,cat);
 paw(19+lean,-34+dy,21+stride*wave+11*lunge+22*stretch,-3-17*stretch-9*m*Math.max(0,-sway),true,true,f,cat);
 put(lean*.4,-37+dy,.04*wave+.05*wind-.08*lunge);
 p('M-35 0Q-33-16-21-17Q-6-16 5-20Q24-28 35-14L39 3L29 13Q13 18 5 14Q-9 7-19 11L-30 12Z',wash(-5,-18,-2,17,f.top,f.mid,f.low),ink,2.3);
 p('M-23 7Q-10 3-2 7Q10 15 27 8L23 15L17 13L18 18L12 15L8 18Q0 11-23 10Z',f.white,null);
 s('M-31-8Q-26-16-16-14L4-17L13-21',f.rim,2.3);
 p('M20-18Q6-26-5-21L1-18L-6-17L8-13L2-8L15-10L12-5L26-7Z',cat?f.mid:f.low,null);
 if(cat){
  p('M-29-12L-23-15L-18-1ZM-16-17L-11-15L-8 0ZM-6-17L1-19L-3-8L4 2ZM4-19L12-21L9-10L14-1ZM15-22L21-21L18-11L23 0Z',f.dark,null)
 }else{
  p('M-32-10L-33-14L-28-12L-19-16L-20-19L-11-16L-2-21L8-18L5-12L-5-11L-2-9L-15-7L-9-11L-25-9Z',f.low,null);
  s('M-26-14L-21-16L-22-18L-12-16L-3-20',ink,1.7);
  s('M-14-6L-8-8L-9-5L1-7M-5 2L1 3L0 1L7 4',f.top,1.7);
  p('M4-16L-2-26L15-23L9-33L25-28L22-35L39-24L39 0L32 22L25 15L21 20L17 5L14 8L10-9Z',wash(22,-29,18,15,f.rim,f.mid,f.dark),ink,1.7);
  p('M12-22L21-19L18-26L33-20L25-12L20-15L20-12L10-15Z',f.low,null);
  if(yao){
   put(12,-20,.15*wave);
   p('M30-3Q4-7-5-23L-2-14L-19-20L-12-10Q-26-20-34-32Q-35-11-18-6L-26-5Q-9 4 23 7Z',wash(-24,-24,7,5,'#daf5d9','#4fb2b1','#235366'),ink,2);
   s('M-28-21Q-19-7-9-7L-10-11L8-4L3-9L18-4',f.rim,2.2);
   done()
  }
 }
 done();
 paw(-22+lean*.2,-35+dy,-24+stride*wave-6*lunge-17*stretch,-11*stretch-8*m*Math.max(0,-sway),false,false,f,cat);
 paw(18+lean,-33+dy,22-stride*wave+13*lunge+26*stretch,-14*stretch-9*m*Math.max(0,sway)-5*lunge,true,false,f,cat);
 put(34+lean,-51+dy+1.9*sway+3*wind-1*lunge,.16+.08*wave+.18*wind-.21*lunge,cat?1.3:yao?1.25:1);
 jaws(f,cat,yao,lunge,wave);
 done()
}
function ghostHand(x,y,angle){
 put(x,y,angle);
 p('M-7-8L-7 8Q0 10 12 8L19 4L12 5L6 3L17 0L23-7L12-3L8-5L12-10L5-10Z',wash(0,-6,15,5,'#2b4552','#577982','#b3eee1'),ink,2);
 p('M-8-11L-2-9L-1 9L-10 12Z',gold,ink,1.5);
 s('M7 0L15-1L19-4M6 5L12 7L17 5',bone,1.4);done()
}
function wraith(phase,m,lunge,wind,hit,lamp){
 const wave=sin(phase),sway=cos(phase);
 put(12*lunge-7*wind-6*hit,-5+wave*5,.06*wave+.1*m+.09*lunge);
 orb(-5,-43,68,'#419f9688');
 for(let i=0;i<3;i++){
  put(-10+i*10,-37,-.7+i*.47+.15*sin(phase+i));
  p('M-9-18Q-14 1-2 18Q3 27-7 35Q2 33 5 27L5 31Q15 18 5 4L8-14Z',
    wash(0,-5,0,33,'#2c3652','#33556a','#5ad3c0ad'),ink,1.4);
  s('M-6 1Q-3 10 3 15L3 12Q9 20 3 25','#4aaba4',1.8);done()
 }
 // Lift the light for the cast, then let the arm drop while the flame
 // goes out. The lantern hangs vertically as its carrying arm rotates.
 const charge=lamp?.charge||0,rest=lamp?.rest||0;
 const lift=-.32-.17*sway+.45*lunge-.79*charge+.66*rest;
 put(14,-54,lift,1+lunge*.28,1);
 p('M-7-7Q8-17 24-11L33-17L30 12L18 10L17 16L-3 10Z','#24233b',ink,1.9);
 ghostHand(32,-3,-.3);
 put(41,-4,-lift+.18*wave-.34*lunge);
 s('M-7 14L0 0L7 14',ink,3);s('M-7 14L0 0L7 14',gold,1.2);
 if(charge)orb(0,24,30+charge*26,'#ff8e2aef');
 else if(rest<.5)orb(0,24,30,'#47cebdc8');
 p('M-8 12L7 12L11 24L7 35L-7 35L-11 23Z',charge?wash(-1,12,1,36,'#b73814','#ffe08a','#fe591f'):rest>.35?'#324c4a':wash(-1,12,1,36,'#0d5155','#8efdd2','#259093'),ink,2.2);
 if(rest<.6)p('M-8 27L-5 16L-5 27L1 13L4 23L7 19L6 28L1 31L-4 31Z',charge?'#fffad0':'#ecffbe',null);
 s('M-4 13L-6 24L-4 33M4 13L6 24L4 33M0 34L1 44',ink,1.5);
 p('M-11 15L-5 10L5 10L11 15ZM-9 33L9 33L6 37L-6 37Z',gold,ink,1.4);
 p('M0 39L-3 46L2 49L4 44Z','#66dfc7',ink,1);
 done();
 done();
 p('M-13-64L13-67Q27-53 19-37L24-14L13-23L4-15L-1-23L-16-16L-18-24L-33-23L-24-43L-34-49Z',wash(-17,-58,8,-24,'#657482','#302d46','#17182b'));
 p('M-6-57L4-43L14-56L13-33L5-25L-9-38Z',ink,null);
 s('M-10-60L3-43L16-59M-15-31L1-20L13-31',gold,2.1);
 for(let i=0;i<8;i++)ellipse(-10+i*3.5,-57+sin(i/7*pi)*15,2.8,2.8,i===4?'#ff5f34':'#2c293c',i===4?gold:'#75858a',1);
 put(1,-72,-.06+.12*sway);
 p('M-21 9Q-29-14-10-19L-12-24L11-18Q21-13 16 4L17 14L10 10L3 19L-8 10L-19 16Z',wash(-18,-19,7,11,'#527584','#28273e',ink),ink,2.2);
 p('M-13-8Q-8-19 9-13L16-6L14 5L9 14L0 11L-6 2L-14 6Z',wash(7,-12,-3,12,bone,'#b8c8b6','#597177'),ink,2);
 p('M-7-7L5-2L1 3L-4 0ZM8-2L16-8L13 1L9 3ZM5 1L8 5L4 5ZM1 8L10 7L9 11L5 9L4 11Z',ink,null);
 s('M-2-2L3-1M11-2L14-4','#f04a37',2.6);
 p('M-8-5L-16-13L-16-30Q-11-18-5-16L-3-20L1-11ZM9-11L17-16L21-29Q23-15 15-6Z',wash(2,-28,2,-9,'#e8fff2','#67afa4','#316570'),ink,1.8);
 p('M2-16L10-15L8-5L5-2L2-5Z',gold,ink,1.1);s('M5-13L7-10L4-8','#a52129',1.4);
 done();
 put(-17,-55,.89-.94*lunge-.09*wave+.28*wind);
 p('M-7-8Q4-16 20-12L27-19L28-9L33-13L34 15L30 12L27 19L22 13L8 17L0 10Z',wash(-3,-9,17,13,'#67748a','#393954','#1b1b30'),ink,2);
 s('M26-11L30 12M24-7L26 5',gold,1.6);
 ghostHand(33,0,-.24);
 done();
 for(let i=0;i<3;i++){
  put(-32-i*5+sin(phase+i)*6,-25-i*18+4*cos(phase+i),wave*.35,.6+i*.12);
  orb(0,-2,15,'#55e4daaa');
  p('M0 4Q-8 0 1-15Q0-6 6-5Q11-1 0 4Z','#5cd2bd',null);
  ellipse(1,0,2,3,bone);done()
 }
 done()
}
function draw(kind,champ,skinId,a,phase,m,attack,hit,dash,lamp){
 const v=1-attack;
 const wind=v<.21?sin(pi*v/.21):0;
 const drive=clip((v-.12)/.26),retract=clip((1-v)/.54);
 const lunge=sin(drive*pi*.5)*sin(retract*pi*.5);
 const slash=sin(clip((v-.11)/.43)*pi*.5)*sin(clip((1-v)/.4)*pi*.5);
 c.lineJoin='round';c.lineCap='round';
 if(kind==='wolf'||kind==='beast'||kind==='tiger')animal(kind,phase,m,lunge,wind,hit,dash);
 else if(kind==='wraith')wraith(phase,m,lunge,wind,hit,lamp);
 else soldier(kind,champ,skinId,a,phase,m,lunge,wind,slash,hit,dash)
}
// Rank-and-file share pre-rasterised poses. The main cast uses continuous motion.
// The bounded cache needs no timers or GPU-specific APIs and works under file://.
// Foot anchor, width and height. Each envelope includes all 30 full-resolution
// poses of its class and extra transparent texels around the outermost strokes.
const quiver=[64,120,148,128];
const frames={spear:[64,112,168,120],guard:[72,112,168,120],blade:[72,120,172,128],
 bow:quiver,archer:quiver,bandit:[52,112,132,120],wolf:[88,92,164,100],
 wraith:[88,132,236,168],other:[100,130,225,154]};
let pixels=0;
const maxPixels=4608000,walkFrames=12;
function surface(width,height){
 try{
  let tile;
  if(typeof OffscreenCanvas==='function')tile=new OffscreenCanvas(width,height);
  else if(typeof document!=='undefined'){
   tile=document.createElement('canvas');tile.width=width;tile.height=height
  }
  const ctx=tile?.getContext?.('2d');
  return ctx?{tile,ctx}:null
 }catch{return null}
}
function sprite(kind,ally,m,phase,attack){
 const moving=m>.2,attacking=attack>0;
 const count=attacking?10:moving?walkFrames:8;
 const f=attacking?Math.min(count-1,Math.floor((1-attack)*count)):Math.floor(phase/tau*count)%count;
 const key=kind+(ally?'+':'-')+(attacking?'a':moving?'w':'i')+f;
 const cached=cache.get(key);
 if(cached){cache.delete(key);cache.set(key,cached);return cached}
 const [ox,oy,width,height]=frames[kind]||frames.other;
 const sheet=surface(width,height);if(!sheet)return null;
 const {tile,ctx}=sheet,prev=c;c=ctx;
 try{
  c.translate(ox,oy);
  draw(kind,false,0,ally?warm:kind==='general'?chief:cool,attacking?0:tau*f/count,attacking?0:moving?1:0,attacking?1-(f+.5)/count:0,0,0);
 }finally{c=prev}
 pixels+=width*height;
 while(cache.size>=240||pixels>maxPixels){
  const oldest=cache.keys().next().value;
  pixels-=cache.get(oldest).area;cache.delete(oldest)
 }
 const pose={tile,ox,oy,area:width*height};
 cache.set(key,pose);
 return pose
}
const motions=new WeakMap();
window.paintFighter=function paintFighter(ctx,u,t=0){
 const dead=clip(u.dead||0);if(dead===1)return;
 const kind=u.kind||'blade',hero=!!u.hero,boss=!!u.boss,champ=hero||boss;
 const ally=!!u.ally,face=(u.face||1)<0?-1:1,id=kind==='general'?Math.max(0,Math.min(4,u.skin|0)):(u.skin|0)&3;
 const seed=Math.abs(u.seed||0)%tau;
 const flight=kind==='tiger'?clip(u.pounce||0):0;
 const hit=clip(u.hurt||0),dash=flight?sin(pi*flight):clip(u.dash||0);
 const attack=clip(u.attack||0),m=clip(Math.hypot(u.vx||0,u.vy||0)/32);
 const animalKind=kind==='wolf'||kind==='tiger'||kind==='beast';
 const scale=(boss?.935:hero?.747:.505)*(animalKind?(kind==='wolf'?1.18:kind==='tiger'?1.34:1.08):1);
 const rate=m>.2?11.6:kind==='wraith'?3.25:3.7;
 let motion=motions.get(u);
 if(!motion){
  motion={t,phase:(t*rate+seed+tau*100)%tau};
  motions.set(u,motion)
 }else{
  const dt=t-motion.t;
  if(dt<0||dt>.65)motion.phase=(t*rate+seed+tau*100)%tau;
  else motion.phase=(motion.phase+dt*rate)%tau;
  motion.t=t
 }
 const phase=motion.phase;
 const a=ally?hero?heroPal[id&3]:warm:kind==='general'?captain[id]:boss?chief:cool;
 c=ctx;
 put(u.x,u.y,0,scale*face,scale);
 c.globalAlpha*=1-dead*dead;
 const r=animalKind?38:champ?29:24;
 ellipse(1,-.8,r+4,9,'rgba(23,14,14,.17)');
 ellipse(-1,-.8,r-4,6.5,'rgba(12,8,14,.27)');
 if(kind!=='wraith')ellipse(0,-1,r*.72,4.5,'rgba(15,8,12,.24)');
 const crouch=kind==='tiger'&&u.cast&&!flight?clip((.69-u.hold)/.30):0;
 const lift=flight?dash*22:0,pitch=flight?(flight-.5)*.38:dash*.13;
 put(-hit*3,-lift,-dead*1.4-hit*.095+pitch,1,1-dead*.3-crouch*.18);
 const pose=!champ&&sprite(kind,ally,m,phase,attack);
 if(pose)c.drawImage(pose.tile,-pose.ox,-pose.oy);
 else{
  let lamp;
  if(kind==='wraith'&&boss&&u.hold>0&&!u.broken){
   if(u.cast)lamp={charge:clip((1.39-u.hold)/.78)};
   else if(u.lampRest)lamp={rest:sin(pi*clip(u.hold/u.lampRest))}
  }
  draw(kind,champ,id,a,phase,m,attack,hit,dash,lamp)
 }
 if(hit>.05){
  c.globalAlpha*=hit*.84;
  orb(1,animalKind?-37:-50,47,'rgba(255,173,91,.83)')
 }
 done();done()
};
// March poses first become visible together when the opening wave moves.
// Spread their work across ready frames, taking turns between troop types.
// Sampling each new tile also resolves lazy rasterisation before the rush.
window.paintFighter.prepare=function prepare(kinds){
 const ranks=kinds.filter(u=>Object.hasOwn(frames,u.kind)&&u.kind!=='other');
 const end=ranks.length*walkFrames;
 let cursor=0,stamp=null;
 return function next(){
  if(cursor>=end)return true;
  try{
   for(let built=0;cursor<end&&built<2;){
    const {kind,ally}=ranks[cursor%ranks.length],f=Math.floor(cursor/ranks.length);
    cursor++;
    if(cache.has(kind+(ally?'+w':'-w')+f))continue;
    stamp??=surface(1,1)?.ctx;
    if(!stamp?.drawImage){cursor=end;break}
    const pose=sprite(kind,ally,1,tau*(f+.5)/walkFrames,0);
    if(!pose){cursor=end;break}
    stamp.drawImage(pose.tile,0,0,1,1);
    built++
   }
  }catch{cursor=end}
  if(cursor>=end)stamp=null;
  return cursor>=end
 }
};
})();
