import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { FIRM_INFO, SERVICES } from '../utils/firmData';
import {
  validateEnquiryForm,
  buildEnquiryMailtoUrl,
  buildWhatsAppUrl,
  buildEnquiryWhatsAppMessage,
  type EnquiryFormValues,
  type EnquiryFormErrors,
} from '../utils/enquiryValidation';

interface ContactSectionProps {
  preselectedService: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [values, setValues] = useState<EnquiryFormValues>({
    fullName: '',
    phone: '',
    email: '',
    service: preselectedService || '',
    message: '',
  });
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submittedValues, setSubmittedValues] = useState<EnquiryFormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  const handleFieldChange = (field: keyof EnquiryFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateEnquiryForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedValues(values);
  };

  const handleCopySummary = async () => {
    if (!submittedValues) return;
    const summary = buildEnquiryWhatsAppMessage(submittedValues);
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts; direct mailto/WhatsApp actions remain active.
    }
  };

  const handleReset = () => {
    setSubmittedValues(null);
    setValues({
      fullName: '',
      phone: '',
      email: '',
      service: preselectedService || '',
      message: '',
    });
    setErrors({});
    setCopied(false);
  };

  const whatsappGeneralHref = buildWhatsAppUrl();
  const mailtoPreparedHref = submittedValues ? buildEnquiryMailtoUrl(submittedValues) : '';
  const whatsappPreparedHref = submittedValues
    ? buildWhatsAppUrl(buildEnquiryWhatsAppMessage(submittedValues))
    : '';

  return (
    <section id="contact" className="bg-[#F6F7F9] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[1px] w-7 bg-[#C6A15B]" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8B6929]">
              Contact Us
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#071D38] mb-3">
            Let&apos;s Discuss Your Financial Needs
          </h2>

          <p className="text-base text-[#252D38]/80 leading-relaxed">
            Reach out directly by phone, WhatsApp, or email, or prepare your consultation enquiry
            using the form.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Direct Contact Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#071D38] text-white rounded-xl p-6 sm:p-8 border border-[#C6A15B]/30">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A15B] mb-2">
                Direct Firm Contact
              </p>
              <h3 className="font-serif text-2xl font-semibold text-white mb-1">
                {FIRM_INFO.fullName}
              </h3>
              <p className="text-sm text-white/75 mb-8">
                {FIRM_INFO.tagline}
              </p>

              <div className="space-y-5 border-t border-white/12 pt-6 mb-8">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C6A15B] mb-1">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={FIRM_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 text-lg font-semibold text-white hover:text-[#C6A15B] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                    <span>{FIRM_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C6A15B] mb-1">
                    Email Address
                  </p>
                  <a
                    href={FIRM_INFO.emailHref}
                    className="inline-flex items-center gap-2.5 text-base font-medium text-white hover:text-[#C6A15B] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                    <span>{FIRM_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={FIRM_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#071D38] bg-[#C6A15B] hover:bg-[#b5904b] rounded-md transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={whatsappGeneralHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#102D50] hover:bg-[#163b66] border border-[#C6A15B]/35 rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={FIRM_INFO.emailHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#102D50] hover:bg-[#163b66] border border-[#C6A15B]/35 rounded-md transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form / Prepared Fallback Panel */}
          <div className="lg:col-span-7 bg-white border border-[#071D38]/12 rounded-xl p-6 sm:p-8 shadow-xs">
            {submittedValues ? (
              <div className="h-full flex flex-col justify-center py-4" role="status" aria-live="polite">
                <div className="w-12 h-12 rounded-full bg-[#071D38] flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6 text-[#C6A15B]" aria-hidden="true" />
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#071D38] mb-2">
                  Enquiry Ready to Send
                </h3>

                <p className="text-sm sm:text-base text-[#252D38]/80 leading-relaxed mb-6">
                  Your consultation details for{' '}
                  <span className="font-semibold text-[#071D38]">{submittedValues.service}</span>{' '}
                  have been validated and formatted. Send them directly using your email client or
                  WhatsApp below so our team receives your message immediately.
                </p>

                <div className="bg-[#F6F7F9] border border-[#071D38]/10 rounded-lg p-4 mb-6 text-sm space-y-1.5">
                  <p>
                    <span className="font-semibold text-[#071D38]">Name:</span>{' '}
                    {submittedValues.fullName}
                  </p>
                  <p>
                    <span className="font-semibold text-[#071D38]">Phone:</span>{' '}
                    <span className="tabular-nums">{submittedValues.phone}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-[#071D38]">Email:</span>{' '}
                    {submittedValues.email}
                  </p>
                  <p>
                    <span className="font-semibold text-[#071D38]">Service:</span>{' '}
                    {submittedValues.service}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoPreparedHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#071D38] hover:bg-[#102D50] rounded-md transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </a>

                  <a
                    href={whatsappPreparedHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#071D38] bg-[#C6A15B] hover:bg-[#b5904b] rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#071D38] border border-[#071D38]/20 hover:bg-[#F6F7F9] rounded-md transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#8B6929]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-6 pt-5 border-t border-[#071D38]/10">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center py-2 px-1 text-sm font-semibold text-[#8B6929] hover:text-[#071D38] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-full-name"
                      className="block text-sm font-semibold text-[#071D38] mb-1.5"
                    >
                      Full Name <span className="text-[#8B6929]">*</span>
                    </label>
                    <input
                      id="enquiry-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      placeholder="Enter your full name"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#252D38] placeholder:text-[#252D38]/45 transition-colors ${
                        errors.fullName
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#071D38]/20 focus:border-[#071D38]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-full-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-[#071D38] mb-1.5"
                    >
                      Phone Number <span className="text-[#8B6929]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      placeholder="10-digit mobile or landline"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#252D38] placeholder:text-[#252D38]/45 transition-colors ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#071D38]/20 focus:border-[#071D38]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-sm font-semibold text-[#071D38] mb-1.5"
                    >
                      Email Address <span className="text-[#8B6929]">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="name@example.com"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#252D38] placeholder:text-[#252D38]/45 transition-colors ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#071D38]/20 focus:border-[#071D38]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-sm font-semibold text-[#071D38] mb-1.5"
                    >
                      Service Required <span className="text-[#8B6929]">*</span>
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      value={values.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#252D38] transition-colors ${
                        errors.service
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#071D38]/20 focus:border-[#071D38]'
                      }`}
                    >
                      <option value="">Select a service area</option>
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="General Financial Consultation">
                        General Financial Consultation
                      </option>
                    </select>
                    {errors.service && (
                      <p
                        id="error-service"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#071D38] mb-1.5"
                  >
                    Message <span className="text-[#8B6929]">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Briefly describe your taxation, audit, accounting, or advisory requirements..."
                    className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#252D38] placeholder:text-[#252D38]/45 transition-colors resize-y ${
                      errors.message
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#071D38]/20 focus:border-[#071D38]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#252D38]/65">
                    Prepares an email or WhatsApp enquiry directly to {FIRM_INFO.email}.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#071D38] bg-[#C6A15B] hover:bg-[#b5904b] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
