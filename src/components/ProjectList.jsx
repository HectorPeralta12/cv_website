import { useState } from 'react';
import { TextLink } from './Section';

// Short, stable, commit-style hash for a project id. Purely decorative.
function shortHash(id) {
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

function ProjectRow({ project, projects, expanded, onToggle }) {
  return (
    <li className="border-t border-line">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={`project-${project.id}`}
        className="group flex w-full items-baseline justify-between gap-6 py-3 text-left"
      >
        <span className="flex items-baseline gap-3">
          <span
            aria-hidden="true"
            className={`font-mono text-xs transition-[transform,color] duration-500 ease-smooth ${
              expanded ? 'rotate-90 text-signal' : 'text-faint group-hover:text-muted'
            }`}
          >
            ›
          </span>
          <span className="text-lg text-ink">{project.title}</span>
        </span>
        <span className="flex shrink-0 items-baseline gap-3 font-mono text-xs">
          <span className="hidden text-faint opacity-0 transition-opacity duration-300 ease-smooth group-hover:opacity-100 sm:inline">
            {shortHash(project.id)}
          </span>
          {project.award && <span className="text-alert">{projects.award}</span>}
          <span className="hidden text-faint sm:inline">{project.stack}</span>
        </span>
      </button>

      <div id={`project-${project.id}`} hidden={!expanded} className="animate-[fade-up_400ms_var(--ease-smooth)] pb-4 pl-6">
        <p className="text-base text-body">{project.body}</p>
        <p className="mt-2 flex flex-wrap gap-x-3 font-mono text-xs text-faint">
          <span className="sm:hidden">{project.stack}</span>
          {project.url && <TextLink href={project.url}>{projects.source} ↗</TextLink>}
        </p>
      </div>
    </li>
  );
}

export default function ProjectList({ projects }) {
  const [open, setOpen] = useState(null);

  return (
    <div className="flex flex-col gap-8">
      {Object.entries(projects.groups).map(([group, label]) => (
        <div key={group}>
          <p className="mb-2 font-mono text-xs text-faint">
            <span className="text-signal">#</span> {label}
          </p>
          <ul className="border-b border-line">
            {projects.list
              .filter((project) => project.group === group)
              .map((project) => (
                <ProjectRow
                  key={project.id}
                  project={project}
                  projects={projects}
                  expanded={open === project.id}
                  onToggle={() => setOpen(open === project.id ? null : project.id)}
                />
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
