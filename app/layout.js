import Link from 'next/link';
import './globals.css';
export const metadata={title:'ST_JOHNSONS | Zuriel',description:'Style, confidence and excellence in menswear, made in Aba.'};
export default function Layout({children}){return(<html lang="en"><head>
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Manrope:wght@300;400;600&display=swap" rel="stylesheet"/>
</head><body>
<header><Link href="/"><img src="/img/logo.png" alt="ST_JOHNSONS"/></Link>
<nav><Link href="/#about">About</Link><Link href="/#mission">Vision</Link><Link href="/collection">Collection</Link><Link href="/#contact">Contact</Link></nav></header>
{children}
<footer id="contact"><img src="/img/logo.png" alt="ST_JOHNSONS Zuriel"/>
<address>No 50 St. Michael’s Road,<br/>Aba, Abia State</address>
<p><a href="tel:+2348134130076">+234 813 413 0076</a><br/><a href="https://wa.me/2349014414707">WhatsApp +234 901 441 4707</a></p>
<p><a href="https://instagram.com/official.st.johnsons">Instagram: official.st.johnsons</a><br/><a href="https://tiktok.com/@st_johnsons">TikTok: st_johnsons</a></p>
<small>© 2026 ST_JOHNSONS. We are not just creating clothes; we are creating an identity.</small></footer>
</body></html>)}
