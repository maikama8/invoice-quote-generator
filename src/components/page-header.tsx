import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-head">
      <div className="max-w-2xl">
        {eyebrow ? <p className="byline">{eyebrow}</p> : null}
        <h1 className="font-serif text-[2rem] leading-tight tracking-tight text-balance">{title}</h1>
        {lede ? <p className="deck">{lede}</p> : null}
      </div>
      {children ? <div className="no-print flex flex-wrap items-center gap-2">{children}</div> : null}
    </header>
  );
}
