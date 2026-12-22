import type { Metadata } from 'next';
import EchoClient from './EchoClient';
import './echo.css';

export const metadata: Metadata = {
  title: 'Echo Chambers — Sananda Sengupta',
  description: 'A research-led mobile experience exploring emotional regulation, curated listening and the tension between sound and silence.',
};
export default function EchoChambersPage() {
  return <EchoClient />;
}
