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

// Original botanical linework, separate from the untouched campaign artifacts.
function GardenBloom({className = ''}: {className?: string}) {
  return <svg className={'smp-garden-art '+className} viewBox="0 0 420 460" aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M201 450C207 356 265 289 211 173M201 450C152 377 106 312 116 234M201 450C259 364 332 306 326 223"/>
      <g data-parallax="9">
        <path className="smp-botanical-leaf" d="M212 361C129 359 87 310 76 269C145 266 193 299 212 361Z"/>
        <path d="M212 361Q139 310 76 269"/>
        <path className="smp-botanical-leaf" d="M236 316C260 250 303 251 365 245C344 301 293 331 236 316Z"/>
        <path d="M236 316Q304 286 365 245"/>
        <path className="smp-botanical-leaf" d="M154 342C84 342 49 316 40 281C100 284 133 310 154 342Z"/>
        <path d="M154 342Q91 309 40 281"/>
        <path className="smp-botanical-leaf" d="M265 354C304 328 348 329 383 345C340 373 296 376 265 354Z"/>
      </g>
      <g data-parallax="24">
        <path className="smp-botanical-petal" d="M211 177C151 158 112 104 111 50C166 48 203 91 211 177Z"/>
        <path className="smp-botanical-petal" d="M211 177C176 123 177 59 211 16C245 59 246 123 211 177Z"/>
        <path className="smp-botanical-petal" d="M211 177C219 91 256 48 311 50C310 104 271 158 211 177Z"/>
        <path className="smp-botanical-fill" d="M211 177C160 188 99 169 80 112C133 113 184 138 211 177Z"/>
        <path className="smp-botanical-fill" d="M211 177C238 138 289 113 342 112C323 169 262 188 211 177Z"/>
        <path d="M211 177Q184 107 134 73M211 177V38M211 177Q238 107 288 73"/>
        <path className="smp-botanical-bud" d="M211 177C196 158 202 138 211 128C220 138 226 158 211 177Z"/>
      </g>
      <g data-parallax="14">
        <path className="smp-botanical-petal" d="M116 235C83 219 80 176 96 154C118 173 125 205 116 235Z"/>
        <path className="smp-botanical-fill" d="M116 235C115 204 136 179 157 174C159 207 141 231 116 235Z"/>
        <path className="smp-botanical-fill" d="M116 235C85 233 63 213 58 190C86 192 107 211 116 235Z"/>
        <path className="smp-botanical-petal" d="M326 223C300 197 307 168 327 143C347 170 353 201 326 223Z"/>
        <path className="smp-botanical-fill" d="M326 223C332 193 355 177 378 177C374 206 353 223 326 223Z"/>
        <path className="smp-botanical-fill" d="M326 223C296 223 273 206 268 176C294 177 319 195 326 223Z"/>
      </g>
    </g>
  </svg>;
}

function GardenSeed({className = ''}: {className?: string}) {
  return <svg className={'smp-garden-art '+className} viewBox="0 0 300 290" aria-hidden="true" focusable="false">
    <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M150 280C168 208 127 170 150 97"/>
      <g data-parallax="11">
        <path className="smp-botanical-leaf" d="M151 201C81 205 43 166 29 122C94 121 137 156 151 201Z"/>
        <path d="M151 201Q91 152 29 122"/>
        <path className="smp-botanical-leaf" d="M153 166C185 117 225 105 269 114C253 158 204 183 153 166Z"/>
        <path d="M153 166Q211 139 269 114"/>
        <path className="smp-botanical-petal" d="M150 97C113 62 122 26 150 8C178 26 187 62 150 97Z"/>
        <path className="smp-botanical-fill" d="M150 97C109 98 80 72 72 43C108 45 141 64 150 97Z"/>
        <path className="smp-botanical-fill" d="M150 97C191 98 220 72 228 43C192 45 159 64 150 97Z"/>
      </g>
    </g>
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
            {people.map(([name,age,role,quote],i)=><article className={'smp-person smp-person-'+i} key={name} data-bloom={i}>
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
              <figure className="smp-taped" data-parallax="12"><img src={assets+'poster-reusable.png'} alt="Campaign poster for reusable menstrual pads" width="1054" height="1492" loading="lazy"/></figure>
              <figure className="smp-taped" data-parallax="5"><img src={assets+'poster-underwear.png'} alt="Campaign poster for period underwear" width="1254" height="1254" loading="lazy"/></figure>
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
            <dl className="smp-qualities">{qualities.map(([heading,body],i)=><div key={heading} data-bloom={i}><dt>{heading}</dt><dd>{body}</dd></div>)}</dl>
          </div>
          <div className="smp-brochures">
            <figure data-parallax="8"><img src={assets+'brochure-front.png'} width="2373" height="1685" alt="Original brochure panels, including period underwear instructions and illustrated cover" loading="lazy"/></figure>
            <figure data-parallax="4"><img src={assets+'brochure-back.png'} width="2372" height="1685" alt="Original brochure panels showing product comparison and reusable pad instructions" loading="lazy"/></figure>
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
