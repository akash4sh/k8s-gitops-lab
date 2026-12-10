import { Box, GitBranch, Layers3 } from 'lucide-react';
import { appConfig } from '../config/appConfig';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="shell hero-layout">
        <div>
          <p className="eyebrow">THE GITOPS LAB</p>
          <h1>From commit<br />to <span>cluster.</span></h1>
          <p className="hero-copy">Welcome to {appConfig.appName}. Explore the tools and practices that help development and operations teams build, ship, and run software together.</p>
          <div className="flex flex-wrap gap-3">
            <a className="button primary" href="/tools">Explore tools</a>
            <a className="button secondary" href="/deployment">View deployment</a>
          </div>
        </div>
        <figure className="pipeline">
          <figcaption><GitBranch size={17} aria-hidden="true" /> GitOps delivery workflow</figcaption>
          <ol>
            <li>
              <span className="tool-icon mint"><GitBranch size={21} aria-hidden="true" /></span>
              <div><strong>Source</strong><span>Commit a configuration change</span></div>
            </li>
            <li>
              <span className="tool-icon blue"><Box size={21} aria-hidden="true" /></span>
              <div><strong>Build</strong><span>Package a new container image</span></div>
            </li>
            <li>
              <span className="tool-icon violet"><Layers3 size={21} aria-hidden="true" /></span>
              <div><strong>Sync</strong><span>Apply the desired state with {appConfig.gitOpsTool}</span></div>
            </li>
          </ol>
        </figure>
      </div>
    </section>
  );
}
