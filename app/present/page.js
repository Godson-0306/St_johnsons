'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {looks} from '@/data/looks';
export default function Present(){
const [i,set]=useState(0); const l=looks[i];
const step=d=>set(x=>(x+d+looks.length)%looks.length);
useEffect(()=>{const k=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
useEffect(()=>{if(l.video)return;const t=setTimeout(()=>step(1),6000);return()=>clearTimeout(t)},[i]);
return(<div className="stage">
<div key={l.id} className="slide">{l.video?<video src={`/vid/${l.id}.mp4`} autoPlay muted playsInline onEnded={()=>step(1)}/>:<img src={`/img/${l.id}.jpg`} alt={l.name}/>}</div>
<img className="mark" src="/img/logo.png" alt="ST_JOHNSONS"/>
<div className="bar"><span>{l.name}</span><button onClick={()=>step(-1)}>Previous</button><button onClick={()=>step(1)}>Next</button>
<button onClick={()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}>Full screen</button><Link href="/collection">Exit</Link></div></div>)}
