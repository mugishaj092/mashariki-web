/** Numbered eyebrow above each contact card: "01  Send a message". */
export function CardLabel({ n, text, id }: { n: string; text: string; id?: string }) {
  return (
    <p id={id} className="flex items-center gap-2.5 text-xs font-medium lg:text-[13px]">
      <span className="font-hero font-bold text-[var(--c-accent)]">{n}</span>
      <span className="text-[var(--c-muted)]">{text}</span>
    </p>
  );
}
