import Link from 'next/link';

/* ═══════════════════════════════════════════════════════════
   COMPANY DETAILS — fill these in before publishing.
   Values marked TODO are placeholders: they must be replaced
   with the registered particulars and a monitored mailbox.
══════════════════════════════════════════════════════════════ */
const COMPANY = {
  legalName:      'OneKByte Labs Private Limited',
  tradingName:    'OneKByte Labs',
  // TODO: replace with the full registered office address on record with the MCA.
  address:        'Bengaluru, Karnataka, India',
  // TODO: add the Corporate Identity Number issued at incorporation.
  cin:            null,
  privacyEmail:   'privacy@onekbytelabs.com',
  generalEmail:   'info@onekbytelabs.com',
  phone:          '+91 7987021642',
  // TODO: name the individual appointed as Grievance Officer under the DPDP Act.
  grievanceName:  null,
  lastUpdated:    '20 September 2026',
};

const SECTIONS = [
  { id: 'scope',          title: 'Scope of this Statement' },
  { id: 'roles',          title: 'Our Two Roles' },
  { id: 'collect',        title: 'Information We Collect' },
  { id: 'video',          title: 'Video, Images & Biometric Identifiers' },
  { id: 'edge',           title: 'Edge-First Processing' },
  { id: 'use',            title: 'How We Use Information' },
  { id: 'bases',          title: 'Legal Bases' },
  { id: 'cookies',        title: 'Cookies & Analytics' },
  { id: 'sharing',        title: 'Disclosure & Sub-processors' },
  { id: 'law',            title: 'Law Enforcement Requests' },
  { id: 'transfers',      title: 'International Transfers' },
  { id: 'retention',      title: 'Data Retention' },
  { id: 'security',       title: 'Security' },
  { id: 'rights',         title: 'Your Rights' },
  { id: 'children',       title: "Children's Data" },
  { id: 'changes',        title: 'Changes to this Statement' },
  { id: 'contact',        title: 'Contact & Grievance Redressal' },
];

/* ── Presentational helpers ──────────────────────────────── */

function Section({ id, index, title, children }) {
  return (
    <section id={id} className="scroll-mt-32 mb-14">
      <div className="flex items-baseline gap-3 mb-4">
        <span className="font-mono text-xs font-bold tracking-widest text-[#FF6B00]">
          {String(index).padStart(2, '0')}
        </span>
        <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#1A1A1A] leading-snug">
          {title}
        </h2>
      </div>
      <div className="flex flex-col gap-4 text-[15px] leading-[1.75] text-[#525866]">
        {children}
      </div>
    </section>
  );
}

function Callout({ label, children }) {
  return (
    <div className="relative my-2 rounded-2xl bg-[#FAFAFA] border border-[#F2F0EA] p-5 sm:p-6 shadow-[6px_6px_14px_#e8e6e1,-6px_-6px_14px_#ffffff] overflow-hidden">
      <div className="absolute top-5 left-0 bottom-5 w-[5px] rounded-r-lg bg-[#FF6B00] shadow-[0_0_12px_rgba(255,107,0,0.35)]" />
      <div className="pl-4">
        {label && (
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF6B00]">
            {label}
          </span>
        )}
        <div className="mt-2 text-[14.5px] leading-[1.72] text-[#3d4350]">{children}</div>
      </div>
    </div>
  );
}

function Bullets({ items }) {
  return (
    <ul className="flex flex-col gap-3 pl-1">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#FF6B00]" />
          <span className="text-[15px] leading-[1.72] text-[#525866]">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DataTable({ head, rows }) {
  return (
    <div className="my-2 overflow-x-auto rounded-2xl border border-[#F2F0EA] bg-white/60">
      <table className="w-full min-w-[520px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[#F2F0EA] bg-[#FAFAFA]">
            {head.map((h) => (
              <th
                key={h}
                className="px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5a4136]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-[#F2F0EA] last:border-0 align-top">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-3.5 text-[13.5px] leading-[1.65] ${
                    j === 0 ? 'font-semibold text-[#1A1A1A]' : 'text-[#525866]'
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════════════ */
export default function PrivacyPage() {
  return (
    <main className="relative z-10 pt-32 sm:pt-40 pb-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        {/* ── Header ──────────────────────────────────── */}
        <header className="fade-up mb-14 max-w-3xl">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
            Legal
          </span>
          <h1
            className="mt-5 font-extrabold tracking-tight text-[#1A1A1A]"
            style={{ fontSize: 'clamp(34px, 5vw, 56px)', lineHeight: '1.08' }}
          >
            Privacy Statement
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#525866]">
            We build surveillance technology, so we hold ourselves to a higher standard than most
            companies need to. This statement explains what {COMPANY.tradingName} collects, what we
            deliberately do not collect, and how video processed by our systems is handled.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[#5a4136]/70">
            <span>Last updated: {COMPANY.lastUpdated}</span>
            <span className="hidden sm:inline">·</span>
            <span>Applies to: {COMPANY.legalName}</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16 items-start">

          {/* ── Contents (sticky on desktop) ──────────── */}
          <nav
            aria-label="Sections of this statement"
            className="hidden lg:block sticky top-32"
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#5a4136]/70 mb-4">
              Contents
            </p>
            <ul className="flex flex-col gap-2.5 border-l border-[#5a4136]/12 pl-4">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-[13px] leading-snug text-[#525866] hover:text-[#FF6B00] transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Body ──────────────────────────────────── */}
          <div className="max-w-3xl">

            <Section id="scope" index={1} title="Scope of this Statement">
              <p>
                {COMPANY.legalName} (&ldquo;{COMPANY.tradingName}&rdquo;, &ldquo;we&rdquo;,
                &ldquo;us&rdquo;) designs edge AI video analytics that run on an organisation&rsquo;s
                existing CCTV infrastructure. This statement applies to our website, our sales and
                support interactions, and the software and devices we supply to customers.
              </p>
              <p>
                It does not govern how any individual customer operates their own camera network.
                A site operator decides where cameras point, what is recorded, how long footage is
                kept and who may view it. Those decisions belong to them, and their own privacy
                notice governs them.
              </p>
              <p>
                We process personal data in accordance with India&rsquo;s Digital Personal Data
                Protection Act, 2023, the Information Technology Act, 2000 and the rules made under
                it, and — where our processing falls within its territorial scope — the EU and UK
                General Data Protection Regulation.
              </p>
            </Section>

            <Section id="roles" index={2} title="Our Two Roles">
              <p>
                Almost every question about surveillance privacy depends on which of two roles we
                are occupying. The distinction matters, so we state it plainly.
              </p>

              <DataTable
                head={['Role', 'When it applies', 'What it means']}
                rows={[
                  [
                    'Data Fiduciary (Controller)',
                    'Our website, enquiries, sales, recruitment and supplier relationships.',
                    'We decide why and how the data is processed, and we are directly accountable for it.',
                  ],
                  [
                    'Data Processor',
                    'Video and detection data handled by our software once it is deployed on a customer’s premises.',
                    'The customer is the controller. We act only on their documented instructions and have no independent right to use that footage.',
                  ],
                ]}
              />

              <Callout label="Why this matters">
                If you have been recorded by a camera running our software and want that footage
                accessed, corrected or deleted, the organisation operating the camera is the
                correct point of contact — they hold the lawful basis and the retention decision.
                Write to us anyway if you cannot identify or reach them, and we will help route
                the request.
              </Callout>
            </Section>

            <Section id="collect" index={3} title="Information We Collect">
              <p>
                <strong className="font-semibold text-[#1A1A1A]">When you contact us.</strong>{' '}
                Our contact form collects your name, email address, organisation, the reason for
                your enquiry and your message. We use this to respond and, where relevant, to
                evaluate a deployment. Submissions are stored in a managed database hosted in
                India and are readable only by authorised personnel.
              </p>
              <p>
                <strong className="font-semibold text-[#1A1A1A]">When you browse.</strong>{' '}
                Our hosting and analytics providers process standard request data — IP address,
                user agent, referring page and page viewed — to serve the site, keep it secure and
                understand aggregate traffic. We do not build advertising profiles from it.
              </p>
              <p>
                <strong className="font-semibold text-[#1A1A1A]">When you become a customer.</strong>{' '}
                We hold business contact details, contractual and billing records, deployment
                configuration, support correspondence and device telemetry such as uptime, model
                version and error logs.
              </p>
              <p>
                <strong className="font-semibold text-[#1A1A1A]">Within a deployment.</strong>{' '}
                Our software processes live video from cameras the customer already operates, and
                generates detection metadata — for example an event type, a timestamp, a camera
                identifier and a bounding box. We process this as a processor, on the customer&rsquo;s
                behalf.
              </p>
            </Section>

            <Section id="video" index={4} title="Video, Images & Biometric Identifiers">
              <p>
                Video of an identifiable person is personal data. Where a deployment is configured
                to use facial recognition or similar techniques, the resulting templates may
                constitute biometric information, which is treated as sensitive personal data
                under Indian law and as a special category of data under the GDPR. We handle it
                accordingly.
              </p>

              <Callout label="Commitments">
                <Bullets
                  items={[
                    'We do not operate a central face database, and we do not maintain any cross-customer identity graph. Each deployment is isolated.',
                    'We do not sell, rent or trade personal data, video or detection metadata — to advertisers, data brokers, or anyone else.',
                    'We do not use customer footage to train or improve our models unless the customer has separately and explicitly agreed in writing.',
                    'Enrolment of any individual into a watchlist is controlled by the customer, not by us.',
                  ]}
                />
              </Callout>

              <p>
                Where a customer enables recognition features, they remain responsible for
                establishing a lawful basis, displaying the notices and signage their jurisdiction
                requires, and completing any impact assessment. Our contracts require it. We will
                withdraw support from a deployment we believe is being operated unlawfully.
              </p>
            </Section>

            <Section id="edge" index={5} title="Edge-First Processing">
              <p>
                Our systems are built to run inference on the device at the customer&rsquo;s site
                rather than by streaming footage to a central cloud. This is an engineering
                decision with a direct privacy consequence: by default, video frames do not leave
                the customer&rsquo;s premises and do not reach our infrastructure.
              </p>
              <p>
                What typically leaves the device is metadata about an event, not the footage
                itself, and it goes to the customer&rsquo;s own system. Where a customer asks us to
                assist with a specific fault, any access to footage is time-boxed, granted by the
                customer, logged, and limited to what the investigation requires.
              </p>
            </Section>

            <Section id="use" index={6} title="How We Use Information">
              <Bullets
                items={[
                  'To respond to enquiries and provide quotations, demonstrations and evaluations.',
                  'To deliver, configure, support and maintain the systems we supply.',
                  'To monitor device health, diagnose faults and improve reliability.',
                  'To secure our services — detecting abuse, intrusion and fraud.',
                  'To meet legal, accounting, tax and regulatory obligations.',
                  'To send operational notices, and service updates you have asked to receive.',
                ]}
              />
              <p>
                We do not make decisions producing legal or similarly significant effects about
                you through automated processing of your personal data in our own capacity as a
                controller.
              </p>
            </Section>

            <Section id="bases" index={7} title="Legal Bases">
              <p>
                Under the DPDP Act we process personal data on the basis of your consent or, where
                permitted, a legitimate use recognised by the Act. Where the GDPR applies, we rely
                on:
              </p>
              <Bullets
                items={[
                  'Performance of a contract — to deliver and support the services a customer has purchased.',
                  'Legitimate interests — to run and secure our business, respond to enquiries and improve our products, balanced against your rights.',
                  'Consent — for optional communications, which you may withdraw at any time.',
                  'Legal obligation — where retention or disclosure is required by law.',
                ]}
              />
            </Section>

            <Section id="cookies" index={8} title="Cookies & Analytics">
              <p>
                We keep this deliberately minimal. This site uses privacy-preserving, cookieless
                analytics to count page views and measure aggregate traffic. We do not use
                third-party advertising cookies, and we do not track you across other websites.
              </p>
              <p>
                Strictly necessary storage may be used to operate core site functions. Where your
                jurisdiction requires consent for any non-essential cookie, we will ask before
                setting it.
              </p>
            </Section>

            <Section id="sharing" index={9} title="Disclosure & Sub-processors">
              <p>
                We share personal data only where it is necessary, and only with parties bound to
                protect it:
              </p>
              <DataTable
                head={['Category', 'Purpose']}
                rows={[
                  ['Cloud hosting & analytics', 'Serving this website and measuring aggregate traffic.'],
                  ['Managed database', 'Storing enquiries submitted through our contact form.'],
                  ['Business tooling', 'Email, support and accounting systems used to run the company.'],
                  ['Professional advisers', 'Legal, audit and insurance matters, under duties of confidence.'],
                  ['Authorities', 'Where disclosure is required by valid legal process — see below.'],
                  ['Corporate transactions', 'A merger, acquisition or restructuring, subject to this statement continuing to apply.'],
                ]}
              />
              <p>
                Sub-processors are engaged under written terms imposing confidentiality and
                security obligations at least as protective as those we accept ourselves. A
                current list of sub-processors used in customer deployments is available to
                customers on request.
              </p>
            </Section>

            <Section id="law" index={10} title="Law Enforcement Requests">
              <p>
                We think a surveillance company should be explicit about this rather than bury it.
              </p>
              <Callout label="Our position">
                We do not hold standing access to our customers&rsquo; camera feeds or recorded
                footage. Where an authority seeks footage from a deployment, the request belongs
                with the organisation operating that system, and we will direct it there. We
                disclose data in our own possession only against valid, properly served legal
                process, we assess each request for lawfulness and scope, we disclose no more than
                is required, and we notify the affected customer unless we are legally prohibited
                from doing so.
              </Callout>
            </Section>

            <Section id="transfers" index={11} title="International Transfers">
              <p>
                We are based in India and prefer to keep data there. Our website enquiry records
                are stored in an Indian region. Some business tooling may process limited data
                outside India.
              </p>
              <p>
                Where personal data is transferred across borders, we rely on transfer mechanisms
                recognised by the applicable law — including standard contractual clauses where
                the GDPR applies — and we assess the destination&rsquo;s protections before
                transferring.
              </p>
            </Section>

            <Section id="retention" index={12} title="Data Retention">
              <DataTable
                head={['Record', 'Retention']}
                rows={[
                  ['Website enquiries', 'Up to 24 months from last contact, unless a commercial relationship begins.'],
                  ['Customer & contractual records', 'For the term of the contract plus the period required by tax and company law.'],
                  ['Support correspondence', 'Up to 36 months, to maintain service history.'],
                  ['Device telemetry & system logs', 'Typically 12 months, or as agreed with the customer.'],
                  ['Video footage', 'Controlled by the customer. We set no retention period for footage we do not hold.'],
                ]}
              />
              <p>
                When a retention period ends we delete the data or irreversibly anonymise it.
                Where deletion from backups is not immediately possible, the data remains isolated
                and protected until the backup cycle expires.
              </p>
            </Section>

            <Section id="security" index={13} title="Security">
              <Bullets
                items={[
                  'Encryption of personal data in transit and at rest.',
                  'Role-based access control and least-privilege access, reviewed periodically.',
                  'Row-level authorisation on our application databases, so records are not readable by default.',
                  'Segregation between customer deployments, with no shared identity data.',
                  'Logging and monitoring of administrative access.',
                  'Secure development practices, dependency patching and vulnerability review.',
                ]}
              />
              <p>
                No system is perfectly secure. If a personal data breach occurs, we will notify the
                Data Protection Board of India, other competent authorities and affected
                individuals within the timelines the applicable law requires.
              </p>
            </Section>

            <Section id="rights" index={14} title="Your Rights">
              <p>Subject to the law that applies to you, you may:</p>
              <Bullets
                items={[
                  'Access the personal data we hold about you and ask how it is processed.',
                  'Have inaccurate or incomplete data corrected or updated.',
                  'Request erasure of data we no longer have a lawful reason to keep.',
                  'Withdraw consent at any time, without affecting processing already carried out.',
                  'Nominate another individual to exercise your rights in the event of death or incapacity, as provided by the DPDP Act.',
                  'Object to or restrict certain processing, and request portability, where the GDPR applies.',
                  'Complain to the Data Protection Board of India or your local supervisory authority.',
                ]}
              />
              <p>
                Write to{' '}
                <a
                  href={`mailto:${COMPANY.privacyEmail}`}
                  className="font-semibold text-[#FF6B00] hover:underline"
                >
                  {COMPANY.privacyEmail}
                </a>
                . We will verify your identity before acting, and respond within the statutory
                period. If your request concerns footage from a deployment we operate only as a
                processor, we will forward it to the controlling organisation and tell you that we
                have done so.
              </p>
            </Section>

            <Section id="children" index={15} title="Children's Data">
              <p>
                Our website and commercial services are directed at organisations, not children,
                and we do not knowingly collect personal data from children through them. Where a
                customer deploys our technology in a setting involving children — a school, for
                instance — that customer is responsible for obtaining verifiable parental consent
                where the DPDP Act requires it, and for the additional safeguards the law imposes.
                If you believe we hold a child&rsquo;s personal data without an appropriate basis,
                contact us and we will delete it.
              </p>
            </Section>

            <Section id="changes" index={16} title="Changes to this Statement">
              <p>
                We update this statement as our products, our vendors and the law change. The
                &ldquo;last updated&rdquo; date above always reflects the current version. Where a
                change materially affects how we handle your personal data, we will give
                prominent notice and, where the law requires it, seek fresh consent.
              </p>
            </Section>

            <Section id="contact" index={17} title="Contact & Grievance Redressal">
              <p>
                For any question about this statement, or to exercise your rights, contact our
                Grievance Officer{COMPANY.grievanceName ? ` — ${COMPANY.grievanceName}` : ''}:
              </p>

              <div className="my-3 rounded-2xl bg-[#FAFAFA] border border-[#F2F0EA] p-6 shadow-[6px_6px_14px_#e8e6e1,-6px_-6px_14px_#ffffff]">
                <dl className="flex flex-col gap-4">
                  {[
                    ['Entity', COMPANY.legalName],
                    ['Attention', 'Grievance Officer / Data Protection'],
                    ['Address', COMPANY.address],
                    ['Email', COMPANY.privacyEmail],
                    ['Phone', COMPANY.phone],
                  ].map(([k, v]) => (
                    <div key={k} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#5a4136]/70 sm:w-24 shrink-0">
                        {k}
                      </dt>
                      <dd className="text-[15px] text-[#1A1A1A]">
                        {k === 'Email' ? (
                          <a href={`mailto:${v}`} className="font-semibold text-[#FF6B00] hover:underline">
                            {v}
                          </a>
                        ) : (
                          v
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <p>
                We acknowledge grievances promptly and aim to resolve them within the period
                prescribed by the DPDP Act. If you are not satisfied with our response, you may
                escalate to the Data Protection Board of India or, where the GDPR applies, to your
                local supervisory authority.
              </p>

              <p className="pt-2">
                For anything that is not a privacy matter, please use our{' '}
                <Link href="/contact" className="font-semibold text-[#FF6B00] hover:underline">
                  contact page
                </Link>
                .
              </p>
            </Section>

          </div>
        </div>
      </div>
    </main>
  );
}
