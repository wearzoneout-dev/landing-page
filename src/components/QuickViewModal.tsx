import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl, Product, ProductColor } from '../utils/whatsapp';
import { RippleButton } from './RippleButton';
import { SmartImage } from './SmartImage';

interface QuickViewModalProps {
  product: Product | null;
  initialColorIdx?: number;
  onClose: () => void;
  onAddToList: (product: Product, color: ProductColor, size: string) => void;
}

export function QuickViewModal({
  product,
  initialColorIdx = 0,
  onClose,
  onAddToList,
}: QuickViewModalProps) {
  const [colorIdx, setColorIdx] = useState(initialColorIdx);
  const [selectedSize, setSelectedSize] = useState('L');
  const [orderMode, setOrderMode] = useState<'retail' | 'wholesale'>('retail');
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setColorIdx(initialColorIdx);
    if (product) {
      setSelectedSize(product.sizes.includes('L') ? 'L' : product.sizes[0]);
      setOrderMode(product.channel === 'wholesale' ? 'wholesale' : 'retail');
    }
  }, [product, initialColorIdx]);

  useEffect(() => {
    if (!product) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus?.();
    };
  }, [product, onClose]);

  if (!product) return null;

  const currentColor = product.colors[colorIdx] || product.colors[0];
  const activePrice =
    orderMode === 'wholesale' ? product.wholesalePrice : product.price;

  const waMessage =
    orderMode === 'wholesale'
      ? `Hi Zone Out, I want a wholesale quote for: ${product.name} (${currentColor.name}, ${product.fit} fit, ${product.minWholesaleQty}+ pcs, sizes ${selectedSize}+).`
      : `Hi Zone Out, I want to order: ${product.name} (${currentColor.name}, Size ${selectedSize}, ${product.fit} fit).`;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={onClose}
    >
      <div
        className="patch-card rivets modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close product details"
        >
          ✕
        </button>

        <div className="modal-grid">
          {/* Left column: main image + colour variant thumbnails */}
          <div className="modal-media-col">
            <div className="modal-media">
              <SmartImage
                src={currentColor.image}
                alt={`${product.name} in ${currentColor.name}`}
                tintHex={currentColor.hex}
                eager
              />
            </div>

            {product.colors.length > 1 && (
              <div className="modal-thumbs" role="group" aria-label="Colour images">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`modal-thumb ${idx === colorIdx ? 'modal-thumb--active' : ''}`}
                    onClick={() => setColorIdx(idx)}
                    aria-label={`Preview ${c.name}`}
                    aria-pressed={idx === colorIdx}
                  >
                    <img src={c.image} alt={c.name} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right column: detailed clothing info + Add to cart & WhatsApp */}
          <div className="modal-body">
            <div className="modal-badges">
              <span className="woven-tag">
                {product.shirtType || `${product.fit} fit`}
              </span>
              {product.badge && (
                <span className="woven-tag woven-tag--orange">
                  {product.badge}
                </span>
              )}
            </div>

            <h2 id="quickview-title" className="display-title modal-title">
              {product.name}
            </h2>
            <p className="modal-desc">{product.description}</p>

            <div className="modal-group">
              <div className="modal-label">
                Colour: <strong>{currentColor.name}</strong>
              </div>
              <div className="swatch-row swatch-row--compact">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`swatch-btn ${idx === colorIdx ? 'swatch-btn--active' : ''}`}
                    style={{ backgroundColor: c.hex }}
                    aria-label={`Select ${c.name}`}
                    aria-pressed={idx === colorIdx}
                    onClick={() => setColorIdx(idx)}
                  />
                ))}
              </div>
            </div>

            <div className="modal-group">
              <div className="modal-label">
                Size: <strong>{selectedSize}</strong>
              </div>
              <div className="chip-group">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`chip chip--compact ${selectedSize === sz ? 'chip--active' : ''}`}
                    aria-pressed={selectedSize === sz}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="modal-group">
              <div className="modal-label">Order type</div>
              <div className="chip-group">
                <button
                  type="button"
                  className={`chip chip--compact ${orderMode === 'retail' ? 'chip--active' : ''}`}
                  aria-pressed={orderMode === 'retail'}
                  onClick={() => setOrderMode('retail')}
                >
                  Single
                </button>
                <button
                  type="button"
                  className={`chip chip--compact ${orderMode === 'wholesale' ? 'chip--active' : ''}`}
                  aria-pressed={orderMode === 'wholesale'}
                  onClick={() => setOrderMode('wholesale')}
                >
                  Bulk ({product.minWholesaleQty}+ pcs)
                </button>
              </div>
            </div>

            <div className="modal-price-row">
              <span className="product-card__price modal-price-value">
                {siteConfig.currency}
                {activePrice}
              </span>
              <span className="modal-price-note">
                {orderMode === 'wholesale' ? 'per tee (bulk tier)' : 'per tee'}
              </span>
            </div>

            <div className="modal-actions">
              <RippleButton
                variant="primary"
                hoverIcon="cart"
                onClick={() => {
                  onAddToList(product, currentColor, selectedSize);
                  onClose();
                }}
              >
                Add to cart
              </RippleButton>
              <RippleButton
                href={buildWhatsAppUrl(waMessage)}
                variant="secondary"
                external
              >
                Order on WhatsApp
              </RippleButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
