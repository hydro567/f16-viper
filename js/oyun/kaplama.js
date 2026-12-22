// Kaplamalar: desenler uçağın açılmış boya dokusuna metre ölçüsüyle çizilir.
const kare=(g,W,H,R,bo,renk,esik)=>{ // dijital kamuflaj: üst üste binen kareli lekeler
  for(const[i,c]of renk.entries()){g.fillStyle=c;const n=W*H*esik/18;for(let k=0;k<n;k++){let x=Math.floor(R()*W/bo),y=Math.floor(R()*H/bo);const m=6+R()*16|0;for(let j=0;j<m;j++){g.fillRect(x*bo,y*bo,bo*(1+(R()*3|0)),bo*(1+(R()*2|0)));x+=(R()*5|0)-2;y+=(R()*5|0)-2}}}};
const leke=(g,W,H,R,renk,yog=1)=>{for(const c of renk){g.fillStyle=c;for(let k=0;k<W*H*.055*yog;k++){const x=R()*W,y=R()*H,r=.45+R()*1.25;g.beginPath();for(let i=0;i<=9;i++){const a=i/9*6.283,q=r*(.6+R()*.7);g[i?'lineTo':'moveTo'](x+Math.cos(a)*q*1.35,y+Math.sin(a)*q)}g.fill()}}};
const kaplan=(g,W,H,R)=>{g.fillStyle='#14100c';for(let y=.3;y<H;y+=.62)for(let k=0;k<W/2.2;k++){const x=k*2.2+R()*1.6,l=.8+R()*1.3,e=.07+R()*.13;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-.3-R()*.3,x+l,y+.12-R()*.3);g.quadraticCurveTo(x+l*.5,y-.3+e*2.4,x,y);g.fill()}};
export const KAPLAMA=[
  {ad:'Fabrika',r:['#8b959b','#5b646a'],sk:null},
  {ad:'Dijital gece',r:['#2e343a','#0e1114'],sk:{c:'#343b42',c2:'#23292e',f16:['#4a535b','#343b42','#23292e'],yazi:'#c9d0d4',desen:(g,W,H,R)=>kare(g,W,H,R,.17,['#22272c','#4b545c','#15181b'],1)}},
  {ad:'Çöl',r:['#c2a273','#7d6040'],sk:{c:'#c0a276',c2:'#a5865a',f16:['#cfb78e','#c0a276','#a5865a'],desen:(g,W,H,R)=>leke(g,W,H,R,['#8f7048','#6d553a'],.9)}},
  {ad:'Orman',r:['#5a6338','#33291c'],sk:{c:'#6b7246',c2:'#4b5230',f16:['#7f865c','#6b7246','#4b5230'],yazi:'#14160f',desen:(g,W,H,R)=>leke(g,W,H,R,['#3b452a','#4d3c28','#252a1c'],.9)}},
  {ad:'Arktik',r:['#eef2f4','#8ba0ae'],sk:{c:'#e6ebee',c2:'#ccd5da',f16:['#eef2f4','#dfe6ea','#c3ced5'],desen:(g,W,H,R)=>kare(g,W,H,R,.2,['#a9bac5','#7f94a2','#ffffff'],.8)}},
  {ad:'Mavi deniz',r:['#4d7fa3','#1f3b57'],sk:{c:'#5f8dad',c2:'#3f6a8a',f16:['#86aac2','#5f8dad','#3f6a8a'],yazi:'#0d1a26',desen:(g,W,H,R)=>leke(g,W,H,R,['#2c5272','#1f3b57','#7ba5c0'],.8)}},
  {ad:'Ay yıldız',r:['#c8102e','#f3f1ec'],sk:{c:'#bf1029',c2:'#a00c22',f16:['#c8142e','#bf1029','#a00c22'],yazi:'#ffffff',pr:.3,desen:(g,W,H,R)=>{g.fillStyle='#f3f1ec';for(let x=-H;x<W+H;x+=5.2){g.beginPath();g.moveTo(x,0);g.lineTo(x+.75,0);g.lineTo(x+.75+H*.55,H);g.lineTo(x+H*.55,H);g.fill()}}}},
  {ad:'Kaplan',r:['#e08a1e','#15100b'],sk:{c:'#e0901f',c2:'#b96c12',f16:['#efb354','#e0901f','#c2741a'],yazi:'#fff3dc',pr:.38,desen:kaplan}},
  {ad:'Altın',r:['#e6bb52','#8a6418'],kilit:3,sk:{c:'#d9a93c',c2:'#a87a1f',f16:['#e6bb52','#d9a93c','#a87a1f'],yazi:'#1a1206',pr:.2,mt:.92}},
  {ad:'Gölge',r:['#111316','#d0202e'],kilit:5,sk:{c:'#121417',c2:'#0a0b0d',f16:['#191c20','#121417','#0a0b0d'],yazi:'#e02b38',pr:.33,mt:.4,desen:(g,W,H,R)=>{g.fillStyle='#c01826';for(let k=0;k<W*.8;k++){const x=R()*W,y=R()*H;g.beginPath();g.moveTo(x,y);g.lineTo(x+.07,y+.4);g.lineTo(x+2.4*(R()-.2),y+2.2+R());g.fill()}}}}];
