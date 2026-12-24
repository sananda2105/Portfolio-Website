import type { Metadata } from 'next';
import KintsugiClient from './KintsugiClient';
import './kintsugi.css';

export const metadata: Metadata = {
 title: 'Kintsugi | Sananda Sengupta',
 description: 'A behaviour-design exploration into turning repair into identity, creativity and pride.',
};
export default function KintsugiPage(){ return <KintsugiClient/>; }
