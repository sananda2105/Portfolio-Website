import type { Metadata } from 'next';
import Link from 'next/link';
import CaseStudyShell from '@/components/CaseStudyShell';

export const metadata: Metadata = {
  title: 'A change that sticks · Sananda Sengupta',
  other: { 'project-role': 'Field Researcher' },
  description: 'Exploring how sustainable menstrual products can be a viable option for women in rural Rajasthan through field research, narrative exploration, observation and on-ground testing.',
};

const assets = '/assets/work/smp/';
const barriers = [
  ['01.', 'Lack of privacy.', 'Privacy was a major concern when washing and drying menstrual cloths.'],
  ['02.', 'Disposal anxiety', 'Women expressed confusion and stress around disposing used menstrual products.'],
  ['03.', 'Awareness gap', 'They lacked information about reusable alternatives and their care.'],
];
const people = [
  ['Riya', '17', 'Student', 'I cant dry menstrual cloths outside.'],
  ['Sunita', '34', 'Homemaker', 'If I burn them, there’s smoke. If I bury them the animals dig it up.'],
  ['Anita', '40', 'Facilitator', 'People stop listening the moment the topic is uncomfortable.'],
];
const qualities = [
  ['Private.', 'Can be read in private.'],
  ['Portable.', 'Easy to carry, easy to keep.'],
  ['Revisitable', 'Information that can be revisited.'],
];

// Original, flat cut-paper motifs. These frame the campaign; they are not
// campaign assets. All colors are inherited from the existing deck palette.
function GardenBloom({className = ''}: {className?: string}) {
  return <svg className={'smp-garden-art '+className} viewBox="0 0 420 460" aria-hidden="true" focusable="false">
    <path className="smp-stem" d="M210 460 C217 356 273 307 218 209" fill="none" strokeWidth="9" strokeLinecap="round"/>
    <path className="smp-leaf" d="M224 365 C149 379 82 339 72 270 C148 266 218 299 224 365Z"/>
    <path className="smp-leaf" d="M246 316 C261 251 320 213 375 225 C369 288 317 327 246 316Z"/>
    <g className="smp-petals">
      <path d="M206 205 C92 216 39 167 49 109 C60 52 142 68 206 205Z"/>
      <path d="M206 205 C116 99 145 12 204 13 C268 14 285 101 206 205Z"/>
      <path d="M206 205 C267 65 356 55 373 116 C390 180 305 225 206 205Z"/>
      <path d="M206 205 C306 171 374 205 363 263 C351 323 265 283 206 205Z"/>
      <path d="M206 205 C146 290 64 322 47 261 C31 201 115 171 206 205Z"/>
    </g>
    <circle className="smp-flower-center" cx="206" cy="205" r="27"/>
  </svg>;
}

function GardenSeed({className = ''}: {className?: string}) {
  return <svg className={'smp-garden-art '+className} viewBox="0 0 300 290" aria-hidden="true" focusable="false">
    <path className="smp-seed-shell" d="M150 281 C44 264 9 193 33 114 C53 49 108 29 150 8 C195 28 248 50 270 114 C295 192 254 264 150 281Z"/>
    <path className="smp-seed-core" d="M150 245 C93 219 91 167 116 124 C130 100 145 79 150 55 C155 79 170 100 184 124 C209 167 207 219 150 245Z"/>
  </svg>;
}

function GardenCurve({className = ''}: {className?: string}) {
  return <svg className={'smp-garden-curve '+className} viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M0 108 C210 108 229 2 464 36 S767 151 936 95 S1100 15 1200 34 V150 H0Z" fill="currentColor"/>
  </svg>;
}

export default function SmpCaseStudyPage() {
  return (
    <CaseStudyShell>
      <section className="smp-section smp-cover" aria-labelledby="smp-title">
        <div className="smp-wrap smp-hero-grid">
          <div className="smp-hero-copy"><h1 id="smp-title" className="smp-display smp-title">Sustainable<br/>menstrual<br/>products<br/>awareness<br/>campaign</h1>
          <div className="smp-cover-bottom">
            <div className="smp-cover-overview"><p className="smp-body">Exploring how sustainable menstrual products can be a viable option for women in rural Rajasthan through field research, narrative exploration, observation and on-ground testing.</p><dl className="smp-role"><dt>Role</dt><dd>Field Researcher</dd></dl></div>
          </div></div>
          <div className="smp-hero-art"><GardenBloom/><p className="smp-display smp-tag">A change<br/>that sticks</p></div>
        </div>
      </section>
      <nav className="smp-index smp-wrap" aria-label="Case study sections">
        <a href="#assumption">The assumption</a><a href="#research">What we found</a><a href="#reframing">Reframing</a><a href="#approaches">Exploring approaches</a><a href="#testing">Testing</a><a href="#trying-again">Trying again</a><a href="#outcome">The outcome</a>
      </nav>

      <section className="smp-section smp-assumption" id="assumption">
        <div className="smp-wrap">
          <p className="smp-kicker">The assumption.</p>
          <h2 className="smp-subhead">The answer seemed obvious.</h2>
          <div className="smp-cross smp-display" aria-label="Access, crossed out"><span>Access.</span><i aria-hidden="true"/><i aria-hidden="true"/></div>
          <p className="smp-kicker smp-conversation">The first conversation<br/>changed everything</p>
          <div className="smp-quote-garden"><blockquote className="smp-quote">“We already use pads.”</blockquote><GardenSeed className="smp-quote-seed"/></div>
        </div>
      </section>

      <section className="smp-section smp-research-section" id="research">
        <GardenCurve className="smp-to-dark"/>
        <div className="smp-wrap">
          <p className="smp-kicker">What we found</p>
          <div className="smp-research">
            <div>
              <h2 className="smp-display smp-heading">There wasn’t an access gap.</h2>
              <h2 className="smp-display smp-heading smp-barrier-heading">The barriers are quiet.<br/><span className="smp-red-text">But deep.</span></h2>
              <p className="smp-body">Through conversations, and observations, three barriers kept showing up.</p>
            </div>
            <div className="smp-note-stack" data-reveal="fan">
              {barriers.map(([num,title,body],i)=><article className={'smp-note smp-note-'+i} key={num} data-fan={i}>
                <span className="smp-note-num">{num}</span><h3>{title}</h3><p>{body}</p>
              </article>)}
            </div>
          </div>
          <div className="smp-people">
            {people.map(([name,age,role,quote],i)=><article className={'smp-person smp-person-'+i} key={name}>
              <h3>{name}</h3><p>{age}<br/>{role}</p>
              <blockquote><span aria-hidden="true">“</span>{quote}</blockquote>
            </article>)}
          </div>
        </div>
      </section>

      <section className="smp-section smp-dark" id="reframing">
        <div className="smp-wrap">
          <p className="smp-kicker">Reframing.</p>
          <h2 className="smp-display smp-heading">The question changed.</h2>
          <div className="smp-reframe-intro"><p>At first, the goal was to improve access to menstrual products.</p><p>Research revealed a different challenge. Awareness needed to address the realities of using them.</p></div>
          <div className="smp-question-bed"><p className="smp-hmw">How might we create culturally sensitive, easy to understand, educational resources that builds menstrual awareness among women, reduces social stigma and empowers them to manage their periods with confidence and dignity?</p><GardenSeed className="smp-question-seed"/></div>
        </div>
      </section>
      <section className="smp-section smp-approaches" id="approaches">
        <GardenCurve className="smp-to-cream"/>
        <div className="smp-wrap">
          <div className="smp-approaches-bottom">
            <h2 className="smp-display smp-heading">Exploring<br/><span className="smp-red-text">different</span><br/>approaches.</h2>
            <p className="smp-body">Brainstorming multiple ways to address the barriers through communication, access and community engagement</p>
          </div>
          <div className="smp-paper-stack" data-reveal="split" aria-label="Approaches explored">
            {['Posters','Murals','Facilitated discussions','Brochures','Street plays'].map((x,i)=><div className={'smp-paper smp-paper-'+i} data-slide={i === 2 || i === 3 ? "right" : "left"} key={x}>{x}</div>)}
          </div>
        </div>
      </section>

      <section className="smp-section smp-testing" id="testing">
        <div className="smp-wrap">
          <p className="smp-kicker">Testing.</p>
          <div className="smp-poster-grid">
            <div>
              <h2 className="smp-display smp-heading">The<br/> poster<br/> test.</h2>
              <p className="smp-subhead smp-red-text">That didn’t work.</p>
              <p className="smp-body">Upon putting up the posters, a pattern emerged in people’s reactions. It became a lesson about format and context.</p>
            </div>
            <div className="smp-posters">
              <figure className="smp-taped"><img src={assets+'poster-reusable.png'} alt="Campaign poster for reusable menstrual pads" width="1054" height="1492" loading="lazy"/></figure>
              <figure className="smp-taped"><img src={assets+'poster-underwear.png'} alt="Campaign poster for period underwear" width="1254" height="1254" loading="lazy"/></figure>
            </div>
          </div>
          <div className="smp-reasons">{['Too public.','Too visible','Too uncomfortable.'].map(x=><span key={x}>{x}</span>)}</div>
        </div>
      </section>

      <section className="smp-section smp-red-panel">
        <GardenCurve className="smp-to-cream"/>
        <div className="smp-wrap smp-private-grid"><div>
          <p className="smp-kicker">Testing.</p>
          <h2 className="smp-display smp-heading">They not only<br className="smp-wide-break"/> needed more<br className="smp-wide-break"/> information.</h2>
          <p className="smp-display smp-heading">They needed a safer, private way to engage with it.</p></div><GardenSeed className="smp-private-seed"/>
        </div>
      </section>
      <section className="smp-section smp-trying" id="trying-again">
        <div className="smp-wrap">
          <p className="smp-kicker">Trying again.</p>
          <div className="smp-try-grid">
            <div>
              <h2 className="smp-display smp-heading">This time<br/>people<br/><span className="smp-red-text">stopped.</span></h2>
              <p className="smp-body">We returned to village, with a new format. This time, the villagers were interested in having a discussion. Brochures allowed them to keep it private, and revisit information in the future.</p>
            </div>
            <dl className="smp-qualities">{qualities.map(([heading,body])=><div key={heading}><dt>{heading}</dt><dd>{body}</dd></div>)}</dl>
          </div>
          <div className="smp-brochures">
            <figure><img src={assets+'brochure-front.png'} width="2373" height="1685" alt="Original brochure panels, including period underwear instructions and illustrated cover" loading="lazy"/></figure>
            <figure><img src={assets+'brochure-back.png'} width="2372" height="1685" alt="Original brochure panels showing product comparison and reusable pad instructions" loading="lazy"/></figure>
          </div>
        </div>
      </section>
      <section className="smp-section smp-outcome" id="outcome">
        <div className="smp-wrap">
          <p className="smp-kicker">The outcome.</p>
          <div className="smp-outcome-art"><h2 className="smp-display smp-shift">Shift.</h2><GardenBloom className="smp-shift-flower"/></div>
          <div className="smp-outcome-bottom"><div className="smp-subhead">From passive<br/>awareness<br/><span>To <b className="smp-red-text">active<br/>curiosity.</b></span></div><p className="smp-body">Women began asking questions, sharing concerns, and exploring alternatives on their own terms.</p></div>
        </div>
      </section>
      <section className="smp-section smp-closing">
        <GardenCurve/><div className="smp-wrap smp-closing-grid"><div>
          <p className="smp-kicker">Design beyond education.</p>
          <h2 className="smp-display smp-heading">Designing for sensitive topics isn’t just about education.</h2>
          <p className="smp-display smp-dignity">It’s about<br/>dignity.</p></div><GardenBloom className="smp-closing-flower"/>
        </div>
      </section>
      <footer className="smp-footer"><div className="smp-wrap"><Link href="/#work">← All case studies</Link><a href="#top">Back to top ↑</a></div></footer>
    </CaseStudyShell>
  );
}
