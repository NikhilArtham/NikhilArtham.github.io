import {useEffect, useRef, useState} from 'react';

const reducedQuery = '(prefers-reduced-motion: reduce)';
export function useMotionPreference(){
  const [reduced,setReduced]=useState(()=>window.matchMedia(reducedQuery).matches);
  const [paused,setPaused]=useState(()=>{try{return localStorage.getItem('nikhil-motion')==='paused'}catch{return false}});
  useEffect(()=>{
    const query=window.matchMedia(reducedQuery);
    const update=()=>setReduced(query.matches);
    query.addEventListener('change',update);
    return ()=>query.removeEventListener('change',update);
  },[]);
  useEffect(()=>{
    document.documentElement.dataset.motion=reduced||paused?'off':'on';
    try{localStorage.setItem('nikhil-motion',paused?'paused':'on')}catch{}
  },[reduced,paused]);
  return {enabled:!reduced&&!paused,reduced,paused,toggle:()=>setPaused(p=>!p)};
}
export function useTheme(){
  const [theme,setTheme]=useState(()=>document.documentElement.dataset.theme==='navy'?'navy':'emerald');
  useEffect(()=>{
    document.documentElement.dataset.theme=theme;
    const meta=document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content',theme==='navy'?'#07101f':'#090e0d');
    try{localStorage.setItem('nikhil-theme',theme)}catch{}
  },[theme]);
  return [theme,setTheme];
}
export function useScrollEffects(enabled){
  const progress=useRef(null);
  useEffect(()=>{
    let frame=0;
    const update=()=>{
      frame=0;
      const max=document.documentElement.scrollHeight-window.innerHeight;
      const ratio=max>0?Math.max(0,Math.min(1,window.scrollY/max)):0;
      if(progress.current)progress.current.style.transform='scaleX('+ratio+')';
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    const sizeObserver=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
    if(sizeObserver)sizeObserver.observe(document.body);
    return ()=>{if(frame)cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);sizeObserver?.disconnect()};
  },[]);
  useEffect(()=>{
    if(!enabled||!('IntersectionObserver' in window))return;
    const nodes=[...document.querySelectorAll('.section-heading,.metric,.core-tech,.experience-item,.project-card,.cert-card,.award-card,.about,.contact-box')];
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');entry.target.classList.add('reveal-enter');entry.target.dataset.revealed='true';observer.unobserve(entry.target)}
      }
    },{threshold:0.04,rootMargin:'0px 0px -12px 0px'});
    nodes.forEach((node)=>{
      if(node.getBoundingClientRect().top>window.innerHeight&&!node.dataset.revealed){
        node.classList.add('reveal-pending');observer.observe(node);
      }
    });
    return ()=>{observer.disconnect();nodes.forEach(node=>{node.classList.remove('reveal-pending','reveal-enter')})};
  },[enabled]);
  return progress;
}
export function useTypedCommand(command,enabled){
  const [typed,setTyped]=useState(command);
  useEffect(()=>{
    if(!enabled){setTyped(command);return}
    let i=0;
    setTyped('');
    let id=window.setInterval(()=>{
      i++;
      setTyped(command.slice(0,i));
      if(i>=command.length)window.clearInterval(id);
    },42);
    return ()=>window.clearInterval(id);
  },[command,enabled]);
  return typed;
}
export function useCountUp(value,enabled){
  const ref=useRef(null);
  const [display,setDisplay]=useState(value);
  const played=useRef(false);
  useEffect(()=>{
    if(!enabled||played.current||!('IntersectionObserver' in window)){setDisplay(value);return}
    let frame=0;
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      observer.disconnect();
      played.current=true;
      const pattern=/\d+/g;
      const start=performance.now();
      const draw=(now)=>{
        const progress=Math.min(1,(now-start)/850);
        const eased=1-Math.pow(1-progress,3);
        setDisplay(progress===1?value:value.replace(pattern,n=>String(Math.round(Number(n)*eased))));
        if(progress<1)frame=requestAnimationFrame(draw);
      };
      frame=requestAnimationFrame(draw);
    },{threshold:0.35});
    if(ref.current)observer.observe(ref.current);
    return ()=>{observer.disconnect();if(frame)cancelAnimationFrame(frame)};
  },[value,enabled]);
  return [ref,display];
}
