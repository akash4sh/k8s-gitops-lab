import { Layers3, MessageSquare } from 'lucide-react';
import { appConfig } from '../config/appConfig';

const fields = [
  ['Application name', appConfig.appName],
  ['Application version', appConfig.version],
  ['Release name', appConfig.releaseName],
  ['Environment', appConfig.environment],
  ['Deployment platform', appConfig.deploymentPlatform],
  ['GitOps tool', appConfig.gitOpsTool],
];

export default function DeploymentInfo() {
  return (
    <article className="deployment-card">
      <div className="deployment-header flex items-center gap-4">
        <span className="tool-icon mint"><Layers3 size={23} aria-hidden="true" /></span>
        <h2>Application information</h2>
      </div>
      <dl className="deployment-grid">
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        <div className="deployment-message">
          <dt className="flex items-center gap-2"><MessageSquare size={16} aria-hidden="true" /> Deployment message</dt>
          <dd>{appConfig.deploymentMessage}</dd>
        </div>
      </dl>
    </article>
  );
}
