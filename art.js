function drawWorld(canvas,view){
 const ctx=canvas.getContext('2d'),W=1200,H=540,ink='#1a1431',t=view.motion?0:view.time/1000;
 const world=view.world||WORLDS[0],pal=world.palette,host=CAST[world.land];
 function shape(fn,fill,stroke=ink,lw=4){ctx.beginPath();fn();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.stroke()}}
 function box(x,y,w,h,r,fill,stroke=ink,lw=4){shape(()=>ctx.roundRect(x,y,w,h,r),fill,stroke,lw)}
 function oval(x,y,rx,ry,fill,stroke=ink,lw=4){shape(()=>ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2),fill,stroke,lw)}
 function line(x,y,X,Y,col=ink,lw=4){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.stroke()}
 function txt(s,x,y,size,col='#fff1d1',align='center'){ctx.font='900 '+size+'px Trebuchet MS, Arial';ctx.textAlign=align;ctx.fillStyle=col;ctx.fillText(s,x,y)}
 function star(x,y,r,col){shape(()=>{for(let i=0;i<8;i++){let a=i*Math.PI/4-Math.PI/2,z=i%2?r*.3:r;let X=x+Math.cos(a)*z,Y=y+Math.sin(a)*z;i?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.closePath()},col,null)}
 function portrait(x,y,scale,h,pose=0){
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  let bob=view.motion?0:Math.sin(t*4)*1.5,step=pose===1?Math.sin(t*15)*9:0;
  oval(0,2,30,7,'#17102866',null);ctx.translate(0,bob);
  box(-23,-19+step,19,19,6,'#56d7d3');box(5,-19-step,19,19,6,'#56d7d3');
  box(-23,-38,46,26,9,'#443361');
  oval(-29,-41+step/2,9,15,h.coat);oval(29,-41-step/2,9,15,h.coat);
  box(-26,-60,52,40,15,h.coat);line(0,-51,0,-25,'#fff1d1aa',2);
  shape(()=>{ctx.moveTo(-20,-60);ctx.lineTo(0,-48);ctx.lineTo(20,-60);ctx.closePath()},'#ffe5a5');
  oval(-32,-79,7,10,h.skin);oval(32,-79,7,10,h.skin);
  box(-32,-111,64,57,23,h.skin);
  if(h.style===0){
   shape(()=>{ctx.moveTo(-34,-84);ctx.lineTo(-39,-103);ctx.quadraticCurveTo(-32,-120,-15,-119);ctx.quadraticCurveTo(5,-135,28,-115);ctx.quadraticCurveTo(43,-107,32,-86);ctx.lineTo(25,-103);ctx.quadraticCurveTo(9,-95,-9,-106);ctx.lineTo(-27,-91);ctx.closePath()},h.hair);
   shape(()=>{ctx.moveTo(-27,-71);ctx.quadraticCurveTo(-22,-54,0,-52);ctx.quadraticCurveTo(24,-54,28,-72);ctx.lineTo(18,-62);ctx.quadraticCurveTo(0,-55,-17,-63);ctx.closePath()},'#623f40',null);
   line(-15,-65,-6,-61,'#613b3d',3);line(6,-61,16,-65,'#613b3d',3);
  }else if(h.style===1){
   shape(()=>{ctx.moveTo(-34,-85);ctx.lineTo(-35,-105);ctx.quadraticCurveTo(-30,-123,-7,-122);ctx.quadraticCurveTo(9,-130,30,-116);ctx.lineTo(34,-94);ctx.lineTo(19,-105);ctx.lineTo(1,-109);ctx.lineTo(-18,-101);ctx.closePath()},h.hair);
   line(-20,-112,1,-117,'#564360',3);
  }else if(h.style===2){
   shape(()=>{ctx.moveTo(-33,-88);ctx.quadraticCurveTo(-43,-116,-20,-119);ctx.quadraticCurveTo(-9,-132,5,-121);ctx.quadraticCurveTo(28,-131,36,-104);ctx.lineTo(31,-88);ctx.lineTo(21,-105);ctx.quadraticCurveTo(0,-96,-16,-108);ctx.closePath()},h.hair);
   line(-13,-114,5,-116,'#694571',3);
   shape(()=>{ctx.moveTo(-25,-68);ctx.quadraticCurveTo(-20,-51,0,-51);ctx.quadraticCurveTo(22,-53,26,-69);ctx.lineTo(14,-60);ctx.quadraticCurveTo(0,-55,-15,-61);ctx.closePath()},'#44303b',null);
  }else{
   box(-35,-118,70,22,11,h.hair);box(-38,-103,76,9,4,'#48c8ae');box(-15,-125,30,12,6,'#48c8ae');
  }
  let look=Math.sin(t*1.7)*2;
  oval(-13,-82,11,13,'#fff3db',ink,2.5);oval(13,-82,11,13,'#fff3db',ink,2.5);
  oval(-11+look,-80,4,7,ink,null);oval(15+look,-80,4,7,ink,null);
  if(h.style===2){box(-29,-96,26,27,8,'#ffffff10',ink,3);box(3,-96,26,27,8,'#ffffff10',ink,3);line(-3,-85,3,-85,ink,3)}
  if(h.style===1||h.style===3){line(-34,-98,-34,-76,'#5ce6db',5);line(34,-98,34,-76,'#5ce6db',5);box(-39,-88,8,18,4,'#56cfc9');box(31,-88,8,18,4,'#56cfc9')}
  shape(()=>{ctx.moveTo(-9,-66);ctx.quadraticCurveTo(0,-60,10,-67);ctx.quadraticCurveTo(0,-55,-9,-66)},'#6b3943',ink,2);
  ctx.restore();
 }
 function gate(x,open,i){
  box(x-9,260,105,171,18,'#ffcb6c');box(x,268,87,160,12,open?'#3f938b':'#f17a67');
  box(x+11,283,65,68,9,open?'#193d50':'#644c91');
  txt(open?'✓':String(i+1).padStart(2,'0'),x+44,325,24,open?'#6ef2d4':'#ffe2a3');
  if(!open){line(x+15,369,x+73,369,'#ae515c',3);oval(x+68,389,7,7,'#ffdd73')}
 }
 function landmark(x,k){
  ctx.save();ctx.translate(x,0);
  if(k===0){
   box(0,89,270,179,18,'#372654');box(12,101,246,140,11,'#5e478c');
   for(let i=0;i<4;i++){box(25+i*57,120,45,63,7,i%2?'#d27cb6':'#57c4cd');line(33+i*57,194,59+i*57,194,'#f8c86d',3)}
   box(50,244,170,21,6,'#eb9b6e');txt('STUDIO  /  LIVE',135,225,16,'#ffdb83');
  }else if(k===1){
   box(0,109,300,147,26,'#31627e');box(12,119,276,92,15,'#59a4b3');
   for(let i=0;i<4;i++){box(24+i*66,132,52,58,8,'#c5e7d6');line(30+i*66,172,66+i*66,141,'#7cc7ce',4)}
   line(15,224,285,224,'#ffd071',7);txt('METRO',150,247,15,'#ffe4ab');
  }else if(k===2){
   box(0,93,250,173,15,'#9e5987');box(12,105,130,99,10,'#ffce82');box(22,115,110,79,5,'#77c4cc');
   line(77,115,77,194,'#f9d08a',5);line(22,152,132,152,'#f9d08a',5);
   box(155,165,78,45,12,'#f4b46e');box(166,150,55,18,7,'#ffdd93');txt('CHAI LAB',194,233,13);
  }else{
   for(let i=0;i<3;i++){box(i*89,86+i%2*15,79,174,12,'#e89473');box(i*89+9,102+i%2*15,61,81,8,'#34244e');txt(['★','◆','●'][i],i*89+40,156+i%2*15,32,'#7bf0d7');box(i*89+9,190,61,17,5,'#ffc968')}
  }
  ctx.restore();
 }
 ctx.clearRect(0,0,W,H);
 let sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,pal[0]);sky.addColorStop(.75,pal[1]);sky.addColorStop(1,'#49305e');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
 let cam=view.menu?0:view.camera;
 ctx.save();ctx.translate(-(cam*.22%180),0);
 for(let i=-1;i<10;i++){let x=i*180,y=104+((i+12)%3)*30;box(x,y,154,245,12,'#2b204633',null);for(let j=0;j<3;j++){box(x+17+j*43,y+25,26,75,8,'#ffffff12',null)}}
 ctx.restore();
 for(let i=0;i<24;i++){let x=((i*113+35-cam*.12)%1250+1250)%1250;let y=22+(i*67)%235;star(x,y,i%3===0?7:3,'#ffe8ae88')}
 ctx.save();ctx.translate(-cam,0);
 let left=Math.floor(cam/420)*420-420,right=cam+W+420;
 if(!view.menu)for(let x=left;x<right;x+=420){line(x,0,x,427,'#ffffff20',3);landmark(x+60,world.land);
  box(x+20,25,188,30,9,'#2b204b99',null);txt(world.loc.toUpperCase(),x+114,46,12,'#ffe3a6');
  let motif=['✦','◆','●','★'][world.index%4];line(x+350,0,x+350,83,'#dfb87b99',3);
  box(x+327,80,46,63,9,host.coat);txt(motif,x+350,119,24,'#fff0cb');
  if(Math.round(x/420)%3===0){box(x+15,232,190,24,8,'#2b204b99',null);txt('YOGESH KOYAL · DESIGN LAB',x+110,249,10,'#ffe3a6')}
 }
 if(view.menu){
  let veil=ctx.createLinearGradient(0,0,850,0);veil.addColorStop(0,'#201637');veil.addColorStop(.7,'#39234e');veil.addColorStop(1,'#53387500');ctx.fillStyle=veil;ctx.fillRect(0,0,850,430);
  for(let i=0;i<7;i++)line(60+i*100,410,270+i*100,15,'#ffffff0d',3);
  for(let i=0;i<4;i++){let x=805+(i%2)*190,y=128+Math.floor(i/2)*190;oval(x,y,100,100,'#ffcc7022',null);star(x-90,y-60,9,'#ffdc81')}
 }
 box(-100,430,3600,110,0,'#34234d');line(-100,430,3500,430,ink,7);
 for(let x=left-50;x<right;x+=55){line(x,436,x-24,458,'#75608a',3);line(x,474,x,540,'#513c69',2)}
 for(const a of view.platforms||[]){if(a.x>right||a.x+a.w<left)continue;box(a.x,a.y,a.w,16,6,pal[2]);line(a.x+10,a.y+8,a.x+a.w-10,a.y+8,'#a55c68',2)}
 if(view.menu){
  // Four original illustrated host portraits on the title stage.
  for(let i=0;i<4;i++){let x=805+(i%2)*190,y=220+Math.floor(i/2)*190;box(x-80,y-150,164,158,20,CAST[i].coat);box(x-71,y-140,146,140,15,'#473364');portrait(x,y-5,1.13,CAST[i]);txt(CAST[i].name,x,y+21,15,'#fff1d1')}
 }else{
  for(let i=0;i<3;i++){let gx=940+i*1000,sx=gx-112;if(gx<left||gx>right)continue;
   if(view.world.locks[i].type==='plate'){box(sx-166,416,115,14,6,'#ffcc67');txt('PLATE',sx-110,408,13,'#ffe6a0')}
   box(sx-29,369,58,60,10,view.done>i?'#50c4ad':'#5b4785');box(sx-21,378,42,26,5,'#241d43');txt(view.done>i?'✓':'E',sx,398,18,view.done>i?'#75f0d5':'#ffda77');
   gate(gx+([0,80,35][view.gateMoves?.[i]||0]),view.done>i,i);
   txt('LOCK '+(i+1),gx+42,247,15,'#ffe7ab');
  }
  box(3196,324,93,105,13,'#ffce6e');txt('EXIT',3242,370,20,ink);txt('★',3242,403,22,ink);
  portrait(view.x||40,430-(view.y||0),1.2,host,view.walk?1:0);
 }
 ctx.restore();
}
