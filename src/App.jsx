import { useEffect, useState } from 'react';
import { content } from './content';
import Header from './components/Header';
import Bio from './components/Bio';
import Section, { Row, TextLink } from './components/Section';
import ProjectList from './components/ProjectList';
import ContactList from './components/ContactList';

function initialLanguage() {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Storage can be unavailable in private windows.
  }
  return navigator.language?.startsWith('es') ? 'es' : 'en';
}

function App() {
  const [lang, setLang] = useState(initialLanguage);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // Ignore, the toggle still works for this visit.
    }
  }, [lang]);

  return (
    <>
      <a
        href="#main"
        className="fixed top-4 left-4 z-50 -translate-y-24 rounded-md bg-ink px-3 py-2 font-mono text-xs text-void focus:translate-y-0"
      >
        {t.skip}
      </a>

      <Header t={t} lang={lang} setLang={setLang} />

      <main id="main" className="mx-auto max-w-[640px] px-6 pb-16">
        <Bio bio={t.bio} />

        <Section index={1} title={t.focus.title}>
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {t.focus.items.map((item) => (
              <li key={item} className="flex items-center gap-3 text-lg text-body">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-line-strong" />
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section index={2} title={t.experience.title}>
          <ul className="border-b border-line">
            {t.experience.items.map((item) => (
              <Row
                key={item.org}
                title={item.role}
                sub={item.url ? <TextLink href={item.url}>{item.org} ↗</TextLink> : item.org}
                detail={<>{item.when}<br />{item.place}</>}
                body={item.body}
              />
            ))}
          </ul>
        </Section>

        <Section index={3} title={t.projects.title}>
          <ProjectList projects={t.projects} />
        </Section>

        <Section index={4} title={t.education.title}>
          <ul className="border-b border-line">
            {t.education.items.map((item) => (
              <Row key={item.title} title={item.title} sub={item.org} note={item.note} detail={item.when} />
            ))}
          </ul>
        </Section>

        <Section index={5} title={t.certifications.title}>
          <ul className="border-b border-line">
            {t.certifications.items.map((item) => (
              <Row key={item.title} title={item.title} detail={item.org} />
            ))}
          </ul>
        </Section>

        <Section index={6} title={t.contact.title}>
          <ContactList c={t.contact} languages={t.languages} />
        </Section>
      </main>

      <footer className="mx-auto max-w-[640px] px-6 pb-12 font-mono text-xs text-faint">
        <p>
          <span className="text-signal">$</span> {t.footer.updated} {import.meta.env.VITE_BUILD_DATE} · {t.footer.built}
        </p>
      </footer>
    </>
  );
}

export default App;
