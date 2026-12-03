import { FIRM_INFO } from './firmData';

export interface EnquiryFormValues {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export interface ValidationResult {
  isValid: boolean;
  errors: EnquiryFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/\D/g, '');
}

export function validateEnquiryForm(values: EnquiryFormValues): ValidationResult {
  const errors: EnquiryFormErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters long.';
  }

  const phoneDigits = normalizePhoneDigits(values.phone);
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select the service you require.';
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = 'Please share a brief note about your requirement.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Please provide at least 10 characters describing your requirement.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildEnquiryMailtoUrl(values: EnquiryFormValues): string {
  const subject = `Consultation Enquiry: ${values.service.trim()} — ${values.fullName.trim()}`;
  const bodyLines = [
    `Dear ${FIRM_INFO.fullName},`,
    '',
    'I would like to schedule a consultation regarding the following:',
    '',
    `Full Name: ${values.fullName.trim()}`,
    `Phone Number: ${values.phone.trim()}`,
    `Email Address: ${values.email.trim()}`,
    `Service Required: ${values.service.trim()}`,
    '',
    'Message:',
    values.message.trim(),
    '',
    'Sent via ACS Website Enquiry Form',
  ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });

  // URLSearchParams encodes spaces as '+', whereas mail clients expect '%20'
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${FIRM_INFO.email}?${query}`;
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const text =
    customMessage ??
    `Hello ${FIRM_INFO.fullName}, I would like to inquire about your taxation and financial advisory services.`;
  return `https://wa.me/${FIRM_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildEnquiryWhatsAppMessage(values: EnquiryFormValues): string {
  return [
    `Hello ${FIRM_INFO.fullName},`,
    `Name: ${values.fullName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Service: ${values.service.trim()}`,
    `Details: ${values.message.trim()}`,
  ].join('\n');
}
