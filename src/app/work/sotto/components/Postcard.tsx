import Link from 'next/link';
import { art } from '../content';

export default function Postcard() {
  return <>
    <nav aria-label="Portfolio navigation">
      <Link className="home-link" href="/#work">← Sananda Sengupta</Link>
      <a href="#s6">View the app ↓</a>
    </nav>
    <div className="postcard">
      <div className="print">
        <div aria-hidden="true" dangerouslySetInnerHTML={{__html: art.art.replace('<svg ', '<svg preserveAspectRatio="none" ')}} />
        <h1>sotto</h1>
        <div className="label">GIZA · 29.979° N &nbsp; 31.134° E</div>
      </div>
      <div className="back">
        <div className="stamp"><div aria-hidden="true" dangerouslySetInnerHTML={{__html:art.stamp}}/><span>AUG 2026</span></div>
        <div><small>POSTCARD FROM EGYPT</small><h2>Wish I’d asked while I was there.</h2><p>A voice companion for the questions that come up along the way.</p></div>
        <a className="next" href="#s1">Read my letter <b>↓</b></a>
      </div>
    </div>
  </>
}
