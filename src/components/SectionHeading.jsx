export default function SectionHeading({ num, title, accent }) {
  return (
    <div className="flex items-baseline gap-3.5 mb-11">
      <span className="font-mono text-ink-dimmer text-[13px]">{num}</span>
      <h2 className="font-display text-[30px] font-semibold tracking-[-0.5px]">
        {title} {accent && <span className="text-pink">{accent}</span>}
      </h2>
    </div>
  );
}
