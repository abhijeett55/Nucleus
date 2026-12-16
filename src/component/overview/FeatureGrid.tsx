import type { Feature } from '../../types/feature';

const FEATURES: Feature[] = [
  {
    title: 'Multi-language execution',
    description:
      'Send source code and stdin to a real execution backend and get stdout, stderr, and an exit code back — not a canned response.',
    icon: 'server',
  },
  {
    title: 'Test case batches',
    description:
      'Attach expected output to each case and run them together. Every case reports its own pass state, timing, and memory use.',
    icon: 'gear',
  },
  {
    title: 'Live verdicts',
    description:
      'ACCEPTED, WRONG_ANSWER, and timeout states resolve the same way they would on a real judge, per case and overall.',
    icon: 'clock',
  },
  {
    title: 'Session-aware history',
    description:
      'Authenticated sessions keep a record of what a user has run, so progress survives a refresh or a new device.',
    icon: 'lock',
  },
  {
    title: 'Graceful fallback',
    description:
      'If the execution backend is unreachable, a simulated runner keeps the editor usable instead of failing outright.',
    icon: 'cloud',
  },
  {
    title: 'Batch timing and memory',
    description:
      'Aggregate totals — total time, peak memory — roll up automatically once every case in a batch has finished.',
    icon: 'refresh',
  },
];

export function FeatureGrid() {
  return (
    <section className="ov-section">
      <h2>Everything a judge needs</h2>
      <div className="ov-feature-grid">
        {FEATURES.map((f) => (
          <div className="ov-feature" key={f.title} data-icon={f.icon}>
            <h3>{f.title}</h3>
            <p>{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}