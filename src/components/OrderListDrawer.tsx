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
  const [confirmClear, setConfirmClear] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      setConfirmClear(false);
      return;
    }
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
                      {item.quantity >= 10 && (
                        <div className="drawer-item__limit">
                          Max 10 pcs per item (message us for bulk)
                        </div>
                      )}
                    </div>

                    <div className="drawer-item__controls">
                      <button
                        type="button"
                        disabled={item.quantity <= 1}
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
                        disabled={item.quantity >= 10}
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
              {confirmClear ? (
                <div className="drawer-clear-alert" role="alert">
                  <p className="drawer-clear-alert__text">
                    Hold on — your Zone Out drop is ready to order! Sure you
                    want to clear your cart?
                  </p>
                  <div className="drawer-clear-alert__actions">
                    <RippleButton
                      variant="primary"
                      size="sm"
                      onClick={() => setConfirmClear(false)}
                    >
                      Keep my cart
                    </RippleButton>
                    <RippleButton
                      variant="ghost"
                      size="sm"
                      hoverIcon="none"
                      onClick={() => {
                        setConfirmClear(false);
                        onClear();
                      }}
                    >
                      Yes, clear
                    </RippleButton>
                  </div>
                </div>
              ) : (
                <>
                  <RippleButton
                    href={buildWhatsAppUrl(buildListMessage(items))}
                    variant="primary"
                    external
                  >
                    Order now on WhatsApp ({totalQty})
                  </RippleButton>
                  <RippleButton
                    variant="ghost"
                    size="sm"
                    hoverIcon="none"
                    onClick={() => setConfirmClear(true)}
                  >
                    Clear list
                  </RippleButton>
                </>
              )}
            </div>
          </aside>
        </>
      )}
    </>
  );
}
