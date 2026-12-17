import { fitCategories } from '../data/catalogMeta';
import { SmartImage } from './SmartImage';

interface ShopByFitProps {
  onSelectFit: (fitId: string) => void;
}

export function ShopByFit({ onSelectFit }: ShopByFitProps) {
  const handleChoose = (fitId: string) => {
    onSelectFit(fitId);
    const el = document.getElementById('catalog');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section-block" id="fits">
      <div className="container">
        <div className="section-head">
          <h2 className="section-head__title">Shop by fit</h2>
          <p className="section-head__sub">
            Pick your silhouette. Heavy drop-shoulder oversized tees or clean
            everyday regular cuts, all 100% cotton.
          </p>
        </div>

        <div className="fit-grid">
          {fitCategories.map((fit) => (
            <button
              key={fit.id}
              type="button"
              className="fit-tile"
              onClick={() => handleChoose(fit.id)}
            >
              <SmartImage
                src={fit.image}
                alt={`${fit.name} cotton t-shirt`}
                slotLabel={fit.image.replace('/images/', '')}
              />
              <div className="fit-tile__overlay">
                <span className="woven-tag woven-tag--orange">
                  {fit.id === 'oversized' ? '240 GSM' : '180–200 GSM'}
                </span>
                <h3 className="fit-tile__name">{fit.name}</h3>
                <p className="fit-tile__sub">{fit.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
