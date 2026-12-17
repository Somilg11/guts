'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import DocsContent from '../components/docs-content';
import BenchmarksContent from '../components/benchmarks-content';
import styles from './page.module.css';

const commands = {
  npm: 'npm i guts-validator',
  pnpm: 'pnpm add guts-validator',
  yarn: 'yarn add guts-validator',
  bun: 'bun add guts-validator',
};
type ContentDialog = 'docs' | 'benchmarks';
type IconName = 'arrow' | 'github' | 'copy' | 'check' | 'book' | 'chart' | 'close';

function Icon({ name, size = 17 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M7 17 17 7M7 7h10v10" />,
    github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-3.9c0-1 .1-1.6-.5-2.2 3.3-.4 6.7-1.6 6.7-7.2 0-1.6-.5-2.9-1.5-3.9.2-.4.7-1.9-.2-3.8 0 0-1.2-.4-4 1.5a13.8 13.8 0 0 0-7 0C5.2.6 4 .9 4 .9c-.9 1.9-.4 3.4-.2 3.8a5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.4 6.8 6.7 7.2-.5.5-.6 1.1-.5 2.2V22" /></>,
    copy: <><rect x="8" y="8" width="12" height="13" rx="2" /><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    book: <><path d="M12 5v15M3 4h5a4 4 0 0 1 4 2 4 4 0 0 1 4-2h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3Z" /></>,
    chart: <path d="M4 4v16h17M9 15v-4m5 4V7m5 8V4" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function SwordMark() {
  return <Image src="/illustrations/sword.png" alt="" width={36} height={36} className={styles.sword} />;
}

const illustrations = [
  { name: 'schema', label: 'A familiar schema API.', className: styles.schemaArt },
  { name: 'chip', label: 'Rust under the hood.', className: styles.chipArt },
  { name: 'stream', label: 'Ready for your AI streams.', className: styles.streamArt },
  { name: 'memory', label: 'Built to do the heavy lifting.', className: styles.memoryArt },
];

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<keyof typeof commands>('npm');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [activeDialog, setActiveDialog] = useState<ContentDialog | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const docsDialog = useRef<HTMLDialogElement>(null);
  const benchmarksDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function openContent(kind: ContentDialog) {
    const target = kind === 'docs' ? docsDialog.current : benchmarksDialog.current;
    const other = kind === 'docs' ? benchmarksDialog.current : docsDialog.current;
    if (other?.open) other.close();
    if (!target?.open) target?.showModal();
    target?.querySelector<HTMLDivElement>('[data-dialog-scroll]')?.scrollTo(0, 0);
    setActiveDialog(kind);
  }

  async function copyCommand() {
    if (timer.current) clearTimeout(timer.current);
    try { await navigator.clipboard.writeText(commands[activeTab]); setCopyState('copied'); }
    catch { setCopyState('error'); }
    timer.current = setTimeout(() => setCopyState('idle'), 2500);
  }

  return (
    <div className={styles.landing}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Guts home"><SwordMark /><span>guts</span></Link>
        <div className={styles.headerRight}><a className={styles.version} href="https://www.npmjs.com/package/guts-validator" target="_blank" rel="noreferrer">v1.0.4</a><a href="https://github.com/Somilg11/guts" target="_blank" rel="noreferrer" className={styles.github}><Icon name="github" /><span>GitHub</span><Icon name="arrow" size={13} /></a></div>
      </header>

      <main className={styles.canvas}>
        {illustrations.map((art) => <figure key={art.name} className={`${styles.art} ${art.className}`}><Image src={`/illustrations/${art.name}.png`} alt="" width={200} height={170} className={styles.artImage} /><figcaption>{art.label}</figcaption></figure>)}
        <button className={`${styles.benchmarkNote} ${styles.throughputNote}`} onClick={() => openContent('benchmarks')} aria-haspopup="dialog" aria-controls="guts-benchmarks">
          <strong>Throughput,<br />side by side.</strong>
          <span>Guts · Ajv · Zod <Icon name="arrow" size={11} /></span>
          <svg viewBox="0 0 150 8" fill="none" aria-hidden="true"><path d="M2 6C44 1 102 1 148 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </button>
        <button className={`${styles.benchmarkNote} ${styles.latencyNote}`} onClick={() => openContent('benchmarks')} aria-haspopup="dialog" aria-controls="guts-benchmarks">
          <strong>Latency. Memory.<br />See the details.</strong>
          <span>Explore benchmarks <Icon name="arrow" size={11} /></span>
          <svg viewBox="0 0 150 8" fill="none" aria-hidden="true"><path d="M2 4C47 1 108 1 148 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </button>
        <section className={styles.hero} aria-labelledby="hero-title">
          <p className={styles.eyebrow}><span /> NATIVE RUST. FAMILIAR TYPESCRIPT.</p>
          <h1 id="hero-title">Schema validation.<br />With a little more guts.</h1>
          <p className={styles.description}>A familiar API with a native Rust engine.<br />Define your schema. Validate your data. Keep building.</p>
          <div className={styles.install}>
            <div className={styles.installTop}><div className={styles.tabs} role="tablist" aria-label="Package manager">{(Object.keys(commands) as (keyof typeof commands)[]).map((tab, index, tabs) => <button key={tab} id={`tab-${tab}`} role="tab" tabIndex={activeTab === tab ? 0 : -1} aria-selected={activeTab === tab} aria-controls="install-command" onKeyDown={(event) => { if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return; event.preventDefault(); const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; setActiveTab(next); document.getElementById(`tab-${next}`)?.focus(); }} onClick={() => { setActiveTab(tab); setCopyState('idle'); }} className={activeTab === tab ? styles.activeTab : ''}><Image src={`/icons/${tab}.svg`} alt="" width={14} height={14} className={styles.brandIcon} />{tab}</button>)}</div><button onClick={copyCommand} className={styles.copyButton} aria-label={copyState === 'copied' ? 'Command copied' : 'Copy install command'}><Icon name={copyState === 'copied' ? 'check' : 'copy'} size={15} /></button></div>
            <div className={styles.commandRow}><code id="install-command" role="tabpanel" aria-labelledby={`tab-${activeTab}`}><span>$</span> {commands[activeTab]}</code></div>
            <span role="status" className={styles.copyStatus}>{copyState === 'copied' ? 'Copied to clipboard' : copyState === 'error' ? 'Select the command to copy it manually.' : ''}</span>
          </div>
          <button className={styles.getStarted} onClick={() => openContent('docs')}>Get started <span>↗</span></button>
          <p className={styles.compatibility}><span><Image src="/icons/nodedotjs.svg" alt="" width={13} height={13} className={styles.brandIcon} />Node.js</span><i /><span><Image src="/icons/typescript.svg" alt="" width={12} height={12} className={styles.brandIcon} />TypeScript</span><i /><span><Image src="/icons/opensourceinitiative.svg" alt="" width={13} height={13} className={styles.brandIcon} />Open source</span></p>
        </section>
      </main>

      <footer className={styles.footer}>
        <a className={styles.author} href="https://gsomil.vercel.app/" target="_blank" rel="noreferrer">Made by Somil <Icon name="arrow" size={11} /></a>
        <nav className={styles.bottomDock} aria-label="Explore Guts">
          <button className={styles.dialogButton} onClick={() => openContent('docs')} aria-haspopup="dialog" aria-expanded={activeDialog === 'docs'} aria-controls="guts-docs" aria-label="Open docs" title="Docs"><Image src="/illustrations/docs-pill.png" alt="" width={62} height={62} className={`${styles.pillArt} ${styles.docsPillArt}`} /></button>
          <button className={styles.dialogButton} onClick={() => openContent('benchmarks')} aria-haspopup="dialog" aria-expanded={activeDialog === 'benchmarks'} aria-controls="guts-benchmarks" aria-label="Open benchmarks" title="Benchmarks"><Image src="/illustrations/benchmarks-pill.png" alt="" width={58} height={64} className={`${styles.pillArt} ${styles.benchmarksPillArt}`} /></button>
        </nav>
        <span className={styles.footerNote}>Small API. Serious engine.</span>
      </footer>

      {(['docs', 'benchmarks'] as ContentDialog[]).map((kind) => {
        const ref = kind === 'docs' ? docsDialog : benchmarksDialog;
        const title = kind === 'docs' ? 'Docs' : 'Benchmarks';
        return (
          <dialog key={kind} ref={ref} id={`guts-${kind}`} className={styles.contentDialog} aria-labelledby={`${kind}-title`} onClose={() => setActiveDialog((current) => current === kind ? null : current)} onClick={(event) => { if (event.target === event.currentTarget) ref.current?.close(); }}>
            <div className={styles.dialogSurface}>
              <div className={styles.dialogHeader}>
                <h2 id={`${kind}-title`}><Icon name={kind === 'docs' ? 'book' : 'chart'} />{title}</h2>
                <button onClick={() => ref.current?.close()} className={styles.closeButton} aria-label={`Close ${title.toLowerCase()}`}><Icon name="close" size={18} /></button>
              </div>
              <div data-dialog-scroll className={styles.dialogContent}>{kind === 'docs' ? <DocsContent /> : <BenchmarksContent />}</div>
            </div>
          </dialog>
        );
      })}
    </div>
  );
}
