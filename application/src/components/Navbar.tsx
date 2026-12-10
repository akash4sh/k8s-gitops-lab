import { Terminal } from 'lucide-react';
import { appConfig } from '../config/appConfig';

const links = [
  { href: '/', label: 'Home' },
  { href: '/tools', label: 'Tools' },
  { href: '/deployment', label: 'Deployment' },
  { href: '/about', label: 'About' },
];

export default function Navbar({ path }: { path: string }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="/">
          <span className="brand-icon"><Terminal size={20} aria-hidden="true" /></span>
          {appConfig.appName}
        </a>
        <nav aria-label="Main navigation">
          {links.map(({ href, label }) => (
            <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        <a className="version" href="/deployment" aria-label={`Deployment details for version ${appConfig.version}`}>
          v{appConfig.version}
        </a>
      </div>
    </header>
  );
}
