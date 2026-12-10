import type { LucideIcon } from 'lucide-react';

export type Tool = {
  name: string;
  category: string;
  description: string;
  icon: LucideIcon;
  color: string;
};

export default function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon;

  return (
    <article className="tool-card">
      <div className="flex items-center justify-between gap-3">
        <span className={`tool-icon ${tool.color}`}><Icon size={24} aria-hidden="true" /></span>
        <span className="category">{tool.category}</span>
      </div>
      <h3>{tool.name}</h3>
      <p>{tool.description}</p>
    </article>
  );
}
