import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ToolsSection from './components/ToolsSection';
import { appConfig } from './config/appConfig';
import About from './pages/About';
import Deployment from './pages/Deployment';
import Home from './pages/Home';

const pages = new Map([
  ['/', { title: '', content: <Home /> }],
  ['/tools', { title: 'Tools', content: <ToolsSection /> }],
  ['/deployment', { title: 'Deployment', content: <Deployment /> }],
  ['/about', { title: 'About', content: <About /> }],
]);

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const page = pages.get(path);
  const title = page?.title ?? 'Page not found';
  document.title = title ? `${title} | ${appConfig.appName}` : appConfig.appName;

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar path={path} />
      <main id="main" tabIndex={-1}>
        {page?.content ?? (
          <section className="shell section page-section">
            <h1>Page not found</h1>
            <a className="button primary mt-6" href="/">Back to home</a>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
