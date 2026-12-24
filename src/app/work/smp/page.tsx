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

// Original cut-paper graphics and marker strokes; never part of the campaign exports.
function Lotus({className = ''}: {className?: string}) {
  return <svg className={'smp-lotus '+className} viewBox="0 0 480 440" aria-hidden="true" focusable="false">
    <g fill="currentColor">
      <path className="smp-lotus-stem" d="M236 432C222 371 220 317 246 249L258 246C241 329 249 377 250 432Z"/>
      <path className="smp-lotus-leaf" d="M237 379C151 384 79 347 26 270C100 277 193 271 237 379Z"/>
      <path className="smp-lotus-leaf" d="M246 359C301 270 378 280 456 251C423 329 355 375 246 359Z"/>
    </g>
    <g stroke="var(--ink)" strokeWidth="2.8" fill="none">
      <path d="M36 280Q117 338 230 377M449 258Q362 329 257 355M102 302l25 36M158 327l24 35M375 286l-22 37M316 315l-18 36"/>
    </g>
    <g data-parallax="16">
      <path className="smp-petal-back" d="M239 259C152 245 90 179 81 69C151 86 207 136 239 259Z"/>
      <path className="smp-petal-back" d="M240 259C325 243 391 179 398 69C328 86 272 136 240 259Z"/>
      <path className="smp-petal-mid" d="M240 259C170 164 174 79 241 10C309 79 312 165 240 259Z"/>
      <path className="smp-petal-front" d="M240 259C136 269 42 222 7 130C99 130 185 174 240 259Z"/>
      <path className="smp-petal-front" d="M240 259C343 269 435 222 472 130C380 130 294 174 240 259Z"/>
      <path className="smp-petal-heart" d="M240 259C211 211 211 150 240 108C269 150 269 211 240 259Z"/>
      <g stroke="var(--ink)" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M240 247Q230 150 241 39M234 250Q166 155 101 90M247 250Q314 155 378 90M227 252Q142 211 46 151M252 252Q338 211 431 151"/>
      </g>
    </g>
  </svg>;
}
function Scribble({className = '', variant = 'loop'}: {className?: string; variant?: 'loop' | 'underline' | 'cross'}) {
  return <svg className={'smp-scribble '+className} viewBox="0 0 600 180" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-parallax="32">
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      {variant === 'loop' ? <>
        <path strokeWidth="7" d="M534 39C402 -9 75 5 25 76S118 170 308 162 585 110 562 60 352 12 224 31"/>
        <path strokeWidth="2.6" d="M551 45C392 0 71 21 18 88S166 177 344 160 589 104 554 51"/>
      </> : variant === 'cross' ? <>
        <path strokeWidth="14" d="M11 153Q215 113 587 18M16 26Q250 84 584 156"/>
        <path strokeWidth="3" d="M13 165Q246 93 587 28M10 16Q303 100 590 166"/>
      </> : <>
        <path strokeWidth="16" d="M12 119Q143 94 289 111T588 95M24 136Q214 110 408 126L570 119"/>
        <path strokeWidth="3.5" d="M8 145Q278 124 589 137"/>
      </>}
    </g>
  </svg>;
}
function GridPaper() {
  return <div className="smp-grid-paper" data-parallax="7" aria-hidden="true"/>;
}

export default function SmpCaseStudyPage() {
  return (
    <CaseStudyShell>
      <section className="smp-section smp-cover" aria-labelledby="smp-title"><GridPaper/>
        <div className="smp-wrap smp-hero-grid">
          <div className="smp-hero-copy"><h1 id="smp-title" className="smp-display smp-title">Sustainable<br/>menstrual<br/>products<br/>awareness<br/>campaign<Scribble className="smp-hero-mark" variant="underline"/></h1>
          <div className="smp-cover-bottom">
            <div className="smp-cover-overview"><p className="smp-body">Exploring how sustainable menstrual products can be a viable option for women in rural Rajasthan through field research, narrative exploration, observation and on-ground testing.</p><dl className="smp-role"><dt>Role</dt><dd>Field Researcher</dd></dl></div>
          </div></div>
          <div className="smp-hero-art"><div className="smp-collage-paper" data-parallax="10" aria-hidden="true"/><Lotus className="smp-cover-lotus"/><p className="smp-display smp-tag">A change<br/>that sticks<Scribble className="smp-tag-ring"/></p></div>
        </div>
      </section>
      <nav className="smp-index smp-wrap" aria-label="Case study sections">
        <a href="#assumption">The assumption</a><a href="#research">What we found</a><a href="#reframing">Reframing</a><a href="#approaches">Exploring approaches</a><a href="#testing">Testing</a><a href="#trying-again">Trying again</a><a href="#outcome">The outcome</a>
      </nav>

      <section className="smp-section smp-assumption" id="assumption">
        <div className="smp-wrap">
          <p className="smp-kicker">The assumption.</p>
          <h2 className="smp-subhead">The answer seemed obvious.</h2>
          <div className="smp-cross smp-display" aria-label="Access, crossed out"><span>Access.</span><Scribble variant="cross"/></div>
          <p className="smp-kicker smp-conversation">The first conversation<br/>changed everything</p>
          <div className="smp-quote-garden"><blockquote className="smp-quote">“We already use pads.”</blockquote><Scribble className="smp-quote-ring"/></div>
        </div>
      </section>

      <section className="smp-section smp-research-section" id="research">
        <GridPaper/>
        <div className="smp-wrap">
          <p className="smp-kicker">What we found</p>
          <div className="smp-research">
            <div>
              <h2 className="smp-display smp-heading">There wasn’t an access gap.</h2>
              <h2 className="smp-display smp-heading smp-barrier-heading">The barriers are quiet.<br/><span className="smp-red-text smp-marked">But deep.<Scribble variant="underline"/></span></h2>
              <p className="smp-body">Through conversations, and observations, three barriers kept showing up.</p>
            </div>
            <div className="smp-note-stack" data-reveal="fan">
              {barriers.map(([num,title,body],i)=><article className={'smp-note smp-note-'+i} key={num} data-fan={i}>
                <span className="smp-note-num">{num}</span><h3>{title}</h3><p>{body}</p>
              </article>)}
            </div>
          </div>
          <div className="smp-people">
            {people.map(([name,age,role,quote],i)=><article className={'smp-person smp-person-'+i} key={name} data-bloom={i}><span className="smp-voice-seal" aria-hidden="true">✳</span>
              <h3>{name}</h3><p>{age}<br/>{role}</p>
              <blockquote><span aria-hidden="true">“</span>{quote}</blockquote>
            </article>)}
          </div>
        </div>
      </section>

      <section className="smp-section smp-dark" id="reframing">
        <div className="smp-wrap">
          <p className="smp-kicker">Reframing.</p>
          <h2 className="smp-display smp-heading">The question <span className="smp-marked">changed.<Scribble variant="underline"/></span></h2>
          <div className="smp-reframe-intro"><p>At first, the goal was to improve access to menstrual products.</p><p>Research revealed a different challenge. Awareness needed to address the realities of using them.</p></div>
          <div className="smp-question-bed"><p className="smp-hmw">How might we create culturally sensitive, easy to understand, educational resources that builds menstrual awareness among women, reduces social stigma and empowers them to manage their periods with confidence and dignity?</p><Lotus className="smp-question-seed"/></div>
        </div>
      </section>
      <section className="smp-section smp-approaches" id="approaches">
        <GridPaper/>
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
            <div className="smp-posters"><GridPaper/>
              <figure className="smp-taped" data-parallax="12"><img src={assets+'poster-reusable.png'} alt="Campaign poster for reusable menstrual pads" width="1054" height="1492" loading="lazy"/></figure>
              <figure className="smp-taped" data-parallax="5"><img src={assets+'poster-underwear.png'} alt="Campaign poster for period underwear" width="1254" height="1254" loading="lazy"/></figure>
            </div>
          </div>
          <div className="smp-reasons">{['Too public.','Too visible','Too uncomfortable.'].map(x=><span key={x}>{x}</span>)}</div>
        </div>
      </section>

      <section className="smp-section smp-red-panel">
        <GridPaper/>
        <div className="smp-wrap smp-private-grid"><div>
          <p className="smp-kicker">Testing.</p>
          <h2 className="smp-display smp-heading">They not only<br className="smp-wide-break"/> needed more<br className="smp-wide-break"/> information.</h2>
          <p className="smp-display smp-heading">They needed a safer, private way to engage with it.</p></div><Lotus className="smp-private-seed"/>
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
            <dl className="smp-qualities">{qualities.map(([heading,body],i)=><div key={heading} data-bloom={i}><dt>{heading}</dt><dd>{body}</dd></div>)}</dl>
          </div>
          <div className="smp-brochures"><GridPaper/>
            <figure data-parallax="8"><img src={assets+'brochure-front.png'} width="2373" height="1685" alt="Original brochure panels, including period underwear instructions and illustrated cover" loading="lazy"/></figure>
            <figure data-parallax="4"><img src={assets+'brochure-back.png'} width="2372" height="1685" alt="Original brochure panels showing product comparison and reusable pad instructions" loading="lazy"/></figure>
          </div>
        </div>
      </section>
      <section className="smp-section smp-outcome" id="outcome">
        <div className="smp-wrap">
          <p className="smp-kicker">The outcome.</p>
          <div className="smp-outcome-art"><h2 className="smp-display smp-shift">Shift.</h2><Scribble className="smp-shift-ring"/><Lotus className="smp-shift-flower"/></div>
          <div className="smp-outcome-bottom"><div className="smp-subhead">From passive<br/>awareness<br/><span>To <b className="smp-red-text">active<br/>curiosity.</b></span></div><p className="smp-body">Women began asking questions, sharing concerns, and exploring alternatives on their own terms.</p></div>
        </div>
      </section>
      <section className="smp-section smp-closing">
        <GridPaper/><div className="smp-wrap smp-closing-grid"><div>
          <p className="smp-kicker">Design beyond education.</p>
          <h2 className="smp-display smp-heading">Designing for sensitive topics isn’t just about education.</h2>
          <p className="smp-display smp-dignity">It’s about<br/><span className="smp-marked">dignity.<Scribble variant="underline"/></span></p></div><Lotus className="smp-closing-flower"/>
        </div>
      </section>
      <footer className="smp-footer"><div className="smp-wrap"><Link href="/#work">← All case studies</Link><a href="#top">Back to top ↑</a></div></footer>
    </CaseStudyShell>
  );
}
