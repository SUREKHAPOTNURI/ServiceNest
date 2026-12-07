function normalizeBookingPayload(payload = {}) {
  const source = payload || {};

  return {
    name: source.customerName || source.name || '',
    email: source.customerEmail || source.email || '',
    phone: source.customerPhone || source.phone || '',
    address: source.address || '',
    service: source.service || '',
    provider: source.provider || '',
    providerPhone: source.providerPhone || '',
    providerEmail: source.providerEmail || '',
    price: source.price || 0,
    date: source.date || '',
    time: source.time || '',
  };
}

module.exports = { normalizeBookingPayload };
