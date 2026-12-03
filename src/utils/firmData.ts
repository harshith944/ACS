export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  description: string;
  iconName:
    | 'file-text'
    | 'receipt'
    | 'percent'
    | 'calculator'
    | 'shield-check'
    | 'file-search'
    | 'landmark'
    | 'trending-up'
    | 'building-2';
  deliverables: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  designation: string;
  focus: string;
  bio: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  iconName: 'scale' | 'award' | 'lock' | 'handshake';
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const FIRM_INFO = {
  shortName: 'ACS',
  fullName: 'Anjaneyulu & Chandra Sekhar Associates',
  tagline: 'Taxation & Financial Advisory Services',
  phoneDisplay: '9440929819',
  phoneHref: 'tel:+919440929819',
  whatsappNumber: '919440929819',
  email: 'cs.associates5055@gmail.com',
  emailHref: 'mailto:cs.associates5055@gmail.com',
};

export const HERO_IMAGE_PATH = '/assets/aistudio/WhatsApp_Image_2026-12-04_at_12.27.03_AM_05c24538.jpeg';
export const ABOUT_IMAGE_PATH = '/src/assets/images/hero_financial_advisory_1796322409492.jpg';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: '#team' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

export const TRUST_INDICATORS = [
  'Integrity',
  'Expertise',
  'Confidentiality',
  'Trust',
] as const;

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Professional expertise',
    detail: 'Structured advisory grounded in current tax laws, accounting standards, and regulatory requirements.',
  },
  {
    title: 'Client-focused approach',
    detail: 'Tailored guidance shaped around each individual’s or enterprise’s financial structure and priorities.',
  },
  {
    title: 'Reliable financial guidance',
    detail: 'Clear, timely analysis to support confident compliance, reporting, and business planning.',
  },
  {
    title: 'Ethical professional practices',
    detail: 'Unwavering commitment to professional transparency, accuracy, and strict client confidentiality.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'income-tax',
    code: '01',
    title: 'Income Tax & Direct Taxation',
    summary: 'Structured direct tax returns, statutory forms, strategic planning, and tax compliance.',
    description:
      'Comprehensive direct-taxation services helping individuals, professionals, and companies file accurate income tax returns, submit statutory forms, and plan ahead under applicable tax laws.',
    iconName: 'file-text',
    deliverables: [
      'Income tax return (ITR) & statutory forms filing',
      'Direct tax planning & rate optimization',
      'Property & wealth tax computation',
      'Ongoing direct tax compliance & consultation',
    ],
  },
  {
    id: 'gst-services',
    code: '02',
    title: 'GST & Indirect Tax Services',
    summary: 'Complete CGST, SGST & IGST registration, B2B-B2C filings, and input credit advisory.',
    description:
      'End-to-end Goods and Services Tax support covering State and Central GST registration, B2B and B2C return filings, input tax credit reconciliation, and indirect tax rate classification.',
    iconName: 'receipt',
    deliverables: [
      'GST registration (CGST, SGST & IGST)',
      'B2B & B2C return filing & tax payments',
      'Input tax credit (ITC) reconciliation',
      'Goods, services value & GST rate advisory',
    ],
  },
  {
    id: 'tds-tcs-compliance',
    code: '03',
    title: 'TDS, TCS & Statutory Filings',
    summary: 'Timely TDS and TCS deductions, tax payments, quarterly statements, and portal compliance.',
    description:
      'Dedicated handling of Tax Deducted at Source (TDS) and Tax Collected at Source (TCS), ensuring accurate rate application, government challan payments, and error-free tax system filings.',
    iconName: 'percent',
    deliverables: [
      'TDS & TCS computation and rate verification',
      'Challan tax payments & quarterly returns',
      'Statutory TDS/TCS forms & certificates',
      'Government tax portal & system compliance',
    ],
  },
  {
    id: 'tally-accounting',
    code: '04',
    title: 'Tally & Accounting Services',
    summary: 'Tally bookkeeping, profit & loss statements, revenue/expense tracking, and reconciliations.',
    description:
      'Dependable day-to-day Tally accounting and financial record maintenance covering sales, revenue, expenses, assets, and liabilities so your books stay balanced and decision-ready.',
    iconName: 'calculator',
    deliverables: [
      'Tally bookkeeping & general account maintenance',
      'Profit & Loss, revenue & expense reporting',
      'Asset, liability & sales account reconciliation',
      'Total ledger review & financial statements',
    ],
  },
  {
    id: 'audit-assurance',
    code: '05',
    title: 'Audit & Assurance',
    summary: 'Statutory, internal, and tax audits upholding financial accuracy and legal compliance.',
    description:
      'Objective assurance engagements focused on verifying revenue, expenses, and internal controls while ensuring full adherence to statutory accounting standards and tax laws.',
    iconName: 'shield-check',
    deliverables: [
      'Statutory audit & tax audit support',
      'Internal audit & financial control review',
      'Financial statement & account verification',
      'Audit documentation & regulatory assurance',
    ],
  },
  {
    id: 'scrutiny-penalty-notices',
    code: '06',
    title: 'Tax Scrutiny, Notices & Penalties',
    summary: 'Professional representation for tax scrutiny, outstanding demands, and penalty resolution.',
    description:
      'Structured advisory and representation when dealing with department scrutiny, outstanding tax demands, penalty notices, and government tax law queries.',
    iconName: 'file-search',
    deliverables: [
      'Income tax & GST scrutiny assessment support',
      'Outstanding tax demand & notice resolution',
      'Penalty mitigation & statutory reply drafting',
      'Tax law interpretation & government representation',
    ],
  },
  {
    id: 'customs-excise-vat',
    code: '07',
    title: 'Customs, Excise, VAT & Duty Advisory',
    summary: 'Specialized support for customs duty, excise, legacy VAT assessments, and goods valuation.',
    description:
      'Focused indirect-tax guidance covering customs and excise duties, legacy VAT/State duty matters, and accurate valuation and pricing documentation for goods.',
    iconName: 'landmark',
    deliverables: [
      'Customs & excise duty compliance advisory',
      'Legacy VAT & state duty assessment support',
      'Goods pricing, value & duty classification',
      'Indirect tax refund & documentation assistance',
    ],
  },
  {
    id: 'wealth-property-advisory',
    code: '08',
    title: 'Wealth, Property & Financial Advisory',
    summary: 'Budgeting, asset & property tax guidance, and economic planning for clients & customers.',
    description:
      'Practical financial advisory helping individuals, customers, and business owners structure budgets, evaluate property and wealth tax implications, and protect long-term asset value.',
    iconName: 'trending-up',
    deliverables: [
      'Business & household budgeting and economic planning',
      'Property transaction & wealth tax advisory',
      'Asset structuring & financial analysis',
      'Client-focused tax-efficient financial decisions',
    ],
  },
  {
    id: 'corporate-compliance',
    code: '09',
    title: 'Business, Company & Corporate Compliance',
    summary: 'Company setup, business policy, statutory forms, and ongoing corporate legal care.',
    description:
      'Complete corporate and business regulatory support guiding companies and entrepreneurs through registrations, corporate policy frameworks, statutory forms, and ongoing legal compliance.',
    iconName: 'building-2',
    deliverables: [
      'Company incorporation & business registrations',
      'Corporate compliance, law & policy guidance',
      'Statutory business returns & forms filing',
      'Ongoing corporate governance & advisory support',
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'anjaneyulu-goud',
    name: 'CA. Anjaneyulu Goud',
    initials: 'AG',
    designation: 'Chartered Accountant',
    focus: 'Audit, Assurance & Statutory Compliance',
    bio: 'Leads financial statement review, audit assurance, and regulatory compliance engagements with a focus on precision, governance, and ethical clarity.',
  },
  {
    id: 'chandra-sekhar-rao',
    name: 'S. Chandra Sekhar Rao',
    initials: 'CS',
    designation: 'Tax Strategist & Advisor',
    focus: 'Direct & Indirect Taxation, Financial Advisory',
    bio: 'Guides individuals and enterprises through income tax planning, GST advisory, and practical business financial structuring with clarity and foresight.',
  },
];

export const WHY_CHOOSE_US: ValuePillar[] = [
  {
    id: 'integrity',
    title: 'Integrity',
    description: 'We believe in ethical and transparent professional practices.',
    iconName: 'scale',
  },
  {
    id: 'expertise',
    title: 'Expertise',
    description: 'Professional guidance for taxation and financial matters.',
    iconName: 'award',
  },
  {
    id: 'confidentiality',
    title: 'Confidentiality',
    description: 'Protecting client information with care.',
    iconName: 'lock',
  },
  {
    id: 'trust',
    title: 'Trust',
    description: 'Building long-term relationships through dependable service.',
    iconName: 'handshake',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Understand Your Needs',
    description: 'We listen carefully to your financial position, compliance timelines, and business objectives before recommending a path forward.',
  },
  {
    stepNumber: '02',
    title: 'Analyse & Plan',
    description: 'We examine relevant records, tax implications, and statutory requirements to outline a clear, compliant strategy.',
  },
  {
    stepNumber: '03',
    title: 'Professional Execution',
    description: 'Filings, reconciliations, audits, and documentation are prepared and reviewed thoroughly with disciplined attention to accuracy.',
  },
  {
    stepNumber: '04',
    title: 'Ongoing Support',
    description: 'We remain accessible for follow-up queries, regulatory updates, and long-term advisory as your financial needs evolve.',
  },
];
