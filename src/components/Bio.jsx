import { useState } from 'react';
import { TextLink } from './Section';

const MODES = ['short', 'technical'];

export default function Bio({ bio }) {
  const [mode, setMode] = useState('short');

  return (
    <section aria-label={bio.label}>
      <div className="mb-6 flex items-end justify-between border-b border-line text-sm">
        <span className="pb-2 font-mono text-xs text-faint">{bio.label}</span>
        <div role="tablist" aria-label={bio.label} className="flex gap-4">
          {MODES.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              onClick={() => setMode(id)}
              className={`relative pb-2 font-mono text-xs transition-colors duration-300 ease-smooth ${
                mode === id ? 'text-ink' : 'text-faint hover:text-muted'
              }`}
            >
              {bio[id]}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-px h-px origin-left bg-ink transition-transform duration-500 ease-smooth ${
                  mode === id ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div key={mode} role="tabpanel" className="flex animate-[fade-up_500ms_var(--ease-smooth)] flex-col gap-4">
        {bio.paragraphs[mode].map((parts, i) => (
          <p key={i} className="text-lg text-body">
            {parts.map((part, j) =>
              typeof part === 'string' ? part : <TextLink key={j} href={part.href}>{part.text}</TextLink>
            )}
          </p>
        ))}
      </div>
    </section>
  );
}
