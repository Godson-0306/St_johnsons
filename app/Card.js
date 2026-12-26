import Link from 'next/link';
export default function Card({look}){return(<Link className="card" href={`/collection/${look.id}`}>
<figure><img src={`/img/${look.id}.jpg`} alt={look.name} loading="lazy"/></figure>
<span>{look.name}{look.video&&<em>Film</em>}</span></Link>)}
