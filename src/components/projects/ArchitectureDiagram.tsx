import type {Project} from '@/content/projects';

/** Left-to-right flow of the system's parts; stacks on phones. Crisp technical shapes. */
export function ArchitectureDiagram({nodes}: {nodes: Project['architecture']}) {
  return (
    <figure>
      <ol className="grid gap-3 md:grid-flow-col md:auto-cols-fr md:gap-0">
        {nodes.map((n, i) => (
          <li key={n.title} className="relative flex md:items-center">
            <div className="w-full rounded-[6px] border border-line bg-page p-4 md:mx-3">
              <p className="font-mono text-[10px] tracking-[0.14em] text-mute uppercase">{String(i + 1).padStart(2, '0')}</p>
              <p className="mt-2 font-display text-[16px] font-bold tracking-[-0.02em]">{n.title}</p>
              <p className="mt-1 text-[13px] leading-snug text-mute">{n.detail}</p>
            </div>
            {i < nodes.length - 1 && (
              <svg aria-hidden viewBox="0 0 24 12" className="absolute top-1/2 -right-3 hidden w-6 -translate-y-1/2 text-disc md:block">
                <path d="M0 6h20M16 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="sr-only">Architecture: {nodes.map((n) => n.title).join(' → ')}</figcaption>
    </figure>
  );
}
