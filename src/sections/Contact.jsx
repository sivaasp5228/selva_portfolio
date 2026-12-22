import React from 'react';
import { Mail, Phone, MessageCircle, Instagram } from 'lucide-react';
import PageShell from '../components/PageShell';
import { DESIGNER_INFO } from '../data/portfolioData';

export default function Contact() {
  const whatsappUrl = 'https://wa.me/917550399114';
  const instagramUrl =
    'https://www.instagram.com/s_e_l_v_a_filmdr?utm_source=ig_web_button_share_sheet&jplx=ZDNlZDc0MzIxNw==';

  return (
    <PageShell pageNumber={22} className="page-contact">
      <div className="contact-center">
        <h2 className="display-heading contact-heading">
          <span className="text-coral">CONTACT </span>
          <span className="text-black">ME</span>
        </h2>

        <div className="contact-links-row">
          <a
            href={`mailto:${DESIGNER_INFO.email}`}
            className="contact-pill-link"
          >
            <span className="contact-icon-circle">
              <Mail size={18} />
            </span>
            <span>{DESIGNER_INFO.email}</span>
          </a>

          <a href={DESIGNER_INFO.phoneHref} className="contact-pill-link">
            <span className="contact-icon-circle">
              <Phone size={18} />
            </span>
            <span>{DESIGNER_INFO.phone}</span>
          </a>
        </div>

        <div className="contact-buttons-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action-btn contact-action-btn--whatsapp"
          >
            <MessageCircle size={18} />
            <span>WhatsApp</span>
          </a>

          <a
            href={DESIGNER_INFO.phoneHref}
            className="contact-action-btn contact-action-btn--phone"
          >
            <Phone size={18} />
            <span>Phone</span>
          </a>

          <a
            href={`mailto:${DESIGNER_INFO.email}`}
            className="contact-action-btn contact-action-btn--email"
          >
            <Mail size={18} />
            <span>Email</span>
          </a>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action-btn contact-action-btn--instagram"
          >
            <Instagram size={18} />
            <span>Instagram</span>
          </a>
        </div>
      </div>
    </PageShell>
  );
}
