import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';
import '../styles/pages/supplemental.css';
import imgSuppHero2 from '../assets/img/supp-hero2.jpg';
import imgCta from '../assets/img/cta.jpg';

export default function SupplementalCaps() {
  usePageTitle('Supplemental Caps');
  return (
    <>
      <main>
        <div data-page="supplemental-caps" className="on">
          <section className="phero" data-dark="">
            <div className="in">
              <div>
                <h1>Missed the lottery? You still have a shot.</h1>
                <p>
                  Almost every year, the government releases tens of thousands of extra H-2B visas on top of
                  the regular cap. Here is how they work, and how we help you get your share.
                </p>
                <div className="row" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <Link to="/contact" className="btn sun">
                    Check your options
                  </Link>
                  <a className="btn glass" href="#periods">
                    See the 2027 dates
                  </a>
                </div>
              </div>
              <div className="ph" style={{ width: '100%', aspectRatio: '4 / 3' }}>
                <img
                  src={imgSuppHero2}
                  loading="lazy"
                  alt="Returning crew back at a spring job site while the owner checks the season schedule"
                  style={{
                    position: 'absolute',
                    inset: '0',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '50% 55%',
                  }}
                />
              </div>
            </div>
          </section>
          <section className="band">
            <div className="wrap">
              <div className="head">
                <div>
                  <h2>What is the supplemental cap?</h2>
                </div>
                <p>
                  The regular cap is small. The supplemental cap is a second chance that almost doubles the
                  number of visas.
                </p>
              </div>
              <div className="cards">
                <div className="card">
                  <div className="ico" style={{ marginBottom: '14px' }}>
                    1
                  </div>
                  <h3>The regular cap</h3>
                  <p>
                    66,000 H-2B visas a year: 33,000 for winter jobs and 33,000 for summer jobs. Demand is
                    several times higher, so the cap fills on day one and USCIS runs a lottery.
                  </p>
                </div>
                <div className="card">
                  <div className="ico" style={{ marginBottom: '14px' }}>
                    2
                  </div>
                  <h3>The supplemental cap</h3>
                  <p>
                    Extra visas the government can release on top of the regular cap. For the last five years
                    it released up to 64,716 more each year, in several rounds.
                  </p>
                </div>
                <div className="card">
                  <div className="ico" style={{ marginBottom: '14px' }}>
                    3
                  </div>
                  <h3>Who it's for</h3>
                  <p>
                    Employers whose business would suffer serious losses without their seasonal crew. Most
                    rounds are for returning workers, people who held H-2B status in recent years.
                  </p>
                </div>
              </div>
              <div className="sx-flow">
                <div>
                  <b>Lottery missed</b>
                  <span>Your case didn't make the regular cap</span>
                </div>
                <i aria-hidden="true">→</i>
                <div>
                  <b>Supplemental round opens</b>
                  <span>Filing windows tied to your start date</span>
                </div>
                <i aria-hidden="true">→</i>
                <div className="on">
                  <b>Visa granted</b>
                  <span>Your crew still arrives this season</span>
                </div>
              </div>
            </div>
          </section>
          <section className="band" id="periods" style={{ paddingTop: '0' }}>
            <div className="wrap">
              <div className="head">
                <div>
                  <span className="kick">How it works</span>
                  <h2>
                    {'Three rounds, '}
                    <em className="hl">by start date.</em>
                  </h2>
                </div>
                <p>
                  The extra visas come in rounds. Your job start date decides which round you're in and when
                  you can file. Here is fiscal year 2027.
                </p>
              </div>
              <div className="sx-tl">
                <div className="sx-r">
                  <div className="sx-top">
                    <span className="sx-tag">{'Round 1 '}</span>
                    <b>22,000</b>
                    <small>visas</small>
                  </div>
                  <h3>Winter & early spring</h3>
                  <dl>
                    <dt>Start dates</dt>
                    <dd>Dec 1, 2026 – Mar 31, 2027</dd>
                    <dt>Workers</dt>
                    <dd>Returning workers only</dd>
                  </dl>
                </div>
                <div className="sx-r">
                  <div className="sx-top">
                    <span className="sx-tag">Round 2</span>
                    <b>24,716</b>
                    <small>visas + unused from round 1</small>
                  </div>
                  <h3>April starts</h3>
                  <dl>
                    <dt>Start dates</dt>
                    <dd>Apr 1 – Apr 30, 2027</dd>
                    <dt>Workers</dt>
                    <dd>Returning workers only</dd>
                  </dl>
                </div>
                <div className="sx-r gold">
                  <div className="sx-top">
                    <span className="sx-tag">Round 3</span>
                    <b>18,000</b>
                    <small>visas + anything left over</small>
                  </div>
                  <h3>May – September starts</h3>
                  <dl>
                    <dt>Start dates</dt>
                    <dd>May 1 – Sep 30, 2027</dd>
                    <dt>Workers</dt>
                    <dd>Any worker, new or returning</dd>
                  </dl>
                </div>
              </div>
              <div className="sx-notes">
                <div>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                      <path d="M3 3v5h5" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </i>
                  <div>
                    <b>Who is a returning worker?</b>
                    <span>Someone who held an H-2B visa or status in 2024, 2025 or 2026.</span>
                  </div>
                </div>
                <div>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                    </svg>
                  </i>
                  <div>
                    <b>Which countries?</b>
                    <span>
                      For 2027, workers must come from one of 79 eligible countries. We check every worker's
                      eligibility for you.
                    </span>
                  </div>
                </div>
                <div>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
                      <path d="M14 3v5h5M9 14l2 2 4-4" />
                    </svg>
                  </i>
                  <div>
                    <b>What you need first</b>
                    <span>
                      An approved labor certification from the Department of Labor. Without it, you can't file
                      in any round.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="band sx-stats" data-dark="">
            <div className="wrap">
              <div className="head">
                <div>
                  <h2>
                    {'Extra visas, '}
                    <em>year after year.</em>
                  </h2>
                </div>
                <p>
                  Since 2023, the supplemental cap has added up to 64,716 visas every year, almost doubling
                  the regular 66,000.
                </p>
              </div>
              <div className="sx-grid">
                <div
                  className="sx-chart"
                  role="img"
                  aria-label="H-2B visas available per fiscal year: regular 66,000 every year; supplemental 55,000 in 2022 and 64,716 in 2023 to 2027"
                >
                  <div className="sx-leg">
                    <span>
                      <i className="r" />
                      Regular cap
                    </span>
                    <span>
                      <i className="s" />
                      Supplemental cap
                    </span>
                  </div>
                  <div className="sx-bars">
                    <div className="sx-col">
                      <div className="sx-stack" style={{ height: '92%' }}>
                        <div className="s" style={{ flex: '55000' }} />
                        <div className="r" style={{ flex: '66000' }} />
                      </div>
                      <b>121K</b>
                      <small>FY 2022</small>
                    </div>
                    <div className="sx-col">
                      <div className="sx-stack" style={{ height: '100%' }}>
                        <div className="s" style={{ flex: '64716' }} />
                        <div className="r" style={{ flex: '66000' }} />
                      </div>
                      <b>131K</b>
                      <small>FY 2023</small>
                    </div>
                    <div className="sx-col">
                      <div className="sx-stack" style={{ height: '100%' }}>
                        <div className="s" style={{ flex: '64716' }} />
                        <div className="r" style={{ flex: '66000' }} />
                      </div>
                      <b>131K</b>
                      <small>FY 2024</small>
                    </div>
                    <div className="sx-col">
                      <div className="sx-stack" style={{ height: '100%' }}>
                        <div className="s" style={{ flex: '64716' }} />
                        <div className="r" style={{ flex: '66000' }} />
                      </div>
                      <b>131K</b>
                      <small>FY 2025</small>
                    </div>
                    <div className="sx-col">
                      <div className="sx-stack" style={{ height: '100%' }}>
                        <div className="s" style={{ flex: '64716' }} />
                        <div className="r" style={{ flex: '66000' }} />
                      </div>
                      <b>131K</b>
                      <small>FY 2026</small>
                    </div>
                    <div className="sx-col now">
                      <div className="sx-stack" style={{ height: '100%' }}>
                        <div className="s" style={{ flex: '64716' }} />
                        <div className="r" style={{ flex: '66000' }} />
                      </div>
                      <b>131K</b>
                      <small>FY 2027</small>
                    </div>
                  </div>
                </div>
                <div className="sx-kpis">
                  <div className="sx-k">
                    <b>52%</b>
                    <span>of summer 2026 H-2B visas came from the supplemental cap: 42,590 workers.</span>
                  </div>
                  <div className="sx-k">
                    <b>~84K</b>
                    <span>
                      workers approved under supplemental caps in 2026. Over 78,000 every year since 2023.
                    </span>
                  </div>
                </div>
              </div>
              <div className="sx-table">
                <div className="sx-tr th">
                  <span>Fiscal year</span>
                  <span>Extra visas</span>
                  <span>Workers approved</span>
                </div>
                <div className="sx-tr">
                  <span>2023</span>
                  <span>64,716</span>
                  <span>78,302</span>
                </div>
                <div className="sx-tr">
                  <span>2024</span>
                  <span>64,716</span>
                  <span>85,577</span>
                </div>
                <div className="sx-tr">
                  <span>2025</span>
                  <span>64,716</span>
                  <span>87,067</span>
                </div>
                <div className="sx-tr">
                  <span>2026</span>
                  <span>64,716</span>
                  <span>83,983</span>
                </div>
                <div className="sx-tr now">
                  <span>2027</span>
                  <span>64,716</span>
                  <span>In progress</span>
                </div>
              </div>
              <p className="sx-src">
                More workers are approved than visas issued, because not every approved worker ends up getting
                a visa. Sources: U.S. Department of Labor and USCIS H-2B data.
              </p>
            </div>
          </section>
          <section className="band">
            <div className="wrap sx-ways">
              <div className="sx-ways-l">
                <h2>
                  {'Six ways to '}
                  <em className="hl">get your crew in.</em>
                </h2>
                <p>
                  The extra visas go fast. The employers who get them are the ones who were ready before the
                  window opened.
                </p>
                <Link to="/contact" className="btn dark">
                  Talk to us
                </Link>
              </div>
              <ol className="sx-list">
                <li>
                  <b>01</b>
                  <div>
                    <h3>Keep your returning workers</h3>
                    <p>
                      Two of the three rounds are only for workers who held H-2B before. Last season's crew is
                      your best ticket.
                    </p>
                  </div>
                </li>
                <li>
                  <b>02</b>
                  <div>
                    <h3>Get certified early</h3>
                    <p>
                      No labor certification, no petition. Have it approved before the rounds open, not after.
                    </p>
                  </div>
                </li>
                <li>
                  <b>03</b>
                  <div>
                    <h3>File on day one</h3>
                    <p>
                      Returning-worker rounds can fill within days. A petition ready to go is worth more than
                      a perfect one that's late.
                    </p>
                  </div>
                </li>
                <li>
                  <b>04</b>
                  <div>
                    <h3>Choose start dates wisely</h3>
                    <p>
                      Your start date decides your round. A small shift can move you to a round with more
                      room.
                    </p>
                  </div>
                </li>
                <li>
                  <b>05</b>
                  <div>
                    <h3>Show your business need</h3>
                    <p>
                      You'll confirm the season would suffer serious losses without your crew. Keep simple
                      proof: contracts, bookings, past seasons.
                    </p>
                  </div>
                </li>
                <li>
                  <b>06</b>
                  <div>
                    <h3>Recruit from eligible countries</h3>
                    <p>
                      For 2027, only workers from 79 listed countries qualify. Plan your recruiting around
                      that list.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </section>
          <section className="band mission" data-dark="">
            <div className="wrap grid">
              <div>
                <h2>
                  {'How we use it '}
                  <em>for our clients.</em>
                </h2>
                <p>
                  Every client gets a plan B from day one. If the lottery says no, we're already lined up for
                  the next round.
                </p>
                <ul>
                  <li>
                    <i>1</i>We plan each season around both the regular cap and the supplemental rounds.
                  </li>
                  <li>
                    <i>2</i>Your labor certification is ready before any window opens.
                  </li>
                  <li>
                    <i>3</i>We file on the first day of every round you qualify for.
                  </li>
                  <li>
                    <i>4</i>We prepare the business-need paperwork with you.
                  </li>
                  <li>
                    <i>5</i>Need new workers for round 3? We recruit them in eligible countries.
                  </li>
                </ul>
              </div>
              <div className="card sx-cal" style={{ color: 'var(--ink)' }}>
                <h3>Your 2027 game plan</h3>
                <p className="sub">One example for a summer employer</p>
                <ol>
                  <li>
                    <b>Jan 1</b>
                    <span>File for the regular summer cap and lottery</span>
                  </li>
                  <li>
                    <b>Lottery</b>
                    <span>Selected? Your crew is set. Not selected? We go to plan B.</span>
                  </li>
                  <li>
                    <b>Round 2</b>
                    <span>April start with returning workers, filed on day one</span>
                  </li>
                  <li>
                    <b>Round 3</b>
                    <span>May–September start, new or returning workers</span>
                  </li>
                  <li className="ok">
                    <b>Arrival</b>
                    <span>Your crew walks through the door</span>
                  </li>
                </ol>
                <Link to="/contact" className="btn dark" style={{ marginTop: '20px' }}>
                  Build my plan
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <section className="cta">
        <div className="box">
          <div className="ph">
            <img
              src={imgCta}
              loading="lazy"
              alt="Smiling crew relaxing by their trucks at sunset after work"
              style={{
                position: 'absolute',
                inset: '0',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '60% 60%',
              }}
            />
          </div>
          <div className="t">
            <h2>Ready for your next season?</h2>
            <p>Tell us when you need your crew. We'll take it from there.</p>
            <Link to="/contact" className="btn sun">
              Get your crew
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
