import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Script from 'next/script';

// The export publishes the standalone document at /. Reuse its markup
// when a case study routes home through the Next client router.
export default function HomePage() {
  const source = readFileSync(join(process.cwd(), 'homepage/index.html'), 'utf8');
  const body = source.split('<body>')[1].split('</body>')[0];
  return <>
    <link rel="stylesheet" href="/styles.css" />
    <div dangerouslySetInnerHTML={{ __html: body }} />
    <Script src="/script.js" strategy="afterInteractive" />
  </>;
}
