const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeBookingPayload } = require('../utils/bookingNormalizer');

const payload = {
  customerName: 'Alice',
  customerEmail: 'alice@example.com',
  customerPhone: '9999999999',
  address: 'Main Street',
  service: 'Photographer',
  provider: 'Rahul',
  providerPhone: '9876543213',
  providerEmail: 'rahul@example.com',
  price: 3000,
  date: '2026-10-01',
  time: '15:30',
};

test('normalizeBookingPayload maps customer and provider fields into canonical booking fields', () => {
  const normalized = normalizeBookingPayload(payload);

  assert.equal(normalized.name, 'Alice');
  assert.equal(normalized.email, 'alice@example.com');
  assert.equal(normalized.phone, '9999999999');
  assert.equal(normalized.address, 'Main Street');
  assert.equal(normalized.service, 'Photographer');
  assert.equal(normalized.provider, 'Rahul');
  assert.equal(normalized.providerPhone, '9876543213');
  assert.equal(normalized.providerEmail, 'rahul@example.com');
  assert.equal(normalized.price, 3000);
  assert.equal(normalized.date, '2026-10-01');
  assert.equal(normalized.time, '15:30');
});
