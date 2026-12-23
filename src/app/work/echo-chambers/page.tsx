import type { Metadata } from 'next';
import EchoClient from './EchoClient';
import './echo.css';

export const metadata: Metadata = {
  title: 'Echo Chambers — Sananda Sengupta',
  description: 'A research-led product design case study exploring emotional regulation, listening habits and human-curated music.',
};

export default function EchoChambersPage() { return <EchoClient />; }
