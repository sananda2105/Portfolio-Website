'use client';
import {useRef} from 'react';
import Link from 'next/link';
import {art} from './content';
import Postcard from './components/Postcard';
import TravelLetter from './components/TravelLetter';
import useScrollMotion from './hooks/useScrollMotion';
export default function SottoClient(){
 const ref=useRef<HTMLDivElement>(null);useScrollMotion(ref);
 return <div className="sotto-root" id="top" ref={ref}>
 <div className="bg-parallax" aria-hidden="true" dangerouslySetInnerHTML={{__html:art.topo}}/>
 <main className="wrap"><Postcard/><TravelLetter/><footer className="next"><a href="#top">Back to the postcard ↑</a><Link href="/#work">All case studies ↗</Link><span>SS / AUG 2026</span></footer></main>
 </div>
}
