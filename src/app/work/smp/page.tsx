import type { Metadata } from 'next';
import Link from 'next/link';
import CaseStudyShell from '@/components/CaseStudyShell';
import RisoArtwork from './RisoArtwork';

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

export default function SmpCaseStudyPage() {
  return (
    <CaseStudyShell>
      <section className="smp-section smp-cover" aria-labelledby="smp-title">
        <div className="smp-wrap">
          <div className="smp-cover-grid">
            <div className="smp-cover-copy">
              <h1 id="smp-title" className="smp-display smp-title">Sustainable<br/>menstrual<br/>products<br/>awareness<br/>campaign</h1>
              <p className="smp-body">Exploring how sustainable menstrual products can be a viable option for women in rural Rajasthan through field research, narrative exploration, observation and on-ground testing.</p>
            </div>
            <RisoArtwork motif="bloom"/>
          </div>
          <div className="smp-cover-bottom">
            <div className="smp-wave-band" aria-hidden="true" data-parallax="-12"><svg viewBox="0 0 500 90" preserveAspectRatio="none">{Array.from({length:7},(_,i)=><path key={i} d={`M0 ${15+i*9} C85 ${-25+i*9} 166 ${76+i*9} 250 ${23+i*9}S415 ${-10+i*9} 500 ${25+i*9}`} fill="none" stroke="currentColor" strokeWidth="2"/>)}</svg></div>
            <p className="smp-display smp-tag" data-parallax="16">A change<br/>that sticks</p>
          </div>
        </div>
      </section>
      <nav className="smp-index smp-wrap" aria-label="Case study sections">
        <a href="#assumption">The assumption</a><a href="#research">What we found</a><a href="#reframing">Reframing</a><a href="#testing">Testing</a><a href="#trying-again">Trying again</a><a href="#outcome">The outcome</a>
      </nav>

      <section className="smp-section smp-assumption" id="assumption">
        <div className="smp-wrap">
          <p className="smp-kicker">The assumption.</p>
          <h2 className="smp-subhead">The answer seemed obvious.</h2>
          <div className="smp-cross smp-display" aria-label="Access, crossed out"><span>Access.</span><i aria-hidden="true"/><i aria-hidden="true"/></div>
          <div className="smp-assumption-bottom">
            <div><p className="smp-kicker smp-conversation">The first conversation<br/>changed everything</p>
            <blockquote className="smp-quote" data-parallax="10">“We already use pads.”</blockquote></div>
            <RisoArtwork motif="cycle"/>
          </div>
        </div>
      </section>

      <section className="smp-section" id="research">
        <div className="smp-wrap">
          <p className="smp-kicker">What we found</p>
          <div className="smp-research">
            <div>
              <h2 className="smp-display smp-heading">There wasn’t an access gap.</h2>
              <h2 className="smp-display smp-heading smp-barrier-heading">The barriers are quiet.<br/><span className="smp-red-text">But deep.</span></h2>
              <p className="smp-body">Through conversations, and observations, three barriers kept showing up.</p>
              <RisoArtwork motif="roots"/>
            </div>
            <div className="smp-note-stack">
              {barriers.map(([num,title,body],i)=><article className={'smp-note smp-note-'+i} key={num} data-parallax={String(12+i*5)}>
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
          <div className="smp-reframe-grid">
            <div><h2 className="smp-display smp-heading">The question changed.</h2>
              <div className="smp-reframe-intro"><p>At first, the goal was to improve access to menstrual products.</p><p>Research revealed a different challenge. Awareness needed to address the realities of using them.</p></div>
              <p className="smp-hmw" data-parallax="10">How might we create culturally sensitive, easy to understand, educational resources that builds menstrual awareness among women, reduces social stigma and empowers them to manage their periods with confidence and dignity?</p>
            </div>
            <RisoArtwork motif="question"/>
          </div>
        </div>
      </section>
      <section className="smp-section smp-approaches">
        <div className="smp-wrap">
          <RisoArtwork motif="weave" className="smp-approaches-art"/>
          <div className="smp-paper-stack" aria-label="Approaches explored">
            {['Posters','Murals','Facilitated discussions','Brochures','Street plays'].map((x,i)=><div className={'smp-paper smp-paper-'+i} data-parallax={String(12+i*3)} key={x}>{x}</div>)}
          </div>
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
              <RisoArtwork motif="poster"/>
            </div>
            <div className="smp-posters">
              <figure className="smp-taped" data-parallax="18"><img src={assets+'poster-reusable.png'} alt="Campaign poster for reusable menstrual pads" width="1054" height="1492" loading="lazy"/></figure>
              <figure className="smp-taped" data-parallax="-12"><img src={assets+'poster-underwear.png'} alt="Campaign poster for period underwear" width="1254" height="1254" loading="lazy"/></figure>
            </div>
          </div>
          <div className="smp-reasons">{['Too public.','Too visible','Too uncomfortable.'].map(x=><span key={x}>{x}</span>)}</div>
        </div>
      </section>

      <section className="smp-section smp-red-panel">
        <div className="smp-wrap">
          <p className="smp-kicker">Testing.</p>
          <div className="smp-care-grid">
            <div><h2 className="smp-display smp-heading">They not only needed more information.</h2>
              <p className="smp-display smp-heading" data-parallax="12">They needed a safer, private way to engage with it.</p></div>
            <RisoArtwork motif="care"/>
          </div>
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
            <div className="smp-quality-column"><RisoArtwork motif="fold"/><dl className="smp-qualities">{qualities.map(([heading,body])=><div key={heading}><dt>{heading}</dt><dd>{body}</dd></div>)}</dl></div>
          </div>
          <div className="smp-brochures">
            <figure data-parallax="12"><img src={assets+'brochure-front.png'} width="2373" height="1685" alt="Original brochure panels, including period underwear instructions and illustrated cover" loading="lazy"/></figure>
            <figure data-parallax="-12"><img src={assets+'brochure-back.png'} width="2372" height="1685" alt="Original brochure panels showing product comparison and reusable pad instructions" loading="lazy"/></figure>
          </div>
        </div>
      </section>
      <section className="smp-section smp-outcome" id="outcome">
        <div className="smp-wrap">
          <p className="smp-kicker">The outcome.</p>
          <div className="smp-shift-grid">
            <div><h2 className="smp-display smp-shift" data-parallax="10">Shift.</h2>
            <div className="smp-outcome-bottom"><div className="smp-subhead">From passive<br/>awareness<br/><span>To <b className="smp-red-text">active<br/>curiosity.</b></span></div><p className="smp-body">Women began asking questions, sharing concerns, and exploring alternatives on their own terms.</p></div></div>
            <RisoArtwork motif="shift"/>
          </div>
        </div>
      </section>
      <section className="smp-section smp-closing">
        <div className="smp-wrap">
          <p className="smp-kicker">Design beyond education.</p>
          <div className="smp-dignity-grid">
            <div><h2 className="smp-display smp-heading">Designing for sensitive topics isn’t just about education.</h2>
              <p className="smp-display smp-dignity" data-parallax="14">It’s about<br/>dignity.</p></div>
            <RisoArtwork motif="dignity"/>
          </div>
        </div>
      </section>
      <footer className="smp-footer"><div className="smp-wrap"><Link href="/#work">← All case studies</Link><a href="#top">Back to top ↑</a></div></footer>
    </CaseStudyShell>
  );
}
