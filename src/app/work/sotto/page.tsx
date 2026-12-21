import type { Metadata } from 'next';
import SottoClient from './SottoClient';
import './sotto.css';

export const metadata: Metadata = {
  title: 'Sotto · A letter from Egypt | Sananda Sengupta',
  description: 'A research-led conversational travel companion. Follow four interviews, Grice’s maxims, voice testing and the Sotto prototype.',
};

export default function SottoPage() {
  return <SottoClient />;
}
