'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import ArchiveSection from '@/components/ArchiveSection';

export default function ArchivePage() {
  const [toastMsg, setToastMsg] = useState('');
  const timerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToastMsg(''), 1800);
  };

  return (
    <>
      <nav className="nav" aria-label="Main">
        <Link className="me" href="/">
          Sananda Sengupta
        </Link>
        <ul>
          <li>
            <Link href="/#work">Work</Link>
          </li>
          <li>
            <Link href="/archive" className="on" aria-current="page">
              Archive
            </Link>
          </li>
          <li>
            <a
              href="#resume"
              className="pill js-resume"
              onClick={(e) => {
                e.preventDefault();
                showToast('Your resume PDF opens here.');
              }}
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
      <div className={`toast${toastMsg ? ' on' : ''}`} id="toast" role="status">
        {toastMsg}
      </div>
      <ArchiveSection />
    </>
  );
}
