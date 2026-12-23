import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function Layout({ slug, children }) {
  return (
    <div className={`site pg-${slug}`}>
      <a className="skip-link" href="#content">Skip to content</a>
      <Header />
      <div id="content">{children}</div>
      <Footer />
    </div>
  );
}
