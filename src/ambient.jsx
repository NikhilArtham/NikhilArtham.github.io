import React, {useEffect, useRef} from 'react';
import './ambient.css';

// Decorative, local-only lighting. Pointer and scroll input are damped in one
// animation frame loop; the loop sleeps as soon as the lights settle.
export default function AmbientLighting({enabled}){
 const pointerLight=useRef(null);
 const scrollLight=useRef(null);
 useEffect(()=>{
   const pointer=pointerLight.current, plane=scrollLight.current;
   if(!enabled||!pointer||!plane)return;
   const mouseQuery=window.matchMedia('(any-pointer: fine)');
   let width=window.innerWidth,height=window.innerHeight,frame=0,lastTime=0;
   let hasPointer=false;
   let mouseX=width*.67,mouseY=height*.59;
   let x=mouseX,y=mouseY,sx=0,sy=0,scrollX=0,scrollY=0;
   const defaultPointer=()=>{mouseX=width*.67;mouseY=height*.59};
   function readScroll(){
     const scroll=Math.max(0,window.scrollY);
     // Gentle parallax, rather than moving a light by the full page scroll.
     scrollX=Math.sin(scroll/860)*Math.min(width*.12,150);
     scrollY=Math.sin(scroll/570)*Math.min(height*.13,95);
   }
   function draw(now){
     frame=0;
     const dt=lastTime?Math.min(50,now-lastTime):16.7;
     lastTime=now;
     const easing=1-Math.exp(-dt/135);
     const targetX=mouseX+scrollX*.35;
     const targetY=mouseY+scrollY*.45;
     x+=(targetX-x)*easing;y+=(targetY-y)*easing;
     sx+=(scrollX-sx)*easing;sy+=(scrollY-sy)*easing;
     pointer.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) translate(-50%,-50%)`;
     plane.style.transform=`translate3d(${sx.toFixed(2)}px,${sy.toFixed(2)}px,0)`;
     if(Math.max(Math.abs(targetX-x),Math.abs(targetY-y),Math.abs(scrollX-sx),Math.abs(scrollY-sy))>.2){
       frame=requestAnimationFrame(draw);
     }else{
       lastTime=0;
     }
   }
   function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
   function onPointer(event){
     if(!mouseQuery.matches||event.pointerType==='touch')return;
     hasPointer=true;mouseX=event.clientX;mouseY=event.clientY;schedule();
   }
   function resetPointer(){
     hasPointer=false;defaultPointer();schedule();
   }
   function onPointerOut(event){if(!event.relatedTarget)resetPointer()}
   function onScroll(){readScroll();schedule()}
   function onResize(){
     width=window.innerWidth;height=window.innerHeight;
     if(!hasPointer)defaultPointer();
     else {mouseX=Math.min(width,mouseX);mouseY=Math.min(height,mouseY)}
     onScroll();
   }
   function onPointerCapability(){if(!mouseQuery.matches)resetPointer()}
   readScroll();schedule();
   window.addEventListener('pointermove',onPointer,{passive:true});
   window.addEventListener('pointerout',onPointerOut,{passive:true});
   window.addEventListener('blur',resetPointer);
   window.addEventListener('scroll',onScroll,{passive:true});
   window.addEventListener('resize',onResize,{passive:true});
   mouseQuery.addEventListener('change',onPointerCapability);
   return ()=>{
     if(frame)cancelAnimationFrame(frame);
     window.removeEventListener('pointermove',onPointer);
     window.removeEventListener('pointerout',onPointerOut);
     window.removeEventListener('blur',resetPointer);
     window.removeEventListener('scroll',onScroll);
     window.removeEventListener('resize',onResize);
     mouseQuery.removeEventListener('change',onPointerCapability);
     pointer.style.removeProperty('transform');
     plane.style.removeProperty('transform');
   };
 },[enabled]);
 return <div className="ambient-lighting" data-animated={enabled?'true':'false'} aria-hidden="true">
   <div ref={scrollLight} className="ambient-plane">
     <div className="ambient-pool ambient-pool-emerald"/>
     <div className="ambient-pool ambient-pool-jade"/>
     <div className="ambient-pool ambient-pool-sage"/>
   </div>
   <div ref={pointerLight} className="ambient-pointer"/>
   <div className="ambient-vignette"/>
 </div>
}
