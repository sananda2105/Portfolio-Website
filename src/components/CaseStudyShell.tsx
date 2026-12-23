import Link from 'next/link';
import '@/app/work/smp/case-study.css';

// Static exhibition layout: no scroll listeners or animation state.
export default function CaseStudyShell({children}: {children: React.ReactNode}) {
  return <div className="smp-root" id="top">
    <header className="smp-header"><nav className="smp-wrap" aria-label="Portfolio navigation"><Link href="/#work">← Sananda Sengupta</Link><a href="#outcome">View outcome ↓</a></nav></header>
    <main>{children}</main>
  </div>;
}
