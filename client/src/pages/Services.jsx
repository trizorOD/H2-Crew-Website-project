import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';
import '../styles/pages/services.css';
import imgHero2 from '../assets/img/hero2.jpg';
import imgArrive2Crop from '../assets/img/arrive2-crop.jpg';
import imgGreet from '../assets/img/greet.jpg';
import imgIndustryLandscaping from '../assets/img/industry-landscaping.jpg';
import imgIndustryHotels from '../assets/img/industry-hotels.jpg';
import imgIndustryRestaurants from '../assets/img/industry-restaurants.jpg';
import imgIndustryConstruction from '../assets/img/industry-construction.jpg';
import imgIndustryAmusement from '../assets/img/industry-amusement.jpg';
import imgIndustryFood from '../assets/img/industry-food.jpg';
import imgIndustryForestry from '../assets/img/industry-forestry.jpg';
import imgCta from '../assets/img/cta.jpg';

export default function Services() {
  usePageTitle('Services');
  return (
    <>
      <main>
        <div data-page="home" className="on">
          <section className="hero">
            <div className="in">
              <div>
                <h1>
                  Seasonal crews
                  <br />
                  from abroad.
                  <br />
                  <em>Turnkey.</em>
                </h1>
                <p className="lead">
                  We handle the whole H-2B process: wage determination, labor certification, the cap,
                  recruitment abroad, USCIS and the consulate. You get your crew on site for the season.
                </p>
                <div className="row">
                  <Link to="/contact" className="btn sun">
                    {'Get your crew '}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                  <a className="btn line" href="#how">
                    How we work
                  </a>
                </div>
              </div>
              <div className="photo">
                <img
                  src={imgHero2}
                  loading="lazy"
                  alt="Smiling landscaping crew with rakes, shovels and a trimmer on a lawn at sunrise"
                  width="1200"
                  height="896"
                />
                <div
                  className="fcard trk"
                  style={{
                    left: '-28px',
                    bottom: '28px',
                    position: 'absolute',
                    width: 'auto',
                    padding: '10px 18px 10px 10px',
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <span
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      background: '#5AA548',
                      color: '#FFFFFF',
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: '800',
                      fontSize: '15px',
                      flex: 'none',
                    }}
                  >
                    ✓
                  </span>
                  <div style={{ minWidth: '170px' }}>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: '#16241B', lineHeight: '1.2' }}>
                      Labor certification approved
                    </div>
                    <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                      <span
                        style={{ height: '5px', flex: '1', borderRadius: '999px', background: '#5AA548' }}
                      />
                      <span
                        style={{ height: '5px', flex: '1', borderRadius: '999px', background: '#5AA548' }}
                      />
                      <span
                        style={{ height: '5px', flex: '1', borderRadius: '999px', background: '#F6B829' }}
                      />
                      <span
                        style={{ height: '5px', flex: '1', borderRadius: '999px', background: '#ECE5D3' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="track" id="mq">
            <span>Landscaping and groundwork</span>
            <span>Hotels and housekeeping</span>
            <span>Restaurants and country clubs</span>
            <span>Construction</span>
            <span>Amusement parks</span>
            <span>Food processing</span>
            <span>Forestry</span>
            <span>H-2B only</span>
            <span>$2,900 per case</span>
            <span>Recruiters abroad</span>
            <span>Landscaping and groundwork</span>
            <span>Hotels and housekeeping</span>
            <span>Restaurants and country clubs</span>
            <span>Construction</span>
            <span>Amusement parks</span>
            <span>Food processing</span>
            <span>Forestry</span>
            <span>H-2B only</span>
            <span>$2,900 per case</span>
            <span>Recruiters abroad</span>
          </div>
        </div>
        <section className="band statement">
          <div className="wrap">
            <h2 style={{ color: '#123A21' }}>H-2B is all we do.</h2>
            <p
              style={{
                marginTop: '18px',
                maxWidth: '760px',
                fontSize: '20px',
                lineHeight: '1.5',
                color: '#5B675F',
              }}
            >
              Landscapers, hotels, restaurants, builders and parks come to us when local hiring can't cover
              the season. They stay because the process finally feels under control.
            </p>
            <div
              className="feat"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '20px',
                marginTop: '56px',
              }}
            >
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '28px',
                  padding: '32px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    alignSelf: 'flex-start',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#1E5631',
                    background: '#FFEFC2',
                    padding: '5px 12px',
                    borderRadius: '999px',
                  }}
                >
                  Specialists
                </div>
                <h3 style={{ fontSize: '22px', letterSpacing: '-0.02em', color: '#16241B' }}>
                  H-2B and nothing else
                </h3>
                <p style={{ margin: '0', color: '#5B675F', fontSize: '16px' }}>
                  Every deadline, filing window and cap date we track is H-2B. We know the calendar by heart,
                  so your application goes in on time, every time.
                </p>
                <div
                  style={{
                    marginTop: 'auto',
                    background: '#FCFAF4',
                    border: '1px solid #ECE5D3',
                    borderRadius: '18px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: '#5AA548',
                        color: '#FFFFFF',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '12px',
                        flex: 'none',
                      }}
                    >
                      ✓
                    </span>
                    Winter season
                    <span
                      style={{ marginLeft: 'auto', color: '#5B675F', fontSize: '12px', fontWeight: '600' }}
                    >
                      Oct 1
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: '#5AA548',
                        color: '#FFFFFF',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '12px',
                        flex: 'none',
                      }}
                    >
                      ✓
                    </span>
                    Summer season
                    <span
                      style={{ marginLeft: 'auto', color: '#5B675F', fontSize: '12px', fontWeight: '600' }}
                    >
                      Apr 1
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: '#F6B829',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '12px',
                        flex: 'none',
                      }}
                    >
                      •
                    </span>
                    Supplemental
                    <span
                      style={{ marginLeft: 'auto', color: '#5B675F', fontSize: '12px', fontWeight: '600' }}
                    >
                      Tracked
                    </span>
                  </div>
                </div>
              </div>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '28px',
                  padding: '32px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    alignSelf: 'flex-start',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#1E5631',
                    background: '#FFEFC2',
                    padding: '5px 12px',
                    borderRadius: '999px',
                  }}
                >
                  Tech-enabled
                </div>
                <h3 style={{ fontSize: '22px', letterSpacing: '-0.02em', color: '#16241B' }}>
                  AI checks every page
                </h3>
                <p style={{ margin: '0', color: '#5B675F', fontSize: '16px' }}>
                  Cutting-edge tools streamline every step, from intake to the final application, and catch
                  typos, mismatched dates and missing details before anything is filed.
                </p>
                <div
                  style={{
                    marginTop: 'auto',
                    background: '#FCFAF4',
                    border: '1px solid #ECE5D3',
                    borderRadius: '18px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: '#5AA548',
                        color: '#FFFFFF',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '12px',
                        flex: 'none',
                      }}
                    >
                      ✓
                    </span>
                    Typos
                    <span
                      style={{ marginLeft: 'auto', color: '#5B675F', fontSize: '12px', fontWeight: '600' }}
                    >
                      Checked
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: '#5AA548',
                        color: '#FFFFFF',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '12px',
                        flex: 'none',
                      }}
                    >
                      ✓
                    </span>
                    Dates match
                    <span
                      style={{ marginLeft: 'auto', color: '#5B675F', fontSize: '12px', fontWeight: '600' }}
                    >
                      Checked
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: '#5AA548',
                        color: '#FFFFFF',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '12px',
                        flex: 'none',
                      }}
                    >
                      ✓
                    </span>
                    Missing info
                    <span
                      style={{ marginLeft: 'auto', color: '#5B675F', fontSize: '12px', fontWeight: '600' }}
                    >
                      Checked
                    </span>
                  </div>
                </div>
              </div>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '28px',
                  padding: '32px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    alignSelf: 'flex-start',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#1E5631',
                    background: '#FFEFC2',
                    padding: '5px 12px',
                    borderRadius: '999px',
                  }}
                >
                  Client portal
                </div>
                <h3 style={{ fontSize: '22px', letterSpacing: '-0.02em', color: '#16241B' }}>
                  Your case in one place
                </h3>
                <p style={{ margin: '0', color: '#5B675F', fontSize: '16px' }}>
                  Simple online intake, live progress tracking and secure document management. You always know
                  what's done and what's next.
                </p>
                <div
                  style={{
                    marginTop: 'auto',
                    background: '#FCFAF4',
                    border: '1px solid #ECE5D3',
                    borderRadius: '18px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: '#5AA548',
                        color: '#FFFFFF',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '12px',
                        flex: 'none',
                      }}
                    >
                      ✓
                    </span>
                    Wage level
                    <span
                      style={{ marginLeft: 'auto', color: '#5B675F', fontSize: '12px', fontWeight: '600' }}
                    >
                      Done
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: '#F6B829',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '12px',
                        flex: 'none',
                      }}
                    >
                      •
                    </span>
                    Certification
                    <span
                      style={{ marginLeft: 'auto', color: '#5B675F', fontSize: '12px', fontWeight: '600' }}
                    >
                      Now
                    </span>
                  </div>
                  <div style={{ height: '8px', borderRadius: '999px', background: '#ECE5D3' }}>
                    <div
                      style={{ width: '45%', height: '8px', background: '#5AA548', borderRadius: '999px' }}
                    />
                  </div>
                </div>
              </div>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '28px',
                  padding: '32px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    alignSelf: 'flex-start',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#1E5631',
                    background: '#FFEFC2',
                    padding: '5px 12px',
                    borderRadius: '999px',
                  }}
                >
                  Cost-efficient
                </div>
                <h3 style={{ fontSize: '22px', letterSpacing: '-0.02em', color: '#16241B' }}>
                  Almost half the price
                </h3>
                <p style={{ margin: '0', color: '#5B675F', fontSize: '16px' }}>
                  The way we use technology cuts the usual cost almost in half. Instead of the typical
                  $5,000–6,000, you pay $2,900 per H-2B case.
                </p>
                <div
                  style={{
                    marginTop: 'auto',
                    background: '#FCFAF4',
                    border: '1px solid #ECE5D3',
                    borderRadius: '18px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        color: '#5B675F',
                        marginBottom: '6px',
                      }}
                    >
                      <span>Typical</span>
                      <span>$5,000–6,000</span>
                    </div>
                    <div style={{ height: '10px', borderRadius: '999px', background: '#DCD5C3' }} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span>H2 Crew</span>
                      <span style={{ color: '#1E5631' }}>$2,900</span>
                    </div>
                    <div
                      style={{ width: '52%', height: '10px', borderRadius: '999px', background: '#F6B829' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="band mission" data-dark="">
          <div className="wrap grid">
            <div className="reveal seen">
              <h2>
                {"We're not done until your crew "}
                <em>walks through the door.</em>
              </h2>
              <p>
                Missed the lottery? Your season isn't lost, and neither are we. Most providers stop when the
                cap fills. That's where we keep going.
              </p>
              <ul>
                <li>
                  <i>1</i>We go after supplemental visas the moment they open.
                </li>
                <li>
                  <i>2</i>We find and bring back workers who already know your business.
                </li>
                <li>
                  <i>3</i>We use every option the program allows, and keep working until your people arrive
                  and your season starts.
                </li>
              </ul>
            </div>
            <div className="stack reveal seen">
              <div className="ph a" style={{ inset: '2% 6% 30% 0' }}>
                <img
                  src={imgArrive2Crop}
                  loading="lazy"
                  alt="Smiling crew of seasonal workers arriving with their bags"
                  style={{
                    position: 'absolute',
                    inset: '0',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '50% 40%',
                  }}
                />
              </div>
              <div className="ph b">
                <img
                  src={imgGreet}
                  loading="lazy"
                  alt="Employer shaking hands with arriving workers"
                  style={{
                    position: 'absolute',
                    inset: '0',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '45% 40%',
                  }}
                />
              </div>
              <div className="badge">Your season is our deadline.</div>
            </div>
          </div>
        </section>
        <section className="band">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="kick">Industries</span>
                <h2>Industries we serve</h2>
              </div>
              <p>Seasonal peaks, real deadlines and crews you can count on, year after year.</p>
            </div>
            <div className="bento" id="inds">
              <article className="tile reveal w2 h2 seen">
                <div className="ph">
                  <img
                    src={imgIndustryLandscaping}
                    loading="lazy"
                    alt="Landscaping crew planting shrubs"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div className="t">
                  <h3>Landscaping and groundwork</h3>
                </div>
              </article>
              <article className="tile reveal seen">
                <div className="ph">
                  <img
                    src={imgIndustryHotels}
                    loading="lazy"
                    alt="Housekeeping team in a hotel hallway"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div className="t">
                  <h3>Hotels and housekeeping</h3>
                </div>
              </article>
              <article className="tile reveal seen">
                <div className="ph">
                  <img
                    src={imgIndustryRestaurants}
                    loading="lazy"
                    alt="Restaurant kitchen and service team"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div className="t">
                  <h3>Restaurants and country clubs</h3>
                </div>
              </article>
              <article className="tile reveal w2 seen">
                <div className="ph">
                  <img
                    src={imgIndustryConstruction}
                    loading="lazy"
                    alt="Construction crew framing a building"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div className="t">
                  <h3>Construction</h3>
                </div>
              </article>
              <article className="tile reveal seen">
                <div className="ph">
                  <img
                    src={imgIndustryAmusement}
                    loading="lazy"
                    alt="Amusement park staff welcoming guests at the gates"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div className="t">
                  <h3>Amusement parks</h3>
                </div>
              </article>
              <article className="tile reveal seen">
                <div className="ph">
                  <img
                    src={imgIndustryFood}
                    loading="lazy"
                    alt="Food processing line workers packing vegetables"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div className="t">
                  <h3>Food processing</h3>
                </div>
              </article>
              <article className="tile reveal w2 seen">
                <div className="ph">
                  <img
                    src={imgIndustryForestry}
                    loading="lazy"
                    alt="Forestry crew planting trees"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div className="t">
                  <h3>Forestry</h3>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="band" id="how" style={{ paddingTop: '0' }}>
          <div className="wrap how">
            <div className="side">
              <span className="kick">How we work</span>
              <h2>From wage to visa.</h2>
              <p>One team handles every step, so nothing falls between the cracks.</p>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '28px',
                  padding: '30px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  borderTop: '6px solid #F6B829',
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#1E5631',
                    background: '#FFEFC2',
                    padding: '5px 12px',
                    borderRadius: '999px',
                  }}
                >
                  All seven steps
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'baseline',
                    gap: '4px 10px',
                    marginTop: '16px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '64px',
                      fontWeight: '800',
                      letterSpacing: '-0.04em',
                      lineHeight: '1',
                      color: '#123A21',
                    }}
                  >
                    $2,900
                  </span>
                  <span style={{ fontSize: '16px', fontWeight: '700', color: '#5B675F' }}>per H-2B case</span>
                </div>
                <p
                  style={{
                    margin: '14px 0 0',
                    paddingTop: '14px',
                    borderTop: '1px solid #ECE5D3',
                    color: '#16241B',
                    fontSize: '16px',
                  }}
                >
                  Recruitment abroad is available at additional cost.
                </p>
                <Link
                  to="/contact"
                  className="btn"
                  style={{ marginTop: '22px', background: '#1E5631', color: '#FFFFFF' }}
                >
                  Start your case
                </Link>
              </div>
            </div>
            <ol className="timeline" id="steps">
              <li className="reveal seen">
                <div>
                  <h3>Find your best wage option</h3>
                  <p>We review your jobs and locations to find the most favorable lawful wage level.</p>
                </div>
              </li>
              <li className="reveal seen">
                <div>
                  <h3>Obtain the wage determination</h3>
                  <p>We file for and secure your prevailing wage from the Department of Labor.</p>
                </div>
              </li>
              <li className="reveal seen">
                <div>
                  <h3>Apply for labor certification</h3>
                  <p>Temporary labor certification, job order and U.S. recruitment, handled end to end.</p>
                </div>
              </li>
              <li className="reveal seen">
                <div>
                  <h3>Lottery or supplemental cap</h3>
                  <p>We file for the cap lottery, or for supplemental visas if the cap is full.</p>
                </div>
              </li>
              <li className="reveal hl seen">
                <div>
                  <h3>Recruiting</h3>
                  <p>
                    We don't just do papers. At your request, our representatives abroad find and hire your
                    workers.
                  </p>
                </div>
              </li>
              <li className="reveal seen">
                <div>
                  <h3>USCIS paperwork</h3>
                  <p>Your petition is prepared, checked and filed with USCIS.</p>
                </div>
              </li>
              <li className="reveal seen">
                <div>
                  <h3>Consulate interview</h3>
                  <p>We get your workers scheduled and ready for their visa interviews.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section className="band nums">
          <div className="wrap">
            <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px' }}>
              <svg
                width="56"
                height="56"
                viewBox="0 0 64 64"
                aria-hidden="true"
                style={{ display: 'block', margin: '0 auto 16px' }}
              >
                <circle cx="32" cy="32" r="26" fill="#F6B829" />
                <path d="M8.4 43 Q32 29 55.6 43 A26 26 0 0 1 8.4 43 Z" fill="#2F7A40" />
              </svg>
              <h2 style={{ color: '#123A21' }}>H-2B program in numbers</h2>
              <p
                style={{
                  margin: '16px auto 0',
                  fontSize: '19px',
                  lineHeight: '1.5',
                  color: '#4A5A4F',
                  maxWidth: '600px',
                }}
              >
                Winter 2025–26 and summer 2026: how many workers employers asked for, how many got H-2B visas,
                and what each industry paid.
              </p>
            </div>
            <div
              className="feat"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '20px',
                marginBottom: '24px',
              }}
            >
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '26px',
                  padding: '28px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '52px',
                    fontWeight: '800',
                    letterSpacing: '-0.04em',
                    lineHeight: '1',
                    color: '#1E5631',
                  }}
                >
                  82%
                </div>
                <p style={{ margin: '10px auto 0', maxWidth: '250px', color: '#4A5A4F', fontSize: '16px' }}>
                  of workers requested for winter 2025–26 got H-2B visas
                </p>
              </div>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '26px',
                  padding: '28px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '52px',
                    fontWeight: '800',
                    letterSpacing: '-0.04em',
                    lineHeight: '1',
                    color: '#1E5631',
                  }}
                >
                  54%
                </div>
                <p style={{ margin: '10px auto 0', maxWidth: '250px', color: '#4A5A4F', fontSize: '16px' }}>
                  of workers requested for summer 2026 got H-2B visas
                </p>
              </div>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '26px',
                  padding: '28px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '52px',
                    fontWeight: '800',
                    letterSpacing: '-0.04em',
                    lineHeight: '1',
                    color: '#1E5631',
                  }}
                >
                  52%
                </div>
                <p style={{ margin: '10px auto 0', maxWidth: '250px', color: '#4A5A4F', fontSize: '16px' }}>
                  of summer 2026 H-2B visas came from the supplemental cap
                </p>
              </div>
            </div>
            <div className="seasons" id="seasons">
              <div className="card reveal seen">
                <h3>Winter 2025–26</h3>
                <div className="kpis">
                  <div className="kpi">
                    <b>41,581</b>
                    <small>Workers requested</small>
                  </div>
                  <div className="kpi">
                    <b>34,211</b>
                    <small>H-2B visas granted</small>
                  </div>
                  <div className="kpi">
                    <b>39</b>
                    <small>From supplemental cap</small>
                  </div>
                </div>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Industry</th>
                        <th className="n">Requested</th>
                        <th className="n">Visas granted</th>
                        <th className="n">Share of requests</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Landscaping and groundwork</td>
                        <td className="n">10,076</td>
                        <td className="n">8,683</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '24%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            24%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Hotels and housekeeping</td>
                        <td className="n">1,757</td>
                        <td className="n">1,542</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '4%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            4%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Restaurants and country clubs</td>
                        <td className="n">4,127</td>
                        <td className="n">3,559</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '10%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            10%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Construction</td>
                        <td className="n">4,609</td>
                        <td className="n">2,886</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '11%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            11%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Amusement parks</td>
                        <td className="n">2,525</td>
                        <td className="n">2,278</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '6%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            6%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Food processing</td>
                        <td className="n">2,178</td>
                        <td className="n">2,044</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '5%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            5%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Forestry</td>
                        <td className="n">7,049</td>
                        <td className="n">6,895</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '17%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            17%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>All other industries</td>
                        <td className="n">9,260</td>
                        <td className="n">6,324</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '22%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            22%
                          </span>
                        </td>
                      </tr>
                      <tr style={{ fontWeight: '800' }}>
                        <td>Total</td>
                        <td className="n">41,581</td>
                        <td className="n">34,211</td>
                        <td className="n">100%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="card reveal seen">
                <h3>Summer 2026</h3>
                <div className="kpis">
                  <div className="kpi">
                    <b>151,888</b>
                    <small>Workers requested</small>
                  </div>
                  <div className="kpi">
                    <b>82,157</b>
                    <small>H-2B visas granted</small>
                  </div>
                  <div className="kpi">
                    <b>42,590</b>
                    <small>From supplemental cap</small>
                  </div>
                </div>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Industry</th>
                        <th className="n">Requested</th>
                        <th className="n">Visas granted</th>
                        <th className="n">Share of requests</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Landscaping and groundwork</td>
                        <td className="n">76,269</td>
                        <td className="n">41,108</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '50%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            50%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Hotels and housekeeping</td>
                        <td className="n">13,419</td>
                        <td className="n">7,355</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '9%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            9%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Restaurants and country clubs</td>
                        <td className="n">7,760</td>
                        <td className="n">4,293</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '5%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            5%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Construction</td>
                        <td className="n">20,062</td>
                        <td className="n">9,929</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '13%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            13%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Amusement parks</td>
                        <td className="n">8,720</td>
                        <td className="n">6,157</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '6%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            6%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Food processing</td>
                        <td className="n">3,782</td>
                        <td className="n">2,243</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '2%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            2%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Forestry</td>
                        <td className="n">3,871</td>
                        <td className="n">1,973</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '3%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            3%
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>All other industries</td>
                        <td className="n">18,005</td>
                        <td className="n">9,099</td>
                        <td className="n">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <span
                              style={{
                                width: '56px',
                                height: '6px',
                                borderRadius: '999px',
                                background: '#ECE5D3',
                                display: 'inline-block',
                              }}
                            >
                              <span
                                style={{
                                  display: 'block',
                                  width: '12%',
                                  height: '6px',
                                  borderRadius: '999px',
                                  background: '#5AA548',
                                }}
                              />
                            </span>
                            12%
                          </span>
                        </td>
                      </tr>
                      <tr style={{ fontWeight: '800' }}>
                        <td>Total</td>
                        <td className="n">151,888</td>
                        <td className="n">82,157</td>
                        <td className="n">100%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="card" style={{ marginTop: '22px' }}>
              <h3>Average hourly wage by industry</h3>
              <p className="sub">
                Offered wage on the labor certification application, weighted by workers requested
              </p>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Industry</th>
                      <th className="n">Winter 2025–26</th>
                      <th className="n">Summer 2026</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Landscaping and groundwork</td>
                      <td className="n">$17.62</td>
                      <td className="n">$19.14</td>
                    </tr>
                    <tr>
                      <td>Hotels and housekeeping</td>
                      <td className="n">$18.98</td>
                      <td className="n">$17.55</td>
                    </tr>
                    <tr>
                      <td>Restaurants and country clubs</td>
                      <td className="n">$17.47</td>
                      <td className="n">$18.75</td>
                    </tr>
                    <tr>
                      <td>Construction</td>
                      <td className="n">$21.74</td>
                      <td className="n">$23.20</td>
                    </tr>
                    <tr>
                      <td>Amusement parks</td>
                      <td className="n">$14.84</td>
                      <td className="n">$14.97</td>
                    </tr>
                    <tr>
                      <td>Food processing</td>
                      <td className="n">$15.88</td>
                      <td className="n">$14.87</td>
                    </tr>
                    <tr>
                      <td>Forestry</td>
                      <td className="n">$15.12</td>
                      <td className="n">$17.93</td>
                    </tr>
                    <tr>
                      <td>All other industries</td>
                      <td className="n">$19.17</td>
                      <td className="n">$18.51</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p className="src">Sources: U.S. Department of Labor and USCIS H-2B data.</p>
          </div>
        </section>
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
