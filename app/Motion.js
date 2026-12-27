'use client';
import {useEffect,useRef,useState} from 'react';

export function Intro(){
const [on,set]=useState(true);
useEffect(()=>{if(sessionStorage.getItem('seen')){set(false);return}
const t=setTimeout(()=>{sessionStorage.setItem('seen','1');set(false)},3600);return()=>clearTimeout(t)},[]);
return on?<div className="intro" onClick={()=>set(false)}><img src="/img/logo.png" alt="ST_JOHNSONS"/></div>:null}

export function Reel({children}){
const box=useRef(null), track=useRef(null);
useEffect(()=>{const run=()=>{const b=box.current,t=track.current;
if(!matchMedia('(min-width:801px) and (prefers-reduced-motion:no-preference)').matches){b.style.height='';t.style.transform='';return}
const far=Math.max(0,t.scrollWidth-innerWidth);b.style.height=`${far+innerHeight}px`;
t.style.transform=`translateX(${-Math.min(far,Math.max(0,-b.getBoundingClientRect().top))}px)`};
run();addEventListener('scroll',run,{passive:true});addEventListener('resize',run);addEventListener('load',run);
return()=>{removeEventListener('scroll',run);removeEventListener('resize',run);removeEventListener('load',run)}},[]);
return <section ref={box} className="reel"><div className="pin"><div ref={track} className="track">{children}</div></div></section>}

export function Film({id}){
const v=useRef(null);
useEffect(()=>{const el=v.current;el.muted=true;
if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.controls=true;return}
const o=new IntersectionObserver(([e])=>e.isIntersecting?el.play().catch(()=>{}):el.pause(),{threshold:.35});
o.observe(el);return()=>o.disconnect()},[]);
return <video ref={v} src={`/vid/${id}.mp4`} poster={`/img/${id}.jpg`} muted loop playsInline preload="none"/>}
