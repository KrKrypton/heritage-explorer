/**
 * Navegación shell — ajustar tras brief/SITIO.md
 */
export const NAV_LINKS = [
  { href: '/servicios', label: 'Servicios' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

export const navCta = {
  href: '/contacto',
  label: 'Contacto',
};

export const footerColumns = {
  services: [{ href: '/servicios', label: 'Servicios' }],
  company: [
    { href: '/nosotros', label: 'Nosotros' },
    { href: '/contacto', label: 'Contacto' },
  ],
};

export function footerContact(site) {
  return {
    emailLabel: 'Email',
    email: site.email,
    whatsappLabel: 'WhatsApp',
    whatsapp: site.phoneDisplay,
    whatsappHref: site.social.whatsapp,
    hqLabel: 'Sede',
    address: site.addressLine,
  };
}
