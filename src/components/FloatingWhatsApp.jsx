import { WhatsAppIcon } from './Icons';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://api.whatsapp.com/send?phone=%2B12679780263"
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat with AJ Green Team on WhatsApp"
    >
      <WhatsAppIcon className="floating-whatsapp__icon" />
    </a>
  );
}
