import {ButtonLink} from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-[720px] flex-col items-start justify-center px-6">
      <p className="kicker">( 404 )</p>
      <h1 className="mt-4 font-display text-[clamp(40px,6vw,80px)] leading-[0.95] font-bold tracking-[-0.045em]">
        Access <span className="serif-word text-disc">denied</span>. Well, not found.
      </h1>
      <div className="mt-8">
        <ButtonLink href="/">Back home →</ButtonLink>
      </div>
    </section>
  );
}
