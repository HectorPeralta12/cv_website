export function TextLink({ href, children }) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="underline decoration-line-strong underline-offset-4 transition-colors duration-300 ease-smooth hover:text-ink hover:decoration-muted"
    >
      {children}
    </a>
  );
}

// A heading with a faint hex index, e.g. "0x02  Projects".
export default function Section({ index, title, children }) {
  const id = title.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
  return (
    <section aria-labelledby={id} className="mt-16">
      <h2 id={id} className="group mb-6 flex items-baseline gap-3 font-serif text-2xl font-semibold text-ink">
        <span className="font-mono text-xs font-normal text-faint transition-colors duration-300 ease-smooth group-hover:text-signal">
          0x{String(index).padStart(2, '0')}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

// A row in a divided list: main text on the left, mono detail on the right.
export function Row({ title, sub, note, detail, body }) {
  return (
    <li className="border-t border-line py-3">
      <div className="flex items-baseline justify-between gap-6">
        <div>
          <p className="text-lg text-ink">{title}</p>
          {sub && <p className="text-base text-muted">{sub}</p>}
          {note && <p className="mt-1 font-mono text-xs text-faint">{note}</p>}
        </div>
        <span className="shrink-0 text-right font-mono text-xs text-faint">{detail}</span>
      </div>
      {body && <p className="mt-2 text-base text-body">{body}</p>}
    </li>
  );
}
