import { useEffect, useState } from 'react';
import { contact } from '../content';
import { TextLink } from './Section';

export default function ContactList({ c, languages }) {
  const [copyState, setCopyState] = useState('idle');

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = setTimeout(() => setCopyState('idle'), 2000);
    return () => clearTimeout(timer);
  }, [copyState]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  const copyLabel = { idle: c.copy, copied: c.copied, failed: c.failed }[copyState];
  const rows = [
    { label: 'LinkedIn', value: <TextLink href={contact.linkedin}>in/hectorperram</TextLink> },
    { label: 'GitHub', value: <TextLink href={contact.github}>HectorPeralta12</TextLink> },
    { label: c.phone, value: <TextLink href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</TextLink> },
  ];

  return (
    <>
      <p className="mb-6 text-lg text-body">{c.intro}</p>
      <ul>
        <li className="flex items-baseline justify-between gap-6 border-t border-line py-3">
          <span className="font-mono text-xs text-faint">{c.email}</span>
          <button
            type="button"
            onClick={copyEmail}
            className="group flex items-baseline gap-3 text-right"
          >
            <span
              role="status"
              className={`font-mono text-xs transition-colors duration-300 ease-smooth ${copyState === 'idle' ? 'hidden sm:inline' : ''} ${
                copyState === 'copied' ? 'text-signal' : copyState === 'failed' ? 'text-alert' : 'text-faint group-hover:text-muted'
              }`}
            >
              {copyLabel}
            </span>
            <span className="text-base text-ink">{contact.email}</span>
          </button>
        </li>
        {rows.map((row) => (
          <li key={row.label} className="flex items-baseline justify-between gap-6 border-t border-line py-3">
            <span className="font-mono text-xs text-faint">{row.label}</span>
            <span className="text-base text-body">{row.value}</span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line pt-3 font-mono text-xs text-faint">{languages}</p>
    </>
  );
}
