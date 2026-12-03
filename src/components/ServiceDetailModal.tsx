import React, { useEffect } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { type ServiceItem } from '../utils/firmData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestConsultation: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onRequestConsultation,
}) => {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071D38]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-xl border border-[#071D38]/15 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#071D38] px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono tracking-wider uppercase text-[#C6A15B] mb-1">
              Practice Area {service.code}
            </p>
            <h3 id="service-modal-title" className="font-serif text-2xl font-semibold text-white">
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${service.title} details`}
            className="w-9 h-9 rounded-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          <p className="text-sm sm:text-base text-[#252D38]/85 leading-relaxed mb-6">
            {service.description}
          </p>

          <div className="bg-[#F6F7F9] border border-[#071D38]/10 rounded-lg p-5 mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B6929] mb-3">
              Included Scope Areas
            </h4>
            <ul className="grid sm:grid-cols-2 gap-3">
              {service.deliverables.map((deliverable) => (
                <li key={deliverable} className="flex items-start gap-2.5 text-sm text-[#071D38] font-medium">
                  <Check className="w-4 h-4 text-[#8B6929] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-[#252D38]/65 mb-6">
            Service scope can be tailored to match your exact statutory, taxation, and business
            requirements during consultation.
          </p>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#252D38] hover:text-[#071D38] hover:bg-[#F6F7F9] rounded-md transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestConsultation(service.title)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#071D38] bg-[#C6A15B] hover:bg-[#b5904b] rounded-md transition-colors cursor-pointer"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
