import { buildWhatsAppUrl } from '../utils/whatsapp';
import { RippleButton } from './RippleButton';

export function FloatingWhatsApp() {
  return (
    <RippleButton
      href={buildWhatsAppUrl('Hi Zone Out, I want to enquire about ordering tees.')}
      variant="primary"
      size="sm"
      external
      className="floating-wa"
      ariaLabel="Chat with Zone Out on WhatsApp"
    >
      WhatsApp
    </RippleButton>
  );
}
