import { appConfig } from '../config/appConfig';

const stack = ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React'];

export default function About() {
  return (
    <section className="shell section page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE PROJECT</p>
          <h1>About {appConfig.appName}</h1>
          <p className="intro">A sample frontend for learning how an application moves from source to cluster.</p>
        </div>
      </div>
      <div className="about-grid">
        <article className="tool-card about-card">
          <h2>What is {appConfig.appName}?</h2>
          <p>It’s a compact guide to DevOps tools and a sample workload you can use to practice delivering software.</p>
        </article>
        <article className="tool-card about-card">
          <h2>Why this project exists</h2>
          <p>The lab uses visible release details to show when a new container image reaches {appConfig.deploymentPlatform}. It also gives you a workload for experimenting with automated synchronization and self-healing.</p>
        </article>
        <article className="tool-card about-card">
          <h2>How GitOps works</h2>
          <p>Git stores the desired deployment state. A controller such as {appConfig.gitOpsTool} compares that state with the cluster and can apply changes or repair drift when configured to do so.</p>
        </article>
        <article className="tool-card about-card">
          <h2>Built with</h2>
          <ul className="flex flex-wrap gap-2" aria-label="Application technologies">
            {stack.map(technology => <li className="category" key={technology}>{technology}</li>)}
          </ul>
        </article>
      </div>
    </section>
  );
}
