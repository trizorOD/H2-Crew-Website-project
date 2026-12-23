import { Link } from 'react-router-dom';
import useSubmitForm from '../hooks/useSubmitForm.js';
import usePageTitle from '../hooks/usePageTitle.js';
import '../styles/pages/recruitment.css';
import imgRecruitField from '../assets/img/recruit-field.jpg';
import imgIndustryLandscaping from '../assets/img/industry-landscaping.jpg';
import imgIndustryHotels from '../assets/img/industry-hotels.jpg';
import imgIndustryRestaurants from '../assets/img/industry-restaurants.jpg';
import imgIndustryAmusement from '../assets/img/industry-amusement.jpg';
import imgIndustryConstruction from '../assets/img/industry-construction.jpg';
import imgIndustryFood from '../assets/img/industry-food.jpg';
import imgIndustryForestry from '../assets/img/industry-forestry.jpg';
import imgRecruitOrientation from '../assets/img/recruit-orientation.jpg';
import imgRecruitAirport from '../assets/img/recruit-airport.jpg';

export default function Recruitment() {
  usePageTitle('Recruitment');
  const forms = {
    quote: useSubmitForm('quote'),
  };
  return (
    <>
      <main>
        <div data-page="recruitment" className="on">
          <section className="hero">
            <div className="in">
              <div>
                <span className="kick">Recruitment abroad</span>
                <h1>
                  {'Your crew, recruited '}
                  <em>on the ground.</em>
                </h1>
                <p className="lead">
                  Our representatives in Mexico, Central America, Jamaica and the Philippines find experienced
                  workers for your trade and get them ready for the season.
                </p>
                <div className="row">
                  <a className="btn sun" href="#quote">
                    Get a recruitment quote
                  </a>
                  <a className="btn line" href="#countries">
                    Where we recruit
                  </a>
                </div>
              </div>
              <div className="photo">
                <img
                  src={imgRecruitField}
                  loading="lazy"
                  alt="H2 Crew recruiter meeting candidates abroad"
                  style={{ objectPosition: '50% 45%' }}
                />
              </div>
            </div>
          </section>
          <section style={{ padding: '0 max(5vw,18px)' }}>
            <div
              className="wrap"
              style={{
                background: '#FFEFC2',
                border: '2px solid #F6B829',
                borderRadius: '22px',
                padding: '22px 28px',
                display: 'flex',
                gap: '18px',
                alignItems: 'flex-start',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: '#F6B829',
                  color: '#16241B',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: '800',
                  fontSize: '22px',
                  flex: 'none',
                }}
              >
                !
              </div>
              <div>
                <h3 style={{ fontSize: '20px', color: '#123A21' }}>Workers never pay fees.</h3>
                <p style={{ margin: '6px 0 0', color: '#3E4A42', fontSize: '16px' }}>
                  H2 Crew and our partners never charge workers for recruitment, a job offer or a place on a
                  crew. If anyone asks a worker for money in our name, call us at (754) 704-2090.
                </p>
              </div>
            </div>
          </section>
          <section className="band" id="countries">
            <div className="wrap">
              <div className="head">
                <div>
                  <span className="kick">Countries</span>
                  <h2>Where we recruit</h2>
                </div>
                <p>Together, these five countries received 88% of all H-2B visas in FY2025.</p>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: '18px',
                }}
              >
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '26px',
                    padding: '28px',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <svg
                      width="54"
                      height="36"
                      viewBox="0 0 30 20"
                      aria-hidden="true"
                      style={{ borderRadius: '6px', boxShadow: '0 0 0 1px #ECE5D3', flex: 'none' }}
                    >
                      <rect width="30" height="20" fill="#FFFFFF" />
                      <rect width="10" height="20" fill="#006847" />
                      <rect x="20" width="10" height="20" fill="#CE1126" />
                      <circle cx="15" cy="10" r="2.6" fill="#8C6A2F" />
                    </svg>
                    <h3 style={{ fontSize: '22px' }}>Mexico</h3>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '30px',
                        fontWeight: '800',
                        letterSpacing: '-0.03em',
                        color: '#1E5631',
                        lineHeight: '1',
                      }}
                    >
                      88,593
                    </div>
                    <div style={{ fontSize: '13px', color: '#5B675F', fontWeight: '600', marginTop: '4px' }}>
                      H-2B visas in FY2025 · 63.5% of all
                    </div>
                  </div>
                  <p
                    style={{
                      margin: '0',
                      paddingTop: '12px',
                      borderTop: '1px solid #ECE5D3',
                      color: '#4A5A4F',
                      fontSize: '15px',
                    }}
                  >
                    <b style={{ color: '#16241B' }}>Main trades:</b>
                    {' Landscaping, construction, food processing, forestry'}
                  </p>
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '26px',
                    padding: '28px',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <svg
                      width="54"
                      height="36"
                      viewBox="0 0 30 20"
                      aria-hidden="true"
                      style={{ borderRadius: '6px', boxShadow: '0 0 0 1px #ECE5D3', flex: 'none' }}
                    >
                      <rect width="30" height="20" fill="#FFFFFF" />
                      <rect width="10" height="20" fill="#4997D0" />
                      <rect x="20" width="10" height="20" fill="#4997D0" />
                      <circle cx="15" cy="10" r="2.6" fill="#6C9A3F" />
                    </svg>
                    <h3 style={{ fontSize: '22px' }}>Guatemala</h3>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '30px',
                        fontWeight: '800',
                        letterSpacing: '-0.03em',
                        color: '#1E5631',
                        lineHeight: '1',
                      }}
                    >
                      12,183
                    </div>
                    <div style={{ fontSize: '13px', color: '#5B675F', fontWeight: '600', marginTop: '4px' }}>
                      H-2B visas in FY2025 · 8.7% of all
                    </div>
                  </div>
                  <p
                    style={{
                      margin: '0',
                      paddingTop: '12px',
                      borderTop: '1px solid #ECE5D3',
                      color: '#4A5A4F',
                      fontSize: '15px',
                    }}
                  >
                    <b style={{ color: '#16241B' }}>Main trades:</b>
                    {' Landscaping, forestry, construction'}
                  </p>
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '26px',
                    padding: '28px',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <svg
                      width="54"
                      height="36"
                      viewBox="0 0 30 20"
                      aria-hidden="true"
                      style={{ borderRadius: '6px', boxShadow: '0 0 0 1px #ECE5D3', flex: 'none' }}
                    >
                      <rect width="30" height="20" fill="#009B3A" />
                      <path d="M0 0 L30 20 M30 0 L0 20" stroke="#FED100" strokeWidth="5" />
                      <path d="M0 0 L12 10 L0 20 Z" fill="#000000" />
                      <path d="M30 0 L18 10 L30 20 Z" fill="#000000" />
                    </svg>
                    <h3 style={{ fontSize: '22px' }}>Jamaica</h3>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '30px',
                        fontWeight: '800',
                        letterSpacing: '-0.03em',
                        color: '#1E5631',
                        lineHeight: '1',
                      }}
                    >
                      10,871
                    </div>
                    <div style={{ fontSize: '13px', color: '#5B675F', fontWeight: '600', marginTop: '4px' }}>
                      H-2B visas in FY2025 · 7.8% of all
                    </div>
                  </div>
                  <p
                    style={{
                      margin: '0',
                      paddingTop: '12px',
                      borderTop: '1px solid #ECE5D3',
                      color: '#4A5A4F',
                      fontSize: '15px',
                    }}
                  >
                    <b style={{ color: '#16241B' }}>Main trades:</b>
                    {' Hotels and housekeeping, restaurants, amusement parks'}
                  </p>
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '26px',
                    padding: '28px',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <svg
                      width="54"
                      height="36"
                      viewBox="0 0 30 20"
                      aria-hidden="true"
                      style={{ borderRadius: '6px', boxShadow: '0 0 0 1px #ECE5D3', flex: 'none' }}
                    >
                      <rect width="30" height="20" fill="#FFFFFF" />
                      <rect width="30" height="6.67" fill="#0F47AF" />
                      <rect y="13.33" width="30" height="6.67" fill="#0F47AF" />
                      <circle cx="15" cy="10" r="2.4" fill="none" stroke="#C8A42E" strokeWidth="0.8" />
                    </svg>
                    <h3 style={{ fontSize: '22px' }}>El Salvador</h3>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '30px',
                        fontWeight: '800',
                        letterSpacing: '-0.03em',
                        color: '#1E5631',
                        lineHeight: '1',
                      }}
                    >
                      7,670
                    </div>
                    <div style={{ fontSize: '13px', color: '#5B675F', fontWeight: '600', marginTop: '4px' }}>
                      H-2B visas in FY2025 · 5.5% of all
                    </div>
                  </div>
                  <p
                    style={{
                      margin: '0',
                      paddingTop: '12px',
                      borderTop: '1px solid #ECE5D3',
                      color: '#4A5A4F',
                      fontSize: '15px',
                    }}
                  >
                    <b style={{ color: '#16241B' }}>Main trades:</b>
                    {' Landscaping, construction, restaurants'}
                  </p>
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '26px',
                    padding: '28px',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <svg
                      width="54"
                      height="36"
                      viewBox="0 0 30 20"
                      aria-hidden="true"
                      style={{ borderRadius: '6px', boxShadow: '0 0 0 1px #ECE5D3', flex: 'none' }}
                    >
                      <rect width="30" height="10" fill="#0038A8" />
                      <rect y="10" width="30" height="10" fill="#CE1126" />
                      <path d="M0 0 L17.3 10 L0 20 Z" fill="#FFFFFF" />
                      <circle cx="5.5" cy="10" r="2.2" fill="#FCD116" />
                    </svg>
                    <h3 style={{ fontSize: '22px' }}>Philippines</h3>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '30px',
                        fontWeight: '800',
                        letterSpacing: '-0.03em',
                        color: '#1E5631',
                        lineHeight: '1',
                      }}
                    >
                      3,233
                    </div>
                    <div style={{ fontSize: '13px', color: '#5B675F', fontWeight: '600', marginTop: '4px' }}>
                      H-2B visas in FY2025 · 2.3% of all
                    </div>
                  </div>
                  <p
                    style={{
                      margin: '0',
                      paddingTop: '12px',
                      borderTop: '1px solid #ECE5D3',
                      color: '#4A5A4F',
                      fontSize: '15px',
                    }}
                  >
                    <b style={{ color: '#16241B' }}>Main trades:</b>
                    {' Hotels and housekeeping, restaurants, construction'}
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="band" style={{ paddingTop: '0' }}>
            <div
              className="wrap split2"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr)',
                gap: '24px',
                alignItems: 'stretch',
              }}
            >
              <div
                style={{
                  borderRadius: '26px',
                  padding: '28px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  background: '#123A21',
                  color: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px',
                }}
              >
                <span className="kick" style={{ alignSelf: 'flex-start' }}>
                  H-2B in numbers, FY2025
                </span>
                <div>
                  <div
                    style={{
                      fontSize: '60px',
                      fontWeight: '800',
                      letterSpacing: '-0.04em',
                      lineHeight: '1',
                      color: '#F6B829',
                    }}
                  >
                    139,574
                  </div>
                  <p style={{ margin: '6px 0 0', color: '#D7E5D6' }}>H-2B visas issued worldwide</p>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '44px',
                      fontWeight: '800',
                      letterSpacing: '-0.04em',
                      lineHeight: '1',
                      color: '#FFFFFF',
                    }}
                  >
                    88%
                  </div>
                  <p style={{ margin: '6px 0 0', color: '#D7E5D6' }}>
                    went to workers from the five countries we recruit in
                  </p>
                </div>
              </div>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: '26px',
                  padding: '28px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <h3>Share of all H-2B visas by country, FY2025</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '6px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '120px minmax(0, 1fr) 64px',
                      gap: '14px',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontWeight: '700' }}>Mexico</span>
                    <div
                      style={{
                        height: '14px',
                        borderRadius: '999px',
                        background: '#ECE5D3',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: '100.0%',
                          height: '14px',
                          borderRadius: '999px',
                          background: '#1E5631',
                        }}
                      />
                    </div>
                    <span style={{ textAlign: 'right', fontWeight: '700', color: '#1E5631' }}>63.5%</span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '120px minmax(0, 1fr) 64px',
                      gap: '14px',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontWeight: '700' }}>Guatemala</span>
                    <div
                      style={{
                        height: '14px',
                        borderRadius: '999px',
                        background: '#ECE5D3',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: '13.7%',
                          height: '14px',
                          borderRadius: '999px',
                          background: '#5AA548',
                        }}
                      />
                    </div>
                    <span style={{ textAlign: 'right', fontWeight: '700', color: '#1E5631' }}>8.7%</span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '120px minmax(0, 1fr) 64px',
                      gap: '14px',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontWeight: '700' }}>Jamaica</span>
                    <div
                      style={{
                        height: '14px',
                        borderRadius: '999px',
                        background: '#ECE5D3',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: '12.3%',
                          height: '14px',
                          borderRadius: '999px',
                          background: '#5AA548',
                        }}
                      />
                    </div>
                    <span style={{ textAlign: 'right', fontWeight: '700', color: '#1E5631' }}>7.8%</span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '120px minmax(0, 1fr) 64px',
                      gap: '14px',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontWeight: '700' }}>El Salvador</span>
                    <div
                      style={{
                        height: '14px',
                        borderRadius: '999px',
                        background: '#ECE5D3',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: '8.7%',
                          height: '14px',
                          borderRadius: '999px',
                          background: '#5AA548',
                        }}
                      />
                    </div>
                    <span style={{ textAlign: 'right', fontWeight: '700', color: '#1E5631' }}>5.5%</span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '120px minmax(0, 1fr) 64px',
                      gap: '14px',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontWeight: '700' }}>Philippines</span>
                    <div
                      style={{
                        height: '14px',
                        borderRadius: '999px',
                        background: '#ECE5D3',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: '3.6%',
                          height: '14px',
                          borderRadius: '999px',
                          background: '#5AA548',
                        }}
                      />
                    </div>
                    <span style={{ textAlign: 'right', fontWeight: '700', color: '#1E5631' }}>2.3%</span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '120px minmax(0, 1fr) 64px',
                      gap: '14px',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontWeight: '700', color: '#5B675F' }}>All others</span>
                    <div
                      style={{
                        height: '14px',
                        borderRadius: '999px',
                        background: '#ECE5D3',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: '19.2%',
                          height: '14px',
                          borderRadius: '999px',
                          background: '#C9C2AE',
                        }}
                      />
                    </div>
                    <span style={{ textAlign: 'right', fontWeight: '700', color: '#5B675F' }}>12.2%</span>
                  </div>
                </div>
                <p className="src" style={{ marginTop: 'auto' }}>
                  Sources: U.S. Department of State and USCIS H-2B data.
                </p>
              </div>
            </div>
          </section>
          <section className="band" style={{ paddingTop: '0' }}>
            <div className="wrap">
              <div className="head">
                <div>
                  <span className="kick">Industries</span>
                  <h2>Who we hire for</h2>
                </div>
                <p>Crews recruited for the work they already know.</p>
              </div>
              <div
                className="mosaic"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gridTemplateRows: 'repeat(3, 210px)',
                  gap: '18px',
                }}
              >
                <div
                  className="mz"
                  style={{
                    gridColumn: '1 / span 2',
                    gridRow: '1 / span 2',
                    position: 'relative',
                    borderRadius: '22px',
                    overflow: 'hidden',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  }}
                >
                  <img
                    src={imgIndustryLandscaping}
                    loading="lazy"
                    alt="Landscaping and groundwork"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 50%',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background: 'linear-gradient(180deg, rgba(18,40,26,0) 45%, rgba(18,40,26,.85))',
                    }}
                  />
                  <h3
                    style={{
                      position: 'absolute',
                      left: '18px',
                      right: '18px',
                      bottom: '16px',
                      color: '#FFFFFF',
                      fontSize: '19px',
                    }}
                  >
                    Landscaping and groundwork
                  </h3>
                </div>
                <div
                  className="mz"
                  style={{
                    gridColumn: '3',
                    gridRow: '1 / span 2',
                    position: 'relative',
                    borderRadius: '22px',
                    overflow: 'hidden',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  }}
                >
                  <img
                    src={imgIndustryHotels}
                    loading="lazy"
                    alt="Hotels and housekeeping"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '45% 50%',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background: 'linear-gradient(180deg, rgba(18,40,26,0) 45%, rgba(18,40,26,.85))',
                    }}
                  />
                  <h3
                    style={{
                      position: 'absolute',
                      left: '18px',
                      right: '18px',
                      bottom: '16px',
                      color: '#FFFFFF',
                      fontSize: '19px',
                    }}
                  >
                    Hotels and housekeeping
                  </h3>
                </div>
                <div
                  className="mz"
                  style={{
                    gridColumn: '4',
                    gridRow: '1',
                    position: 'relative',
                    borderRadius: '22px',
                    overflow: 'hidden',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  }}
                >
                  <img
                    src={imgIndustryRestaurants}
                    loading="lazy"
                    alt="Restaurants and country clubs"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 40%',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background: 'linear-gradient(180deg, rgba(18,40,26,0) 45%, rgba(18,40,26,.85))',
                    }}
                  />
                  <h3
                    style={{
                      position: 'absolute',
                      left: '18px',
                      right: '18px',
                      bottom: '16px',
                      color: '#FFFFFF',
                      fontSize: '19px',
                    }}
                  >
                    Restaurants and country clubs
                  </h3>
                </div>
                <div
                  className="mz"
                  style={{
                    gridColumn: '4',
                    gridRow: '2',
                    position: 'relative',
                    borderRadius: '22px',
                    overflow: 'hidden',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  }}
                >
                  <img
                    src={imgIndustryAmusement}
                    loading="lazy"
                    alt="Amusement parks"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '55% 40%',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background: 'linear-gradient(180deg, rgba(18,40,26,0) 45%, rgba(18,40,26,.85))',
                    }}
                  />
                  <h3
                    style={{
                      position: 'absolute',
                      left: '18px',
                      right: '18px',
                      bottom: '16px',
                      color: '#FFFFFF',
                      fontSize: '19px',
                    }}
                  >
                    Amusement parks
                  </h3>
                </div>
                <div
                  className="mz"
                  style={{
                    gridColumn: '1 / span 2',
                    gridRow: '3',
                    position: 'relative',
                    borderRadius: '22px',
                    overflow: 'hidden',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  }}
                >
                  <img
                    src={imgIndustryConstruction}
                    loading="lazy"
                    alt="Construction"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 45%',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background: 'linear-gradient(180deg, rgba(18,40,26,0) 45%, rgba(18,40,26,.85))',
                    }}
                  />
                  <h3
                    style={{
                      position: 'absolute',
                      left: '18px',
                      right: '18px',
                      bottom: '16px',
                      color: '#FFFFFF',
                      fontSize: '19px',
                    }}
                  >
                    Construction
                  </h3>
                </div>
                <div
                  className="mz"
                  style={{
                    gridColumn: '3',
                    gridRow: '3',
                    position: 'relative',
                    borderRadius: '22px',
                    overflow: 'hidden',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  }}
                >
                  <img
                    src={imgIndustryFood}
                    loading="lazy"
                    alt="Food processing"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 40%',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background: 'linear-gradient(180deg, rgba(18,40,26,0) 45%, rgba(18,40,26,.85))',
                    }}
                  />
                  <h3
                    style={{
                      position: 'absolute',
                      left: '18px',
                      right: '18px',
                      bottom: '16px',
                      color: '#FFFFFF',
                      fontSize: '19px',
                    }}
                  >
                    Food processing
                  </h3>
                </div>
                <div
                  className="mz"
                  style={{
                    gridColumn: '4',
                    gridRow: '3',
                    position: 'relative',
                    borderRadius: '22px',
                    overflow: 'hidden',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  }}
                >
                  <img
                    src={imgIndustryForestry}
                    loading="lazy"
                    alt="Forestry"
                    style={{
                      position: 'absolute',
                      inset: '0',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '45% 40%',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background: 'linear-gradient(180deg, rgba(18,40,26,0) 45%, rgba(18,40,26,.85))',
                    }}
                  />
                  <h3
                    style={{
                      position: 'absolute',
                      left: '18px',
                      right: '18px',
                      bottom: '16px',
                      color: '#FFFFFF',
                      fontSize: '19px',
                    }}
                  >
                    Forestry
                  </h3>
                </div>
              </div>
            </div>
          </section>
          <section className="band" style={{ paddingTop: '0' }}>
            <div className="wrap">
              <div className="head">
                <div>
                  <span className="kick">Working with us</span>
                  <h2>What you get</h2>
                </div>
              </div>
              <div
                className="feat"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '20px' }}
              >
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '26px',
                    padding: '28px',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '16px',
                      background: '#FFEFC2',
                      color: '#1E5631',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
                    </svg>
                  </div>
                  <h3>One recruiter for your account</h3>
                  <p style={{ margin: '0', color: '#5B675F', fontSize: '16px' }}>
                    A dedicated person who knows your jobs, your crew and your dates, from the first call to
                    arrival day.
                  </p>
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '26px',
                    padding: '28px',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '16px',
                      background: '#FFEFC2',
                      color: '#1E5631',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
                    </svg>
                  </div>
                  <h3>Fast recruitment on the spot</h3>
                  <p style={{ margin: '0', color: '#5B675F', fontSize: '16px' }}>
                    Our people already live and work in each country, so candidates are met, interviewed and
                    checked locally, in days, not weeks.
                  </p>
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '26px',
                    padding: '28px',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '16px',
                      background: '#FFEFC2',
                      color: '#1E5631',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M2 16l20-6-20-6 4 6z" />
                      <path d="M6 10h8" />
                    </svg>
                  </div>
                  <h3>Travel and accommodation support</h3>
                  <p style={{ margin: '0', color: '#5B675F', fontSize: '16px' }}>
                    We help book flights and ground transport and help you line up housing near the jobsite
                    before the crew lands.
                  </p>
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '26px',
                    padding: '28px',
                    boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '16px',
                      background: '#FFEFC2',
                      color: '#1E5631',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="4" y="3" width="16" height="18" rx="2" />
                      <path d="M8 8h8M8 12h8M8 16h5" />
                    </svg>
                  </div>
                  <h3>Consulate support</h3>
                  <p style={{ margin: '0', color: '#5B675F', fontSize: '16px' }}>
                    Documents checked, visa forms filled in and interviews scheduled, so every worker walks
                    into the consulate prepared.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="band mission" data-dark="">
            <div className="wrap grid">
              <div>
                <h2>
                  {'Crews that arrive '}
                  <em>ready to work.</em>
                </h2>
                <p>
                  Before anyone travels, every worker goes through an orientation with our team, so day one on
                  your site is a working day.
                </p>
                <ul>
                  <li>
                    <i>1</i>The job offer, pay and hours explained in their own language.
                  </li>
                  <li>
                    <i>2</i>Safety basics and what your jobsite expects.
                  </li>
                  <li>
                    <i>3</i>What to bring, how travel works and who meets them on arrival.
                  </li>
                </ul>
              </div>
              <div className="stack">
                <div className="ph a">
                  <img
                    src={imgRecruitOrientation}
                    loading="lazy"
                    alt="Pre-departure orientation with the H2 Crew team"
                  />
                </div>
                <div className="ph b">
                  <img
                    src={imgRecruitAirport}
                    loading="lazy"
                    alt="Crew ready to travel at the airport"
                    style={{ objectPosition: '55% 40%' }}
                  />
                </div>
              </div>
            </div>
          </section>
          <section
            className="band"
            id="quote"
            style={{ background: 'linear-gradient(180deg, #FCFAF4, #FFF2CF)' }}
          >
            <div
              className="wrap"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)',
                gap: '40px',
                alignItems: 'center',
              }}
            >
              <div>
                <span className="kick">Recruitment quote</span>
                <h2>Tell us who you need.</h2>
                <p style={{ marginTop: '16px', fontSize: '19px', color: '#4A5A4F', maxWidth: '440px' }}>
                  Send the basics and we'll come back with a recruitment plan and a price.
                </p>
              </div>
              <form
                onSubmit={forms.quote.onSubmit}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '26px',
                  padding: '28px',
                  boxShadow: '0 1px 2px rgba(18,58,33,.06), 0 12px 32px -8px rgba(18,58,33,.18)',
                  display: 'grid',
                  gap: '16px',
                }}
                noValidate
              >
                <div
                  className="two"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
                    gap: '16px',
                  }}
                >
                  <label
                    style={{
                      fontWeight: '700',
                      fontSize: '14px',
                      color: '#5B675F',
                      display: 'grid',
                      gap: '6px',
                    }}
                  >
                    Positions
                    <input name="positions" placeholder="e.g. landscape laborers" className="qf-in" />
                  </label>
                  <label
                    style={{
                      fontWeight: '700',
                      fontSize: '14px',
                      color: '#5B675F',
                      display: 'grid',
                      gap: '6px',
                    }}
                  >
                    Headcount
                    <input name="headcount" inputMode="numeric" placeholder="e.g. 12" className="qf-in" />
                  </label>
                </div>
                <div
                  className="two"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
                    gap: '16px',
                  }}
                >
                  <label
                    style={{
                      fontWeight: '700',
                      fontSize: '14px',
                      color: '#5B675F',
                      display: 'grid',
                      gap: '6px',
                    }}
                  >
                    Start date
                    <input name="start" type="date" className="qf-in" />
                  </label>
                  <label
                    style={{
                      fontWeight: '700',
                      fontSize: '14px',
                      color: '#5B675F',
                      display: 'grid',
                      gap: '6px',
                    }}
                  >
                    Preferred country
                    <select name="country" className="qf-in">
                      <option>No preference</option>
                      <option>Mexico</option>
                      <option>Guatemala</option>
                      <option>Jamaica</option>
                      <option>El Salvador</option>
                      <option>Philippines</option>
                    </select>
                  </label>
                </div>
                <div
                  className="two"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
                    gap: '16px',
                  }}
                >
                  <label
                    style={{
                      fontWeight: '700',
                      fontSize: '14px',
                      color: '#5B675F',
                      display: 'grid',
                      gap: '6px',
                    }}
                  >
                    Company
                    <input name="company" autoComplete="organization" className="qf-in" />
                  </label>
                  <label
                    style={{
                      fontWeight: '700',
                      fontSize: '14px',
                      color: '#5B675F',
                      display: 'grid',
                      gap: '6px',
                    }}
                  >
                    Email
                    <input name="email" type="email" autoComplete="email" className="qf-in" />
                  </label>
                </div>
                <button
                  disabled={forms.quote.sending}
                  className="btn sun"
                  type="submit"
                  style={{ justifySelf: 'start' }}
                >
                  Get my quote
                </button>
                <p className="msg form-status" role="status">
                  {forms.quote.status}
                </p>
              </form>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
