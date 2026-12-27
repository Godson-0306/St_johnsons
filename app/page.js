import Link from 'next/link';
import {looks,wa} from '@/data/looks';
import {Intro,Reel,Film} from './Motion';
const find=id=>looks.find(l=>l.id===id);
export default function Home(){return(<main>
<Intro/>
<section className="hero">
{['brown','grey','floral'].map(id=><Link key={id} href={`/collection/${id}`} className="panel"><img src={id==='brown'?'/img/brown-hero.jpg':`/img/${id}.jpg`} alt={find(id).name}/></Link>)}
<div className="title"><img src="/img/logo.png" alt="ST_JOHNSONS Zuriel"/><h1>Style, confidence and excellence.</h1>
<Link className="btn" href="/collection">View the collection</Link></div></section>
<blockquote>Fashion is an identity, not just an appearance.</blockquote>
<section id="about" className="split"><img src="/img/brown.jpg" alt="Beaded asymmetric suit"/><div>
<h2>More than fashion</h2>
<p>ST_JOHNSONS is a luxurious fashion brand driven by creativity, craftsmanship and a passion for timeless style. We believe fashion is more than just what you wear; it is an expression of identity, confidence and individuality.</p>
<p>From carefully selected fabrics to thoughtful detailing and refined finishing, every design reflects our commitment to quality. At ST_JOHNSONS, every detail matters, every design tells a story, and every man deserves to look and feel exceptional.</p></div></section>
<section id="mission" className="split wine"><div>
<h2>Our mission</h2><p>To create exceptional men’s fashion that combines creativity, quality craftsmanship and timeless elegance. Our mission is to design distinctive pieces that inspire confidence, celebrate individuality and elevate the way modern men express themselves through fashion. We are committed to delivering excellence in design, fabric selection, detailing and finishing while maintaining a standard that reflects sophistication and class.</p>
<h2>Our vision</h2><p>To become a distinguished and internationally recognised fashion house, celebrated for redefining men’s fashion through innovation, originality and timeless sophistication. We aspire to build a brand that goes beyond clothing, creating a lasting identity and setting new standards in style, quality and excellence while inspiring confidence in every man who wears ST_JOHNSONS.</p></div>
<img src="/img/wine.jpg" alt="Wine waistcoat with embroidered rose vine"/></section>
<Reel><div className="lead"><h2>The runway</h2><p>Keep scrolling.</p></div>
{['wine','splatter','white','rose','crystal','yellow'].map(id=><Link key={id} className="shot" href={`/collection/${id}`}><img src={`/img/${id}.jpg`} alt={find(id).name}/><span>{find(id).name}</span></Link>)}</Reel>
<section className="wrap films"><h2>See it move</h2><div>{['runway','teal','regal'].map(id=><Link key={id} href={`/collection/${id}`}><Film id={id}/></Link>)}</div></section>
<section className="order"><h2>Your next entrance starts here.</h2>
<a className="btn" href={wa('Hello ST_JOHNSONS, I would like to have an outfit made.')}>Order on WhatsApp</a> <Link className="btn ghost" href="/collection">See all {looks.length} looks</Link></section>
</main>)}
