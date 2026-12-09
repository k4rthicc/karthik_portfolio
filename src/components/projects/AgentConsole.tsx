import type {Project} from '@/content/projects';

/**
 * A typographic stand-in for a product screenshot: the request and the agent's trace.
 * Swap for a real screenshot when you have one (keep the same frame).
 */
export function AgentConsole({console: c, compact = false}: {console: Project['console']; compact?: boolean}) {
  return (
    <figure className="overflow-hidden rounded-[14px] border border-line bg-page font-mono text-[12px] leading-relaxed shadow-[0_24px_48px_-32px_rgb(0_0_0/0.5)]">
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="size-2 rounded-full bg-line" />
        <span className="ml-2 text-[10px] tracking-[0.12em] text-mute uppercase">agent console · illustrative</span>
      </div>
      <div className={compact ? 'space-y-1.5 p-4' : 'space-y-2 p-5'}>
        <p className="text-ink">
          <span className="text-disc">›_</span> {c.ask}
        </p>
        {c.lines.map((l) => (
          <p
            key={l}
            className={l.startsWith('✓') ? 'text-[#4fbf87]' : l.startsWith('!') ? 'text-sun' : 'text-mute'}
          >
            {l}
          </p>
        ))}
      </div>
      <figcaption className="sr-only">Illustrative example of the agent handling a request.</figcaption>
    </figure>
  );
}
