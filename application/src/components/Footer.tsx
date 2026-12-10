import { Terminal } from 'lucide-react';
import { appConfig } from '../config/appConfig';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3"><Terminal size={18} aria-hidden="true" /> {appConfig.appName}</div>
        <span>GitOps learning project</span>
      </div>
    </footer>
  );
}
