import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl, Product, ProductColor } from '../utils/whatsapp';
import { RippleButton } from './RippleButton';
import { SmartImage } from './SmartImage';

interface ProductDetailPageProps {
  product: Product;
  initialColorIdx?: number;
  onBack: () => void;
  isInCart: (productId: string, colorName: string, size: string) => boolean;
  onAddToList: (
    product: Product,
    color: ProductColor,
    size: string,
    quantity: number
  ) => void;
}

export function ProductDetailPage({
  product,
  initialColorIdx = 0,
  onBack,
  isInCart,
  onAddToList,
}: ProductDetailPageProps) {
  const [colorIdx, setColorIdx] = useState(initialColorIdx);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes('L') ? 'L' : product.sizes[0]
  );
  const [qtyInput, setQtyInput] = useState('1');

  useEffect(() => {
    setColorIdx(initialColorIdx);
    setSelectedSize(product.sizes.includes('L') ? 'L' : product.sizes[0]);
    setQtyInput('1');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product, initialColorIdx]);

  const parsedQty = Number(qtyInput);
  const isOverMax = Number.isFinite(parsedQty) && parsedQty > 10;
  const isInvalid =
    qtyInput.trim() === '' ||
    !Number.isInteger(parsedQty) ||
    parsedQty < 1 ||
    isOverMax;

  const currentColor = product.colors[colorIdx] || product.colors[0];
  const validQty = isInvalid ? 1 : parsedQty;
  const alreadyInCart = isInCart(product.id, currentColor.name, selectedSize);

  const waMessage = `Hi Zone Out, I want to order now: ${product.name} (${currentColor.name}, Size ${selectedSize}, Qty ${validQty}, ${product.fit} fit).`;
  const bulkWaMessage = `Hi Zone Out, I want to order more than 10 pieces (${qtyInput || '10+'} pcs) of ${product.name} (${currentColor.name}, ${product.fit} fit). Please share bulk pricing.`;

  return (
    <section className="section-block item-page" aria-labelledby="item-page-title">
      <div className="container">
        <div className="item-page__topbar">
          <RippleButton variant="ghost" size="sm" hoverIcon="back" onClick={onBack}>
            Back to catalog
          </RippleButton>
        </div>

        <div className="patch-card item-page__card">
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

            {/* Right column: full details, numeric quantity (max 10), actions */}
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

              <h1 id="item-page-title" className="display-title modal-title">
                {product.name}
              </h1>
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
                <label htmlFor="item-qty-input" className="modal-label">
                  Quantity (max 10 pieces)
                </label>
                <div className="item-qty-row">
                  <input
                    id="item-qty-input"
                    type="number"
                    min={1}
                    max={10}
                    step={1}
                    inputMode="numeric"
                    value={qtyInput}
                    onChange={(e) => setQtyInput(e.target.value)}
                    aria-invalid={isInvalid}
                    aria-describedby={isInvalid ? 'item-qty-error' : undefined}
                    className={`item-qty-input ${isInvalid ? 'item-qty-input--error' : ''}`}
                  />
                </div>
                {isOverMax && (
                  <div
                    id="item-qty-error"
                    className="item-qty-error"
                    role="alert"
                  >
                    <span>
                      Maximum 10 pieces per order here. Need more than 10?{' '}
                    </span>
                    <a
                      href={buildWhatsAppUrl(bulkWaMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="item-qty-error__link"
                    >
                      Contact us on WhatsApp
                    </a>
                    .
                  </div>
                )}
                {!isOverMax && isInvalid && (
                  <div
                    id="item-qty-error"
                    className="item-qty-error"
                    role="alert"
                  >
                    Enter a whole number between 1 and 10.
                  </div>
                )}
              </div>

              <div className="modal-price-row">
                <span className="product-card__price modal-price-value">
                  {siteConfig.currency}
                  {product.price * validQty}
                </span>
                <span className="modal-price-note">
                  {validQty > 1
                    ? `(${siteConfig.currency}${product.price} × ${validQty} tees)`
                    : 'per tee'}
                </span>
              </div>

              <div className="modal-actions">
                <RippleButton
                  variant="primary"
                  hoverIcon="cart"
                  disabled={isInvalid || alreadyInCart}
                  onClick={() => {
                    if (isInvalid || alreadyInCart) return;
                    onAddToList(product, currentColor, selectedSize, validQty);
                  }}
                >
                  {isInvalid
                    ? 'Fix quantity (1–10)'
                    : alreadyInCart
                      ? 'Already in cart'
                      : 'Add to cart'}
                </RippleButton>
                <RippleButton
                  href={buildWhatsAppUrl(
                    isOverMax ? bulkWaMessage : waMessage
                  )}
                  variant="secondary"
                  external
                >
                  {isOverMax ? 'Contact on WhatsApp' : 'Order now on WhatsApp'}
                </RippleButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
