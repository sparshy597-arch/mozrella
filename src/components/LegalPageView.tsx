import { ArrowLeft } from 'lucide-react';
import { BRAND } from '../config/brand';

export type LegalDocKind = 'privacy-policy' | 'terms' | 'refund-policy';

interface LegalPageViewProps {
  kind: LegalDocKind;
  onBack: () => void;
}

const LEGAL_DOCS: Record<
  LegalDocKind,
  {
    title: string;
    subtitle: string;
    updated: string;
    sections: { heading: string; body: string }[];
  }
> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    subtitle: 'How MOZRELLA® collects, uses, and protects your information.',
    updated: 'Last Updated: December 2026',
    sections: [
      {
        heading: '01 · Information We Collect',
        body: 'When you submit an inquiry through our contact form, we collect your name, business email address, company name (optional), selected services, estimated budget, and project details. We do not collect sensitive personal financial data on this website.',
      },
      {
        heading: '02 · How We Use Your Data',
        body: 'Your inquiry details are delivered to ns@mozrella.com solely to review your project requirements, prepare a scope or proposal, and communicate with you. We never sell, rent, or trade your personal information to third parties.',
      },
      {
        heading: '03 · Region Detection & Third-Party Services',
        body: 'To display pricing in your local currency, the website checks your browser timezone/locale and may query a lightweight country-code lookup (ipapi.co) without storing your IP address. Form submissions are routed securely via FormSubmit (formsubmit.co) to our inbox.',
      },
      {
        heading: '04 · Data Retention & Your Rights',
        body: `In alignment with India’s Digital Personal Data Protection (DPDP) Act and global privacy standards, you may request access, correction, or deletion of your inquiry data at any time by emailing ${BRAND.email} or messaging ${BRAND.phone}.`,
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'Clear terms governing engagements with MOZRELLA®.',
    updated: 'Last Updated: December 2026',
    sections: [
      {
        heading: '01 · Scope of Services',
        body: 'MOZRELLA® provides web & app development, UI/UX design, performance advertising management, SEO, e-commerce, and AI workflow automation. Monthly retainers include capped service hours/deliverables as specified; full builds from scratch are scoped as separate one-time projects.',
      },
      {
        heading: '02 · Third-Party Costs & Ad Spend',
        body: 'Advertising budgets (Meta, Google, LinkedIn, YouTube), domain registrations, cloud hosting, and third-party SaaS/AI API subscriptions are billed directly to the client’s accounts and are excluded from agency retainer fees unless explicitly stated in writing.',
      },
      {
        heading: '03 · Intellectual Property',
        body: 'Upon receipt of full agreed payment for custom development or design deliverables, all rights and codebase ownership transfer to the client. MOZRELLA® retains the right to showcase completed non-NDA work in its portfolio unless restricted by a written confidentiality agreement.',
      },
      {
        heading: '04 · Performance & Liability',
        body: 'While we apply industry best practices in engineering, CRO, SEO, and paid media, specific search rankings, ad ROAS, or revenue outcomes cannot be legally guaranteed due to platform algorithm and market variables. Governing law applies as per the jurisdiction agreed in your statement of work.',
      },
    ],
  },
  'refund-policy': {
    title: 'Refund & Cancellation Policy',
    subtitle: 'Transparent billing, milestone, and cancellation terms.',
    updated: 'Last Updated: December 2026',
    sections: [
      {
        heading: '01 · One-Time Project Builds',
        body: 'One-time website, web app, and automation projects are billed in agreed milestones (typically 50% upfront to reserve sprint capacity and 50% on delivery). Deposits for completed discovery or active sprint work are non-refundable, while unstarted future milestones are never billed if a project is paused.',
      },
      {
        heading: '02 · Monthly Retainers',
        body: 'Monthly growth retainers may be cancelled or paused at any time after the initial commitment period by providing at least 14 days written notice to ns@mozrella.com before the next billing cycle.',
      },
      {
        heading: '03 · Third-Party Expenses',
        body: 'Any third-party costs incurred on your behalf (domains, plugins, paid ad spend, or external software licenses) are non-refundable once purchased or spent.',
      },
    ],
  },
};

export function LegalPageView({ kind, onBack }: LegalPageViewProps) {
  const doc = LEGAL_DOCS[kind];

  return (
    <article
      className="grid-shell"
      style={{
        position: 'relative',
        backgroundColor: 'var(--surface-light)',
        paddingTop: '112px',
        paddingBottom: '96px',
      }}
    >
      <div className="grid-inner" style={{ position: 'relative' }}>
        <div className="hairline-bg-light">
          <div />
          <div />
          <div />
          <div />
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '32px',
            borderBottom: '1px solid var(--hairline-light)',
          }}
        >
          <button
            type="button"
            onClick={onBack}
            className="tactile-btn t-micro"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: 'none',
              padding: 0,
              color: 'var(--ink-dark)',
            }}
          >
            <ArrowLeft size={15} /> Back to MOZRELLA®
          </button>
          <span className="t-micro" style={{ color: 'var(--ink-muted)' }}>
            {doc.updated}
          </span>
        </div>

        <div
          className="grid-4"
          style={{
            position: 'relative',
            zIndex: 1,
            paddingTop: '48px',
            paddingBottom: '48px',
            borderBottom: '1px solid var(--hairline-light)',
            gap: '16px 0',
          }}
        >
          <div className="col-span-full-sm" style={{ gridColumn: '1 / span 3' }}>
            <h1 className="t-h2-md" style={{ color: 'var(--ink-dark)', marginBottom: '14px' }}>
              {doc.title}
            </h1>
            <p className="t-lead" style={{ color: 'var(--ink-muted)' }}>
              {doc.subtitle}
            </p>
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          {doc.sections.map((sec) => (
            <div
              key={sec.heading}
              className="grid-4"
              style={{
                padding: '32px 0',
                borderBottom: '1px solid var(--hairline-light)',
                gap: '16px 0',
              }}
            >
              <div className="col-span-full-sm" style={{ gridColumn: '1 / span 1', paddingRight: '16px' }}>
                <span className="t-micro" style={{ color: 'var(--ink-dark)' }}>
                  {sec.heading}
                </span>
              </div>
              <div className="col-span-full-sm" style={{ gridColumn: '2 / span 3', paddingLeft: '16px' }}>
                <p className="t-body" style={{ color: 'var(--ink-muted)', maxWidth: '680px', lineHeight: 1.65 }}>
                  {sec.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
