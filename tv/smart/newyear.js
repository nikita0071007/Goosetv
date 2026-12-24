/* Новогодняя тема: гирлянда, Дед Мороз и Снегурочка с поздравлением, снег.
   Рисуется на canvas, тот же рисунок, что в Android-версии. Анимация останавливается, когда вкладка скрыта. */
(function(root){'use strict';
function season(d){var m=d.getMonth(),day=d.getDate();return (m===11&&day>=15)||(m===0&&day<=15);}
function greeting(d){return d.getMonth()===11?'С наступающим Новым годом!':'С Новым годом!';}
/* Кадры Деда Мороза и Снегурочки (5 шагов + приветствие). Пока не загрузились или если не загрузились, рисуем фигурки сами. */
var cache=null;
function loadSprites(need){if(cache||!need)return cache||{ready:false};cache={ready:false,ded:[],sneg:[]};var left=12,bad=false;
 ['ded','sneg'].forEach(function(who){for(var i=0;i<6;i++){var im=new Image();im.onload=function(){if(--left===0&&!bad)cache.ready=true;};im.onerror=function(){bad=true;};im.src='sprites/'+who+'_'+(i<5?'walk'+(i+1):'wave')+'.webp';cache[who].push(im);}});return cache;}
function start(canvas,opts){
 var idle=0,ctx=canvas.getContext('2d'),flakes=[],last=0,clock=0,rest=opts.economy?90:45,walk=9,stop=6,phase=rest-3,raf=0,running=false;
 var bulbs=['#ff4d4d','#ffd34d','#4dff88','#4db8ff','#ff7ae6'];
 function resize(){canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight;flakes=[];var n=opts.snow?(opts.economy?18:40):0,s=canvas.height/1080;
  for(var i=0;i<n;i++)flakes.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:(2+Math.random()*4)*s,v:(40+Math.random()*70)*s,w:(8+Math.random()*18)*s,p:Math.random()*6.28});}
 function circle(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
 function rrect(x0,y0,x1,y1,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x0+r,y0);ctx.arcTo(x1,y0,x1,y1,r);ctx.arcTo(x1,y1,x0,y1,r);ctx.arcTo(x0,y1,x0,y0,r);ctx.arcTo(x0,y0,x1,y0,r);ctx.closePath();ctx.fill();}
 function poly(pts,c){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();ctx.fill();}
 function star(cx,cy,r,c){var p=[];for(var i=0;i<10;i++){var rad=i%2?r*.45:r,a=Math.PI/5*i-Math.PI/2;p.push([cx+Math.cos(a)*rad,cy+Math.sin(a)*rad]);}poly(p,c);}
 function garland(w,s){var sags=6,span=w/sags,top=6*s,depth=46*s,blink=Math.floor(clock*2);ctx.strokeStyle='#2e3b2e';ctx.lineWidth=3*s;ctx.beginPath();ctx.moveTo(0,top);
  for(var i=0;i<sags;i++)ctx.quadraticCurveTo(i*span+span/2,top+depth*2,(i+1)*span,top);ctx.stroke();
  for(i=0;i<sags;i++)for(var j=1;j<=7;j++){var t=j/8,x=i*span+span*t,y=top+depth*4*t*(1-t),k=i*7+j,on=opts.economy||((k+blink)%3!==0),c=bulbs[k%5];
   ctx.globalAlpha=on?1:.4;if(on&&!opts.economy){ctx.globalAlpha=.33;circle(x,y+9*s,15*s,c);ctx.globalAlpha=1;}
   ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y+10*s,6*s,8*s,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#505a50';ctx.fillRect(x-4*s,y-2*s,8*s,6*s);}}
 function legs(cx,g,s,step,boot){var sw=Math.sin(step)*14*s;rrect(cx-30*s+sw,g-24*s,cx-4*s+sw,g,8*s,boot);rrect(cx+4*s-sw,g-24*s,cx+30*s-sw,g,8*s,boot);}
 function coat(cx,g,s,body,trim,h,hem){poly([[cx-34*s,g-h*s],[cx+34*s,g-h*s],[cx+hem*s,g-20*s],[cx-hem*s,g-20*s]],body);rrect(cx-hem*s,g-34*s,cx+hem*s,g-20*s,6*s,trim);ctx.fillStyle=trim;ctx.fillRect(cx-7*s,g-h*s,14*s,(h-34)*s);}
 function face(cx,cy,s){circle(cx,cy,30*s,'#ffd9c2');circle(cx-10*s,cy-4*s,3.5*s,'#2b2b2b');circle(cx+10*s,cy-4*s,3.5*s,'#2b2b2b');circle(cx-17*s,cy+7*s,6*s,'#ff9c9c');circle(cx+17*s,cy+7*s,6*s,'#ff9c9c');}
 function arm(sx,sy,s,a,c,glove){var ex=sx+Math.sin(a)*58*s,ey=sy+Math.cos(a)*58*s;ctx.strokeStyle=c;ctx.lineWidth=18*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(ex,ey);ctx.stroke();circle(ex,ey,10*s,glove);}
 function ded(cx,g,s,step,wave){var red='#d7263d',fur='#fff';legs(cx,g,s,step,'#8b1e1e');ctx.strokeStyle='#c9d6e8';ctx.lineWidth=7*s;ctx.beginPath();ctx.moveTo(cx-62*s,g-4*s);ctx.lineTo(cx-62*s,g-250*s);ctx.stroke();star(cx-62*s,g-262*s,16*s,'#ffd34d');
  coat(cx,g,s,red,fur,190,58);arm(cx-30*s,g-176*s,s,-.25,red,fur);arm(cx+30*s,g-176*s,s,wave!==null?2.6+wave*.35:.25,red,fur);var head=g-214*s;face(cx,head,s);
  ctx.fillStyle=fur;ctx.beginPath();ctx.moveTo(cx-30*s,head+4*s);ctx.quadraticCurveTo(cx,head+78*s,cx+30*s,head+4*s);ctx.closePath();ctx.fill();ctx.beginPath();ctx.ellipse(cx,head+11*s,18*s,5*s,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=red;ctx.beginPath();ctx.arc(cx,head-28*s,30*s,Math.PI,0);ctx.closePath();ctx.fill();rrect(cx-33*s,head-22*s,cx+33*s,head-8*s,7*s,fur);}
 function sneg(cx,g,s,step,wave){var blue='#5ba8e6',fur='#fff';legs(cx,g,s,step,'#2d5f8a');coat(cx,g,s,blue,fur,168,50);for(var i=0;i<4;i++)circle(cx+26*s,g-170*s+i*17*s,9*s,'#f2c14e');
  arm(cx-26*s,g-156*s,s,wave!==null?-2.6-wave*.35:-.25,blue,fur);arm(cx+26*s,g-156*s,s,.25,blue,fur);var head=g-192*s;circle(cx,head-4*s,32*s,'#f2c14e');face(cx,head+2*s,s);
  ctx.fillStyle=blue;ctx.beginPath();ctx.moveTo(cx-32*s,head-22*s);ctx.quadraticCurveTo(cx,head-78*s,cx+32*s,head-22*s);ctx.closePath();ctx.fill();star(cx,head-46*s,9*s,fur);}
 function bubble(ax,cy,s,W){var name=opts.name(),lines=[name?'Привет, '+name+'!':'Привет!',greeting(new Date())];ctx.font='bold '+Math.round(30*s)+'px Arial,sans-serif';var w=Math.max(ctx.measureText(lines[0]).width,ctx.measureText(lines[1]).width),pad=22*s,cx=Math.min(ax,W-w/2-pad-12*s);
  ctx.globalAlpha=.95;rrect(cx-w/2-pad,cy-46*s,cx+w/2+pad,cy+46*s,26*s,'#fff');poly([[ax-14*s,cy+44*s],[ax+14*s,cy+44*s],[ax,cy+70*s]],'#fff');ctx.globalAlpha=1;ctx.textAlign='center';ctx.fillStyle='#c8102e';ctx.fillText(lines[0],cx,cy-6*s);ctx.fillStyle='#1f3a68';ctx.fillText(lines[1],cx,cy+32*s);}
 function guests(w,h,s){if(phase<rest)return false;var t=phase-rest,center=w-175*s,from=-260*s,to=w+260*s,x,walking=true,hello=false;
  if(t<walk)x=from+(center-from)*(t/walk);else if(t<walk+stop){x=center;walking=false;hello=true;}else x=center+(to-center)*((t-walk-stop)/walk);
  var g=h-8*s,step=clock*7,bob=walking?Math.abs(Math.sin(step))*6*s:0,wave=hello?Math.sin(clock*6):null;
  if(sprites.ready){var f=walking?Math.floor(clock*8)%5:-1;sprite(sprites.ded[f<0?5:f],x-55*s,g,270*s);sprite(sprites.sneg[f<0?5:(f+2)%5],x+70*s,g,245*s);}
  else{ded(x-70*s,g-bob,s,walking?step:0,wave);sneg(x+70*s,g-(walking?Math.abs(Math.sin(step+1.5))*6*s:0),s,walking?step+1.5:0,wave);}
  if(hello)bubble(x,g-400*s,s,w);return true;}
 function sprite(img,cx,g,hh){var ww=img.width*hh/img.height;ctx.drawImage(img,cx-ww/2,g-hh,ww,hh);}
 function frame(now){raf=0;if(!running)return;var dt=last?Math.min((now-last)/1000,.1):0;last=now;clock+=dt;if(clock>3600)clock-=3600;phase+=dt;var total=rest+walk*2+stop;if(phase>total)phase-=total;
  var w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);var s=h/1080;
  for(var i=0;i<flakes.length;i++){var f=flakes[i];f.y+=f.v*dt;f.p+=dt;if(f.y-f.r>h){f.y=-f.r;f.x=Math.random()*w;}ctx.globalAlpha=.9;circle(f.x+Math.sin(f.p)*f.w,f.y,f.r,'#fff');}ctx.globalAlpha=1;
  if(opts.garland)garland(w,s);var moving=opts.guests&&guests(w,h,s*.85);
  if(moving||flakes.length)raf=requestAnimationFrame(frame);else idle=setTimeout(function(){idle=0;if(running&&!raf)raf=requestAnimationFrame(frame);},opts.economy?900:400);}
 function visibility(){running=!document.hidden;last=0;if(running&&!raf)raf=requestAnimationFrame(frame);}
 var sprites=loadSprites(opts.guests);
 resize();window.addEventListener('resize',resize);document.addEventListener('visibilitychange',visibility);visibility();
 return {stop:function(){running=false;if(raf)cancelAnimationFrame(raf);raf=0;if(idle)clearTimeout(idle);idle=0;ctx.clearRect(0,0,canvas.width,canvas.height);window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);}};
}
root.GooseNewYear={season:season,greeting:greeting,start:start};
}(window));
