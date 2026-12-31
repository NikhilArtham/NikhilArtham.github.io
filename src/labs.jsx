import React, {useEffect, useState} from 'react';
import {ArrowRight, CheckCircle2, Circle, Clock3, Code2, Cloud, GitBranch, Layers3, Play, RotateCcw, ShieldCheck, Sparkles, Terminal, Workflow, Activity, AlertTriangle} from 'lucide-react';

const environments=['Development','QA','Production'];
const delivery=[
 {name:'Source',icon:GitBranch,log:'Checked out an illustrative application change.'},
 {name:'Build & test',icon:Workflow,log:'Built the application and passed unit checks.'},
 {name:'Plan & review',icon:ShieldCheck,log:'Terraform validation and policy checks passed; simulated plan reviewed.'},
 {name:'Deploy',icon:Cloud,log:'Simulated infrastructure and application deployment completed.'},
 {name:'Observe',icon:Activity,log:'Health checks passed; monitoring is ready.'}
];
const provisioning=[
 {name:'Request',icon:Sparkles,log:'Parsed the selected infrastructure requirement.'},
 {name:'Select modules',icon:Layers3,log:'Matched requirement to reusable module patterns.'},
 {name:'Generate IaC',icon:Code2,log:'Generated an illustrative configuration.'},
 {name:'Validate',icon:ShieldCheck,log:'Checked input types and security requirements.'},
 {name:'Review plan',icon:Terminal,log:'Prepared a review-only plan. No infrastructure applied.'}
];
const resources={
 'Secure storage':{module:'s3_secure',summary:'Private bucket • encryption • public access blocked',inputs:'  environment = "ENV"\n  encryption_enabled = true\n  block_public_access = true'},
 'Application network':{module:'vpc_standard',summary:'VPC • private subnets • controlled routing',inputs:'  environment = "ENV"\n  cidr_block = "10.0.0.0/16"\n  private_subnets = true'},
 'Application role':{module:'iam_role',summary:'IAM role • scoped permissions • least privilege',inputs:'  environment = "ENV"\n  role_name = "example-app-role"\n  policy_profile = "least-privilege"'}
};

export default function Labs({enabled}){
 const [mode,setMode]=useState('delivery');
 return <section id="lab" className="section shell lab-section">
   <div className="section-heading"><h2>Engineering lab<span className="heading-dot">.</span></h2><p>Explore how cloud delivery and AI-assisted infrastructure provisioning work. Both demos are illustrative, run entirely in your browser, and never access live cloud resources.</p></div>
   <div className="lab-switch" role="group" aria-label="Choose a simulation">
     <button type="button" aria-pressed={mode==='delivery'} onClick={()=>setMode('delivery')}><Workflow size={18}/> CI/CD delivery</button>
     <button type="button" aria-pressed={mode==='ai'} onClick={()=>setMode('ai')}><Sparkles size={18}/> AI provisioning</button>
   </div>
   <Simulator key={mode} mode={mode} enabled={enabled}/>
 </section>
}

function Simulator({mode,enabled}){
 const ai=mode==='ai', stages=ai?provisioning:delivery;
 const [environment,setEnvironment]=useState('Development');
 const [scenario,setScenario]=useState('success');
 const [resource,setResource]=useState('Secure storage');
 const [phase,setPhase]=useState('idle');
 const [step,setStep]=useState(0);
 const [logs,setLogs]=useState([]);
 const running=phase==='running', complete=phase==='complete', blocked=phase==='blocked';
 useEffect(()=>{
   if(!running)return;
   const timer=setTimeout(()=>{
     if(!ai&&scenario==='failure'&&step===2){
       setLogs(old=>[...old,{kind:'blocked',text:'Policy check failed: public access detected. Deployment stopped before provisioning.'}]);
       setPhase('blocked');return;
     }
     setLogs(old=>[...old,{kind:'ok',text:stages[step].log}]);
     if(step===stages.length-1){setStep(stages.length);setPhase('complete')}else setStep(i=>i+1);
   },enabled?650:140);
   return ()=>clearTimeout(timer);
 },[running,step,scenario,ai,stages,enabled]);
 function run(){setLogs([{kind:'info',text:ai?'Requested '+resource+' in '+environment+'.':'Started '+environment+' delivery simulation.'}]);setStep(0);setPhase('running')}
 function reset(){setPhase('idle');setStep(0);setLogs([])}
 const status=running?'Running':complete?(ai?'Ready for review':'Checks passed'):blocked?'Blocked':'Ready';
 const completion=step/stages.length*100;
 const selected=resources[resource];
 const code='// Illustrative module interface; not deployable\nmodule "'+selected.module+'" {\n  source = "./modules/'+selected.module+'"\n'+selected.inputs.replace('ENV',environment.toLowerCase())+'\n}';
 return <div className="lab-panel">
   <div className="lab-top"><div><h3>{ai?'Architecture to infrastructure':'From commit to production'}</h3><p>{ai?'Choose a sample requirement and inspect a generated module example.':'Run an end-to-end delivery or test a policy gate that blocks it.'}</p></div><div className={'lab-status '+phase} role="status"><span/>{status}</div></div>
   <div className="lab-controls">
     <label>Environment<select value={environment} disabled={running} onChange={e=>{setEnvironment(e.target.value);reset()}}>{environments.map(env=><option key={env}>{env}</option>)}</select></label>
     {ai?<label>Requirement<select value={resource} disabled={running} onChange={e=>{setResource(e.target.value);reset()}}>{Object.keys(resources).map(r=><option key={r}>{r}</option>)}</select></label>:<label>Scenario<select value={scenario} disabled={running} onChange={e=>{setScenario(e.target.value);reset()}}><option value="success">Successful release</option><option value="failure">Security gate failure</option></select></label>}
     <div className="lab-buttons"><button className="button primary" type="button" onClick={run} disabled={running}><Play size={16}/>{running?'Running…':ai?'Generate plan':'Run deployment'}</button><button className="button secondary lab-reset" type="button" onClick={reset} disabled={phase==='idle'} aria-label="Reset simulation"><RotateCcw size={17}/></button></div>
   </div>
   <div className="lab-progress" role="progressbar" aria-label="Simulation completion" aria-valuenow={Math.round(completion)}><div style={{width:completion+'%'}}/></div>
   <ol className="lab-stages" aria-label="Simulation stages">{stages.map((s,i)=>{
     const state=i<step?'passed':i===step&&blocked?'failed':i===step&&running?'current':'waiting';
     return <li key={s.name} className={'lab-stage '+state}><s.icon size={24} strokeWidth={1.7} aria-hidden="true"/><strong>{s.name}</strong><span>{state==='passed'?<CheckCircle2 size={13}/>:state==='failed'?<AlertTriangle size={13}/>:state==='current'?<Clock3 size={13}/>:<Circle size={12}/>} {state==='passed'?'Passed':state==='failed'?'Blocked':state==='current'?'Running':'Pending'}</span>{i<stages.length-1&&<ArrowRight className="lab-arrow" size={15} aria-hidden="true"/>}</li>
   })}</ol>
   <div className={'lab-output-grid '+(ai?'with-code':'')}>
     <div className="lab-terminal"><div className="lab-terminal-bar"><Terminal size={15}/> {ai?'provisioning.log':'deployment.log'}</div><div className="lab-log" role="log" aria-label="Simulation log" aria-live="polite">{logs.length===0?<span className="lab-placeholder">$ Waiting for simulation…</span>:logs.map((l,i)=><div key={i} className={l.kind}><span>{l.kind==='ok'?'[OK]':l.kind==='blocked'?'[STOP]':'[INFO]'}</span> {l.text}</div>)}</div></div>
     {ai&&<div className="lab-terminal"><div className="lab-terminal-bar"><Code2 size={15}/> module-example.tf</div><div className="lab-code">{complete?<><pre>{code}</pre><small>{selected.summary}</small></>:<span className="lab-placeholder">Generate a plan to inspect the sample module.</span>}</div></div>}
   </div>
   <div className="lab-foot">{blocked?'The policy gate prevented deployment. Reset or select a successful scenario to try again.':complete?(ai?'Plan ready for human review. No Terraform apply was executed.':'Simulation complete. No AWS resources were modified.'):'Simulation only · no live cloud access or external AI calls.'}</div>
 </div>
}
