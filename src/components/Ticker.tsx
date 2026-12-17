import { tickerPhrases } from '../data/catalogMeta';

export function Ticker() {
  const repeated = [...tickerPhrases, ...tickerPhrases];

  return (
    <div className="ticker" aria-label="Brand highlights">
      <div className="ticker__track">
        {repeated.map((phrase, index) => (
          <span key={index} className="ticker__item">
            <span>{phrase}</span>
            <span className="ticker__dot" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
