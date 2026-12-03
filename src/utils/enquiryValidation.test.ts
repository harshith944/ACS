import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateEnquiryForm,
  normalizePhoneDigits,
  buildEnquiryMailtoUrl,
  buildWhatsAppUrl,
  buildEnquiryWhatsAppMessage,
} from './enquiryValidation';

test('normalizePhoneDigits strips formatting characters', () => {
  assert.equal(normalizePhoneDigits('+91 94409-29819'), '919440929819');
  assert.equal(normalizePhoneDigits('(944) 092 9819'), '9440929819');
});

test('validateEnquiryForm rejects empty submission with field-specific errors', () => {
  const result = validateEnquiryForm({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.service);
  assert.ok(result.errors.message);
});

test('validateEnquiryForm rejects invalid email and short phone', () => {
  const result = validateEnquiryForm({
    fullName: 'Ramesh Kumar',
    phone: '12345',
    email: 'invalid-email',
    service: 'Income Tax Services',
    message: 'Need ITR filing assistance for FY 2025-26.',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.equal(result.errors.fullName, undefined);
  assert.equal(result.errors.service, undefined);
  assert.equal(result.errors.message, undefined);
});

test('validateEnquiryForm accepts valid submission', () => {
  const result = validateEnquiryForm({
    fullName: 'Priya Sharma',
    phone: '+91 98480 12345',
    email: 'priya.sharma@example.com',
    service: 'GST Services',
    message: 'Looking for monthly GST filing and reconciliation advisory.',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('buildEnquiryMailtoUrl creates properly encoded mailto link targeting firm email', () => {
  const url = buildEnquiryMailtoUrl({
    fullName: 'Priya Sharma',
    phone: '9848012345',
    email: 'priya@example.com',
    service: 'Audit & Assurance',
    message: 'Requesting statutory audit consultation.',
  });

  assert.ok(url.startsWith('mailto:cs.associates5055@gmail.com?'));
  assert.ok(url.includes('subject=Consultation%20Enquiry'));
  assert.ok(url.includes('Audit%20%26%20Assurance'));
  assert.ok(!url.includes('+'));
});

test('buildWhatsAppUrl and buildEnquiryWhatsAppMessage target firm phone 919440929819', () => {
  const msg = buildEnquiryWhatsAppMessage({
    fullName: 'Arjun Reddy',
    phone: '9876543210',
    email: 'arjun@example.com',
    service: 'Financial Advisory',
    message: 'Need business financial guidance.',
  });
  const url = buildWhatsAppUrl(msg);

  assert.ok(url.startsWith('https://wa.me/919440929819?text='));
  assert.ok(decodeURIComponent(url).includes('Arjun Reddy'));
  assert.ok(decodeURIComponent(url).includes('Financial Advisory'));
});
