import Link from 'next/link';
import {notFound} from 'next/navigation';
import {looks,wa} from '@/data/looks';
export const generateStaticParams=()=>looks.map(({id})=>({id}));
export default async function Look({params}){
const {id}=await params; const i=looks.findIndex(l=>l.id===id); if(i<0) notFound();
const l=looks[i], n=looks.length;
return(<main className="look" key={l.id}>
{l.video?<video src={`/vid/${id}.mp4`} poster={`/img/${id}.jpg`} controls playsInline preload="metadata"/>:<img src={`/img/${id}.jpg`} alt={l.name}/>}
<div><h1>{l.name}</h1><p>{l.note}</p>
<a className="btn" href={wa(`Hello ST_JOHNSONS, I am interested in the ${l.name}.`)}>Enquire on WhatsApp</a>
<p className="pager"><Link href={`/collection/${looks[(i-1+n)%n].id}`}>Previous</Link><Link href="/collection">All looks</Link><Link href={`/collection/${looks[(i+1)%n].id}`}>Next</Link></p></div></main>)}
