const WHATSAPP_NUMBER = '963000000000';

export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message) {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
}

export function inquiryMessage({ department, service } = {}) {
  if (department && service) {
    return `Hello, I have an inquiry about ${service} at ${department}.`;
  }

  return `Hello, I have an inquiry${department ? ` about ${department}` : ' for MARTINI'}.`;
}

export function bookingMessage({ department, branch, service, name, phone, offer, isVerdi }) {
  const action = isVerdi ? 'place an order' : 'book an appointment';
  const details = [
    ['Department', department || 'MARTINI'],
    ['Branch', branch],
    ['Service', service],
    ['Offer', offer],
    ['Name', name],
    ['Phone', phone],
  ];

  return [
    'Hello,',
    `I would like to ${action}.`,
    '',
    ...details.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
  ].join('\n');
}
