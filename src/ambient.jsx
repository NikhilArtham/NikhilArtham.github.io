import React from 'react';
import './ambient.css';

// CSS-only atmospheric lighting anchored to the viewport. No pointer or scroll listeners.
export default function AmbientLighting({enabled}){
 return <div className="ambient-lighting" data-animated={enabled?'true':'false'} aria-hidden="true">
   <div className="ambient-plane">
     <div className="ambient-pool ambient-pool-emerald"/>
     <div className="ambient-pool ambient-pool-jade"/>
     <div className="ambient-pool ambient-pool-sage"/>
   </div>
   <div className="ambient-halo"/>
   <div className="ambient-vignette"/>
 </div>
}
