import { useEffect, useState } from 'react';
import HeaderNetwork from './HeaderNetwork';

const COMMAND = 'whoami';

function Prompt() {
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(COMMAND.length);
      return;
    }
    if (typed >= COMMAND.length) return;
    const timer = setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 600 : 90);
    return () => clearTimeout(timer);
  }, [typed]);

  return (
    <p className="font-mono text-sm text-faint" aria-label={`hector@prague:~$ ${COMMAND}`}>
      <span className="text-signal">hector@prague</span>:~$ <span className="text-muted">{COMMAND.slice(0, typed)}</span>
      <span aria-hidden="true" className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-muted" />
    </p>
  );
}

function LanguageToggle({ lang, setLang }) {
  return (
    <div role="group" aria-label="Language" className="flex items-center gap-2 font-mono text-xs">
      {['en', 'es'].map((code, i) => (
        <span key={code} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="text-line-strong">/</span>}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            className={`py-1 transition-colors duration-300 ease-smooth ${lang === code ? 'text-ink' : 'text-faint hover:text-muted'}`}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}

export default function Header({ t, lang, setLang }) {
  return (
    <header className="relative">
      <HeaderNetwork />
      <div className="relative mx-auto max-w-[640px] px-6 pt-16 pb-12">
        <div className="mb-16 flex items-center justify-between gap-4">
          <Prompt />
          <LanguageToggle lang={lang} setLang={setLang} />
        </div>

        <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink">{t.name}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted">
          <span>{t.role}</span>
          <span aria-hidden="true" className="hidden text-line-strong sm:inline">·</span>
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="pulse-dot absolute inset-0 rounded-full bg-signal" />
              <span className="relative h-2 w-2 rounded-full bg-signal" />
            </span>
            {t.status}
          </span>
        </div>
      </div>
    </header>
  );
}
