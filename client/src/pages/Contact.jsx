import { Link } from 'react-router-dom';
import useSubmitForm from '../hooks/useSubmitForm.js';
import usePageTitle from '../hooks/usePageTitle.js';
import '../styles/pages/contact.css';
import imgCta from '../assets/img/cta.jpg';

export default function Contact() {
  usePageTitle('Contact');
  const forms = {
    contact: useSubmitForm('contact'),
  };
  return (
    <>
      <main>
        <div data-page="contact" className="on">
          <section className="phero" data-dark="" style={{ paddingBottom: '72px' }}>
            <div className="in" style={{ gridTemplateColumns: 'minmax(0,1fr)' }}>
              <div>
                <span className="kick">Contact</span>
                <h1>Let's plan your season.</h1>
                <p style={{ maxWidth: '620px' }}>
                  Tell us about your jobs and dates. We'll come back with a plan and timeline.
                </p>
              </div>
            </div>
          </section>
          <section className="band" style={{ paddingTop: '56px' }}>
            <div className="wrap split">
              <form onSubmit={forms.contact.onSubmit} id="form" noValidate>
                <div>
                  <h3 className="cx-h">Tell us about your season</h3>
                  <p className="cx-sub">Takes about a minute.</p>
                </div>
                <div className="two">
                  <label>
                    Your name
                    <input id="f-name" autoComplete="name" required name="name" />
                  </label>
                  <label>
                    Company
                    <input id="f-co" autoComplete="organization" name="company" />
                  </label>
                </div>
                <div className="two">
                  <label>
                    Email
                    <input id="f-email" type="email" autoComplete="email" required name="email" />
                  </label>
                  <label>
                    Phone
                    <input id="f-phone" type="tel" autoComplete="tel" name="phone" />
                  </label>
                </div>
                <div className="two">
                  <label>
                    Industry
                    <select id="f-ind" name="industry">
                      <option value="">Choose one</option>
                      <option>Landscaping and groundwork</option>
                      <option>Hotels and housekeeping</option>
                      <option>Restaurants and country clubs</option>
                      <option>Construction</option>
                      <option>Amusement parks</option>
                      <option>Food processing</option>
                      <option>Forestry</option>
                      <option>Other</option>
                    </select>
                  </label>
                  <label>
                    Workers needed
                    <input id="f-num" inputMode="numeric" name="workers" />
                  </label>
                </div>
                <label>
                  Start date and anything else we should know
                  <textarea id="f-msg" name="message" />
                </label>
                <div>
                  <button disabled={forms.contact.sending} className="btn dark" type="submit">
                    Send
                  </button>
                </div>
                <p id="f-out" role="status" className="msg form-status">
                  {forms.contact.status}
                </p>
              </form>
              <div className="cinfo">
                <div className="cx-talk" data-dark="">
                  <h3>Prefer to talk?</h3>
                  <p>Call or email us directly. A real person answers.</p>
                  <a className="cx-line" href="tel:+17547042090">
                    <i aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                      </svg>
                    </i>
                    <span>
                      <small>Call</small>
                      <b>(754) 704-2090</b>
                    </span>
                  </a>
                  <a className="cx-line" href="mailto:hello@h2crewagency.com">
                    <i aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 6-10 7L2 6" />
                      </svg>
                    </i>
                    <span>
                      <small>Email</small>
                      <b>hello@h2crewagency.com</b>
                    </span>
                  </a>
                </div>
                <div className="cx-next">
                  <h3>What happens next</h3>
                  <ol>
                    <li>
                      <b>1</b>
                      <span>
                        <strong>We review your request</strong>Your jobs, dates and how many workers you need.
                      </span>
                    </li>
                    <li>
                      <b>2</b>
                      <span>
                        <strong>We give you a call</strong>A short talk to understand your season.
                      </span>
                    </li>
                    <li>
                      <b>3</b>
                      <span>
                        <strong>You get a plan</strong>A clear timeline and a flat $2,900 per case.
                      </span>
                    </li>
                  </ol>
                </div>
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
            <a className="btn sun" href="tel:+17547042090">
              Call (754) 704-2090
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
