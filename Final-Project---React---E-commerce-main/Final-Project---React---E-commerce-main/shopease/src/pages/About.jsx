const values = [
  {
    title: 'Fewer, better things',
    text: 'We would rather list forty items we can vouch for than four hundred we can\'t. Every product in the catalog has been checked against its own description before it goes live.',
  },
  {
    title: 'Prices you can trust',
    text: 'No countdown timers, no fake discounts. The price on the page is the price at checkout, and it stays that way unless the supplier changes it.',
  },
  {
    title: 'A person on the other end',
    text: 'Questions go to a small team, not a ticket queue that disappears into a script. If something is wrong with an order, we\'d rather hear about it directly.',
  },
]

const timeline = [
  { year: '2019', text: 'Started as a single shelf of secondhand electronics at a weekend market stall.' },
  { year: '2021', text: 'Added a small jewelry counter after a few regulars kept asking for it.' },
  { year: '2023', text: 'Moved online, keeping the same habit of writing our own product notes by hand.' },
  { year: '2026', text: 'Now four departments, still run by people who read every return request personally.' },
]

export default function About() {
  return (
    <div>
      <section className="border-b border-ink/10 bg-parchment">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brass">
            About Marchand
          </span>
          <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
            We keep the catalog small on purpose.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink/70">
            Marchand started as a market stall and grew into an online shop without ever
            picking up the habits of a big-box store. No algorithmic upsells, no
            thousand-item dumping ground — just a counter of goods someone actually chose.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16">
        <h2 className="mb-8 text-center font-display text-2xl font-semibold text-ink">
          What we hold ourselves to
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="rounded-lg border border-ink/10 bg-white/60 p-6">
              <h3 className="font-display text-lg font-medium text-ink">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-20">
        <h2 className="mb-8 text-center font-display text-2xl font-semibold text-ink">
          How we got here
        </h2>
        <ol className="space-y-6 border-l border-ink/15 pl-6">
          {timeline.map((entry) => (
            <li key={entry.year} className="relative">
              <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-brass" />
              <span className="ledger-num text-sm font-semibold text-brass">{entry.year}</span>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">{entry.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
