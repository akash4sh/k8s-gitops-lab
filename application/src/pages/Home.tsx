import { GitBranch } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import ToolsSection from '../components/ToolsSection';
import { appConfig } from '../config/appConfig';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ToolsSection popular />
      <section className="shell purpose">
        <div className="purpose-panel">
          <span className="tool-icon mint"><GitBranch size={23} aria-hidden="true" /></span>
          <div>
            <h2>A small app for learning GitOps</h2>
            <p>Use {appConfig.appName} to practice containerizing a frontend, rolling out a release, and watching {appConfig.gitOpsTool} restore the declared state when a cluster drifts.</p>
          </div>
          <a className="button secondary" href="/about">About the project</a>
        </div>
      </section>
    </>
  );
}
