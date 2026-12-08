import { ticker } from '../data.js';

export default function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="ticker" aria-label="Focus areas">
      <div className="ticker__track">
        {items.map((t, i) => (
          <span key={i}>{t}<i aria-hidden="true">✦</i></span>
        ))}
      </div>
    </div>
  );
}
