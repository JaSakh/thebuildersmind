import { ReactNode } from "react";

export default function PageHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-10 space-y-3 border-b border-line pb-8 pt-10 md:pt-12">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{eyebrow}</p>
      <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-ink md:text-5xl md:leading-[1.08]">
        {title}
      </h1>
      {children && (
        <div className="max-w-2xl text-base leading-relaxed text-mute md:text-lg">
          {children}
        </div>
      )}
    </div>
  );
}
