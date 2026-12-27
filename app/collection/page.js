import Link from 'next/link';
import {looks} from '@/data/looks';
import Card from '../Card';
export const metadata={title:'Collection | ST_JOHNSONS'};
export default function Collection(){return(<main className="wrap top"><h1>The collection</h1>
<p><Link className="btn ghost" href="/present">Start presentation</Link></p>
<div className="grid">{looks.map(l=><Card key={l.id} look={l}/>)}</div></main>)}
