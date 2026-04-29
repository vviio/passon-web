export function Stats() {
  const items = [
    { num: "5,840", label: "기출 문항" },
    { num: "6년치", label: "2020~2025" },
    { num: "100%", label: "공식 기출 출처" },
  ];
  return (
    <section className="px-5 py-12 bg-brand-light">
      <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4 text-center">
        {items.map((it) => (
          <div key={it.label}>
            <div className="text-3xl md:text-4xl font-bold text-brand">{it.num}</div>
            <div className="text-xs md:text-sm text-ink-muted mt-1">{it.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
