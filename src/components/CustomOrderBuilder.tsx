import { useState } from "react";
import {
  customBaseColors,
  customDemoVarieties,
  customPlacements,
  CustomPlacementKey,
} from "../data/catalogMeta";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { RippleButton } from "./RippleButton";
import { SmartImage } from "./SmartImage";

export function CustomOrderBuilder() {
  const [fit, setFit] = useState<"Oversized (240 GSM)" | "Regular (200 GSM)">(
    "Oversized (240 GSM)",
  );
  const [color, setColor] = useState(customBaseColors[0]);
  const [placement, setPlacement] = useState<CustomPlacementKey>("Front Chest");
  const [qty, setQty] = useState(2);

  const demo = customDemoVarieties[color.name][placement];

  const message = `Hi Zone Out, I want custom printing on ${qty} cotton ${qty === 1 ? "t-shirt" : "t-shirts"}:\n- Fit: ${fit}\n- Colour: ${color.name}\n- Print placement: ${placement}\n\nI have my design ready to share.`;

  return (
    <section
      className="section-block"
      id="custom-builder"
      style={{ paddingTop: 0 }}
    >
      <div className="container">
        <div className="patch-card custom-builder">
          <div className="custom-builder__header">
            <span className="woven-tag woven-tag--orange">Custom Printing</span>
            <h2 className="display-title custom-builder__title">
              Build your custom tee run
            </h2>
            <p className="custom-builder__sub">
              Up to 10 custom pieces per run. Pick your fit, colour, and print
              placement, then order now on WhatsApp.
            </p>
          </div>

          <div className="custom-builder__preview-col">
            <div className="custom-demo-frame ">
              <SmartImage
                src={demo.image}
                alt={`${color.name} tee, ${placement} custom print demo`}
                tintHex={color.hex}
              />
              <div className="custom-demo-overlay">
                <span className="woven-tag woven-tag--orange">{placement}</span>
                <span className="woven-tag">{color.name}</span>
              </div>
            </div>
            <p className="custom-demo-caption">{demo.note}</p>
          </div>

          <div className="custom-builder__controls">
            <div>
              <div className="modal-label">1. Cotton Fit</div>
              <div className="chip-group">
                {(["Oversized (240 GSM)", "Regular (200 GSM)"] as const).map(
                  (f) => (
                    <button
                      key={f}
                      type="button"
                      className={`chip chip--compact ${fit === f ? "chip--active" : ""}`}
                      onClick={() => setFit(f)}
                    >
                      {f}
                    </button>
                  ),
                )}
              </div>
            </div>

            <div>
              <div className="modal-label">
                2. Colour: <strong>{color.name}</strong>
              </div>
              <div className="swatch-row swatch-row--compact">
                {customBaseColors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`swatch-btn ${color.name === c.name ? "swatch-btn--active" : ""}`}
                    style={{ backgroundColor: c.hex }}
                    aria-label={`Choose ${c.name}`}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="modal-label">3. Print Placement</div>
              <div className="chip-group">
                {customPlacements.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`chip chip--compact ${placement === p ? "chip--active" : ""}`}
                    onClick={() => setPlacement(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="modal-label custom-qty-head">
                <span>4. Qty (max 10)</span>
                <strong style={{ color: "var(--accent-orange)" }}>
                  {qty} {qty === 1 ? "pc" : "pcs"}
                </strong>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                aria-label="Custom order quantity (1 to 10 pieces)"
                className="qty-slider"
              />
              <div className="qty-marks">
                <span>1 pc</span>
                <span>5 pcs</span>
                <span>10 max</span>
              </div>
            </div>
            <div className="">
              <div className="modal-label" style={{ marginBottom: "0.2rem" }}>
                <strong>Note: </strong> For custom printing, you will need to
                share your design with us after placing the order. We will
                confirm the print placement and provide a final quote before
                production.
              </div>
            </div>

            <RippleButton
              href={buildWhatsAppUrl(message)}
              variant="primary"
              size="sm"
              external
            >
              Order now on WhatsApp
            </RippleButton>
          </div>
        </div>
      </div>
    </section>
  );
}
