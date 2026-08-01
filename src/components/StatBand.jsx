import StatValue from './StatValue';

const STATS = [
  { value: '9', label: 'products shipped' },
  { value: '94.66%', label: 'pancreatic cancer model accuracy' },
  { value: '203', label: 'QuantumGPA users' },
  { value: '4', label: 'years building, without breaking stride' },
];

export default function StatBand() {
  return (
    <section className="statband">
      <div className="wrap">
        <div className="stats">
          {STATS.map((s, i) => (
            <div className="stat rv" style={{ transitionDelay: `${i * 0.08}s` }} key={s.label}>
              <div className="n">
                <StatValue value={s.value} />
              </div>
              <div className="l">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
