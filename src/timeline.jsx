import React, {useEffect, useRef} from 'react';
import {Award, Clock, Layers3, Sparkles, Workflow, ShieldCheck, GitBranch, Activity} from 'lucide-react';

const work=[
 ['Infrastructure engineering','Developed 10+ reusable Terraform golden modules and standardized templates covering 25 AWS services; managed infrastructure across 30+ AWS accounts and environments.',Layers3],
 ['AI-assisted provisioning','Automated infrastructure generation and validation across 10+ AWS environments using Kiro, reusable modules, helper scripts and REST APIs; reduced estimated manual effort by 60%.',Sparkles],
 ['Reliable delivery','Manage 20+ Jenkins and GitHub Actions pipelines across 9–10 enterprise applications, coordinating production releases for up to 5 applications per week.',Workflow],
 ['DevSecOps','Remediated 300+ security vulnerabilities across AWS infrastructure and configuration baselines.',ShieldCheck],
 ['Cloud platform modernization','Supported 30+ GitHub Cloud repository migrations, an Amazon Linux 2023 migration, and the MWAA 2.5.1 to 2.10.3 upgrade.',GitBranch],
 ['Cloud operations','Implemented CloudWatch dashboards, alarms and log monitoring; collaborated on troubleshooting and root cause analysis. Automated resource scheduling, saving about $500 per month.',Activity]
];
export default function Career({enabled}){
 const rail=useRef(null);
 useEffect(()=>{
   if(!enabled||!rail.current)return;
   let frame=0;
   const update=()=>{frame=0;const {top,height}=rail.current.getBoundingClientRect();const ratio=Math.max(0,Math.min(1,(innerHeight*.65-top)/Math.max(1,height)));rail.current.style.setProperty('--timeline-progress',ratio)};
   const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
   update();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
   const observer=new ResizeObserver(schedule);observer.observe(rail.current);
   return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);observer.disconnect();if(frame)cancelAnimationFrame(frame)};
 },[enabled]);
 return <section id="experience" className="section shell">
   <div className="section-heading"><h2>Experience<span className="heading-dot">.</span></h2><p>Practical engineering across infrastructure, delivery and cloud operations.</p></div>
   <div className="career-rail" ref={rail}>
     <article className="career-entry">
       <div className="career-marker"><Clock size={20}/></div>
       <div className="career-date">FEB 2024 — PRESENT</div>
       <div className="experience-card">
         <div className="experience-header"><div className="company-icon"><span>accenture</span><span className="accenture-chevron">›</span></div><div><h3>Cloud DevOps Engineer</h3><span className="muted">Accenture · Hyderabad, India</span></div><span className="date-pill"><span className="status-dot"/> Current role</span></div>
         <div className="experience-grid">{work.map(([t,d,I])=><div className="experience-item" key={t}><I size={21} aria-hidden="true"/><div><h4>{t}</h4><p>{d}</p></div></div>)}</div>
       </div>
     </article>
     <article className="career-entry">
       <div className="career-marker"><Award size={20}/></div>
       <div className="career-date">2019 — 2023</div>
       <div className="career-education"><div className="company-icon education-logo"><img src={import.meta.env.BASE_URL+'logos/cmrit.webp'} alt="" width="240" height="202" loading="lazy" decoding="async"/></div><div><h3>Bachelor of Technology</h3><p>CMR Institute of Technology</p></div></div>
     </article>
   </div>
 </section>
}
