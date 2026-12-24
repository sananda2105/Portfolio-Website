import type { Metadata } from 'next';
import Link from 'next/link';
import CaseStudyShell from '@/components/CaseStudyShell';

export const metadata: Metadata = {
  title: 'A change that sticks · Sananda Sengupta',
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

// Two geometric eyes, entirely fill-based; pupil motion stays inside the sclera.
function EyesReveal() {
  const shape = 'M8 48 Q100 -23 192 48 Q100 119 8 48Z';
  return <div className="smp-eye-gate">
    <div className="smp-eye-composition">
    <div className="smp-eye-pair">
      {['left','right'].map(side => <svg key={side} className="smp-eye" viewBox="0 0 200 96" focusable="false" aria-hidden="true" stroke="none">
        <defs><clipPath id={`smp-eye-clip-${side}`}><path d={shape} stroke="none"/></clipPath></defs>
        <g className="smp-eye-opening">
          <path d={shape} fill="#DEDEDE" stroke="none"/>
          <g clipPath={`url(#smp-eye-clip-${side})`}>
            <circle className="smp-eye-pupil" cx="100" cy="48" r="34" fill="#161616" stroke="none"/>
          </g>
        </g>
      </svg>)}
    </div>
    <p className="smp-eye-caption">Is someone watching me?</p>
    </div>
  </div>;
}

export default function SmpCaseStudyPage() {
  return (
    <CaseStudyShell>
      <section className="smp-section smp-cover" aria-labelledby="smp-title">
        <div className="smp-wrap">
          <h1 id="smp-title" className="smp-display smp-title">Sustainable<br/>menstrual<br/>products<br/>awareness<br/>campaign</h1>
          <div className="smp-cover-bottom">
            <div className="smp-cover-overview">
              <p className="smp-body">Exploring how sustainable menstrual products can be a viable option for women in rural Rajasthan through field research, narrative exploration, observation and on-ground testing.</p>
              <dl className="smp-overview-grid" aria-label="Project overview">
                <div><dt>Location</dt><dd>Lalya ka Baas, Jaipur, Rajasthan</dd></div>
                <div><dt>Timeline</dt><dd>March-April 2025</dd></div>
                <div><dt>Role</dt><dd>Student Designer<small>End-to-End Contribution</small></dd></div>
                <div><dt>Focus Area</dt><dd>Research, Visual Design, Field Testing</dd></div>
              </dl>
            </div>
            <p className="smp-display smp-tag" data-parallax="16" data-parallax-x="-28">A<br/>change<br/>that<br/>sticks</p>
          </div>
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
          <blockquote className="smp-quote" data-parallax="10" data-parallax-x="32">“We already use pads.”</blockquote>
        </div>
      </section>

      <section className="smp-section smp-research-section" id="research">
        <EyesReveal/>
        <div className="smp-wrap smp-research-content">
          <p className="smp-kicker">What we found</p>
          <div className="smp-research">
            <div className="smp-research-copy">
              <h2 className="smp-display smp-heading">There wasn’t an access gap.</h2>
              <h2 className="smp-display smp-heading smp-barrier-heading">The barriers are quiet.<br/><span className="smp-red-text">But deep.</span></h2>
              <p className="smp-body">Through conversations, and observations, three barriers kept showing up.</p>
            </div>
            <div className="smp-mobile-rail" data-rail-kind="barriers"><div className="smp-mobile-viewport"><div className="smp-note-stack" data-reveal="fan">
              {barriers.map(([num,title,body],i)=><article className={'smp-note smp-note-'+i} key={num} data-fan={i}>
                <span className="smp-note-num">{num}</span><h3>{title}</h3><p>{body}</p>
              </article>)}
            </div></div></div>
          </div>
        </div>
        <div className="smp-persona-stage">
          <div className="smp-mobile-rail" data-rail-kind="personas"><div className="smp-mobile-viewport"><div className="smp-wrap smp-people" data-reveal="personas">
            {people.map(([name,age,role,quote],i)=><article className={'smp-person smp-person-'+i} key={name} data-person={i}>
              <h3>{name}</h3><p>{age}<br/>{role}</p>
              <blockquote><span aria-hidden="true">“</span>{quote}</blockquote>
            </article>)}
          </div></div></div>
        </div>
      </section>

      <section className="smp-section smp-dark" id="reframing">
        <div className="smp-wrap">
          <p className="smp-kicker">Reframing.</p>
          <h2 className="smp-display smp-heading">The question changed.</h2>
          <div className="smp-reframe-intro"><p>At first, the goal was to improve access to menstrual products.</p><p>Research revealed a different challenge. Awareness needed to address the realities of using them.</p></div>
          <p className="smp-hmw" data-parallax="10" data-parallax-x="28">How might we create culturally sensitive, easy to understand, educational resources that builds menstrual awareness among women, reduces social stigma and empowers them to manage their periods with confidence and dignity?</p>
        </div>
      </section>
      <section className="smp-section smp-approaches" id="approaches">
        <div className="smp-wrap">
          <div className="smp-mobile-rail" data-rail-kind="approaches"><div className="smp-mobile-viewport"><div className="smp-paper-stack" data-reveal="split" aria-label="Approaches explored">
            {['Posters','Murals','Facilitated discussions','Brochures','Street plays'].map((x,i)=><div className={'smp-paper smp-paper-'+i} data-slide={i === 2 || i === 3 ? "right" : "left"} key={x}>{x}</div>)}
          </div></div></div>
          <div className="smp-approaches-bottom">
            <p className="smp-body">Brainstorming multiple ways to address the barriers through communication, access and community engagement</p>
            <h2 className="smp-display smp-heading">Exploring<br/><span className="smp-red-text">different</span><br/>approaches.</h2>
          </div>
        </div>
      </section>

      <section className="smp-section" id="testing">
        <div className="smp-wrap">
          <p className="smp-kicker">Testing.</p>
          <div className="smp-poster-grid">
            <div>
              <h2 className="smp-display smp-heading">The<br/>poster<br/>test.</h2>
              <p className="smp-subhead smp-red-text">That didn’t work.</p>
              <p className="smp-body">Upon putting up the posters, a pattern emerged in people’s reactions. It became a lesson about format and context.</p>
            </div>
            <div className="smp-mobile-rail" data-rail-kind="posters"><div className="smp-mobile-viewport"><div className="smp-posters">
              <figure className="smp-taped" data-parallax="18" data-parallax-x="-10"><a className="smp-artifact-link" href={assets+'poster-reusable.png'} target="_blank" rel="noopener noreferrer" aria-label="View full-size campaign artwork"><img src={assets+'poster-reusable.png'} alt="Campaign poster for reusable menstrual pads" width="1054" height="1492" loading="lazy"/></a></figure>
              <figure className="smp-taped" data-parallax="-12" data-parallax-x="10"><a className="smp-artifact-link" href={assets+'poster-underwear.png'} target="_blank" rel="noopener noreferrer" aria-label="View full-size campaign artwork"><img src={assets+'poster-underwear.png'} alt="Campaign poster for period underwear" width="1254" height="1254" loading="lazy"/></a></figure>
            </div></div></div>
          </div>
          <div className="smp-reasons">{['Too public.','Too visible','Too uncomfortable.'].map(x=><span key={x}>{x}</span>)}</div>
        </div>
      </section>

      <section className="smp-section smp-red-panel">
        <div className="smp-wrap">
          <p className="smp-kicker">Testing.</p>
          <h2 className="smp-display smp-heading">They not only<br className="smp-wide-break"/> needed more<br className="smp-wide-break"/> information.</h2>
          <p className="smp-display smp-heading" data-parallax="12">They needed a safer, private way to engage with it.</p>
        </div>
      </section>
      <section className="smp-section" id="trying-again">
        <div className="smp-wrap">
          <p className="smp-kicker">Trying again.</p>
          <div className="smp-try-grid">
            <div>
              <h2 className="smp-display smp-heading">This time<br/>people<br/><span className="smp-red-text">stopped.</span></h2>
              <p className="smp-body">We returned to village, with a new format. This time, the villagers were interested in having a discussion. Brochures allowed them to keep it private, and revisit information in the future.</p>
            </div>
            <dl className="smp-qualities">{qualities.map(([heading,body])=><div key={heading}><dt>{heading}</dt><dd>{body}</dd></div>)}</dl>
          </div>
          <div className="smp-mobile-rail" data-rail-kind="brochures"><div className="smp-mobile-viewport"><div className="smp-brochures">
            <figure data-parallax="12" data-parallax-x="-12"><a className="smp-artifact-link" href={assets+'brochure-front.png'} target="_blank" rel="noopener noreferrer" aria-label="View full-size campaign artwork"><img src={assets+'brochure-front.png'} width="2373" height="1685" alt="Original brochure panels, including period underwear instructions and illustrated cover" loading="lazy"/></a></figure>
            <figure data-parallax="-12" data-parallax-x="12"><a className="smp-artifact-link" href={assets+'brochure-back.png'} target="_blank" rel="noopener noreferrer" aria-label="View full-size campaign artwork"><img src={assets+'brochure-back.png'} width="2372" height="1685" alt="Original brochure panels showing product comparison and reusable pad instructions" loading="lazy"/></a></figure>
          </div></div></div>
        </div>
      </section>
      <section className="smp-section smp-outcome" id="outcome">
        <div className="smp-wrap">
          <p className="smp-kicker">The outcome.</p>
          <h2 className="smp-display smp-shift" data-parallax="10" data-parallax-x="20">Shift.</h2>
          <div className="smp-outcome-bottom"><div className="smp-subhead">From passive<br/>awareness<br/><span>To <b className="smp-red-text">active<br/>curiosity.</b></span></div><p className="smp-body">Women began asking questions, sharing concerns, and exploring alternatives on their own terms.</p></div>
        </div>
      </section>
      <section className="smp-section smp-closing">
        <div className="smp-wrap">
          <p className="smp-kicker">Design beyond education.</p>
          <h2 className="smp-display smp-heading">Designing for sensitive topics isn’t just about education.</h2>
          <p className="smp-display smp-dignity" data-parallax="14" data-parallax-x="24">It’s about<br/>dignity.</p>
        </div>
      </section>
      <footer className="smp-footer"><div className="smp-wrap"><Link href="/#work">← All case studies</Link><a href="#top">Back to top ↑</a></div></footer>
    </CaseStudyShell>
  );
}
