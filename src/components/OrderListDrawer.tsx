import { useEffect, useRef, useState } from 'react';
import { buildListMessage, buildWhatsAppUrl, ListItem } from '../utils/whatsapp';
import { RippleButton } from './RippleButton';

interface OrderListDrawerProps {
  items: ListItem[];
  onUpdateQty: (
    productId: string,
    colorName: string,
    size: string | undefined,
    delta: number
  ) => void;
  onRemove: (
    productId: string,
    colorName: string,
    size: string | undefined
  ) => void;
  onClear: () => void;
}

export function OrderListDrawer({
  items,
  onUpdateQty,
  onRemove,
  onClear,
}: OrderListDrawerProps) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [open]);

  if (items.length === 0) return null;

  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      <div className="order-list-bar">
        <strong className="order-list-bar__count">
          Cart ({totalQty} {totalQty === 1 ? 'item' : 'items'})
        </strong>
        <RippleButton
          variant="primary"
          size="sm"
          hoverIcon="cart"
          onClick={() => setOpen(true)}
        >
          Review cart
        </RippleButton>
      </div>

      {open && (
        <>
          <div
            className="order-list-backdrop"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="order-list-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-list-title"
          >
            <div>
              <div className="drawer-header">
                <h2 id="order-list-title" className="display-title drawer-title">
                  Your Order Cart
                </h2>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close order list"
                  className="drawer-close-btn"
                >
                  Close
                </button>
              </div>

              <div className="drawer-items">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.color.name}-${item.size || 'any'}`}
                    className="patch-card drawer-item"
                  >
                    <div>
                      <div className="drawer-item__name">
                        {item.product.name}
                      </div>
                      <div className="drawer-item__meta">
                        {item.color.name}
                        {item.size ? ` • Size ${item.size}` : ''} ({' '}
                        {item.product.fit} fit)
                      </div>
                    </div>

                    <div className="drawer-item__controls">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.product.name} quantity`}
                        onClick={() =>
                          onUpdateQty(
                            item.product.id,
                            item.color.name,
                            item.size,
                            -1
                          )
                        }
                        className="qty-btn"
                      >
                        -
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.product.name} quantity`}
                        onClick={() =>
                          onUpdateQty(
                            item.product.id,
                            item.color.name,
                            item.size,
                            1
                          )
                        }
                        className="qty-btn"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${item.product.name}`}
                        onClick={() =>
                          onRemove(item.product.id, item.color.name, item.size)
                        }
                        className="qty-remove-btn"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="drawer-footer">
              <RippleButton
                href={buildWhatsAppUrl(buildListMessage(items))}
                variant="primary"
                external
              >
                Order now on WhatsApp ({totalQty})
              </RippleButton>
              <RippleButton variant="ghost" size="sm" onClick={onClear}>
                Clear list
              </RippleButton>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
