import { Activity, Box, Boxes, ChartNoAxesCombined, GitBranch, Layers3, Network, Workflow, Wrench } from 'lucide-react';
import ToolCard from './ToolCard';
import type { Tool } from './ToolCard';

const tools: Tool[] = [
  { name: 'Docker', category: 'Containers', icon: Box, color: 'blue', description: 'Package applications and their dependencies into portable container images.' },
  { name: 'Kubernetes', category: 'Orchestration', icon: Network, color: 'violet', description: 'Deploy, scale, and recover containerized workloads across a cluster.' },
  { name: 'Argo CD', category: 'GitOps', icon: GitBranch, color: 'peach', description: 'Keep Kubernetes applications in sync with the desired state defined in Git.' },
  { name: 'Jenkins', category: 'CI/CD', icon: Workflow, color: 'peach', description: 'Automate build, test, and release workflows with a configurable CI server.' },
  { name: 'GitHub Actions', category: 'CI/CD', icon: Boxes, color: 'blue', description: 'Run build, test, and deployment workflows in response to repository events.' },
  { name: 'Terraform', category: 'Infrastructure', icon: Layers3, color: 'violet', description: 'Define and provision infrastructure using version-controlled configuration.' },
  { name: 'Ansible', category: 'Automation', icon: Wrench, color: 'mint', description: 'Automate system configuration and application setup with reusable playbooks.' },
  { name: 'Prometheus', category: 'Monitoring', icon: Activity, color: 'peach', description: 'Collect time-series metrics and evaluate alerting rules for your systems.' },
  { name: 'Grafana', category: 'Visualization', icon: ChartNoAxesCombined, color: 'mint', description: 'Explore metrics and trends in dashboards backed by multiple data sources.' },
];

export default function ToolsSection({ popular = false }: { popular?: boolean }) {
  const Heading = popular ? 'h2' : 'h1';

  return (
    <section className={`shell section ${popular ? '' : 'page-section'}`}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE TOOLKIT</p>
          <Heading>{popular ? 'Popular DevOps tools' : 'DevOps tools'}</Heading>
          <p className="intro">{popular ? 'Three tools behind the lab’s delivery workflow.' : 'Explore nine tools for building, shipping, and operating software.'}</p>
        </div>
        {popular && <a className="button secondary" href="/tools">Browse all tools</a>}
      </div>
      <div className="tool-grid">
        {(popular ? tools.slice(0, 3) : tools).map(tool => <ToolCard key={tool.name} tool={tool} />)}
      </div>
    </section>
  );
}
