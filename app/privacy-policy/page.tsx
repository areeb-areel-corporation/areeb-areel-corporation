import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Areeb Areel Corporation handles personal information from website visitors, enquiries and the AI assistant.',
  robots: { index: false, follow: true },
};

const linkClass = 'text-[#E0BE59] underline underline-offset-4 hover:text-white';

const sections = [
  {
    id: 'about-this-policy',
    title: 'About this policy',
    content: (
      <>
        <p>Areeb Areel Corporation (&quot;we&quot;, &quot;us&quot; or &quot;our&quot;) respects your privacy. This policy explains how we handle personal information when you visit www.areebareel.pk, submit an enquiry, use our website&apos;s AI assistant, or communicate with our team about our services.</p>
        <p>It covers website-related enquiries about Naseeb Homes, Sentosa Business Hub, architecture and construction, filling-station and related services, and Pakistan-UAE business advisory. Additional privacy information may be provided when you enter a formal transaction or service engagement.</p>
      </>
    ),
  },
  {
    id: 'information-you-provide',
    title: 'Information you provide',
    content: (
      <>
        <p>Our website enquiry form asks for your full name, email address, selected division and message. We also receive information you choose to share through email, telephone, WhatsApp or the AI assistant. This may include your telephone number, project preferences, property or design requirements, business details and correspondence with our team.</p>
        <p>Please provide only information relevant to your enquiry. Do not submit CNIC or passport copies, passwords, payment-card details, or confidential financial or business documents through the general enquiry form or AI assistant. If documents are needed for a formal service, our team will explain the purpose and the appropriate submission method.</p>
        <p>If you share another person&apos;s information, make sure you are authorised to do so and that they understand why you are sharing it.</p>
      </>
    ),
  },
  {
    id: 'technical-information-and-cookies',
    title: 'Technical information and cookies',
    content: (
      <>
        <p>When your browser connects to our website, our hosting and technology providers may process technical information such as your IP address, browser and device type, requested pages, access times and error or security logs. This information supports website delivery, troubleshooting and security.</p>
        <p>Third-party features, including embedded Google Maps, may use cookies or similar technologies and receive information about your browser, device and interaction with that feature. You can manage or delete cookies through your browser settings. Restricting cookies may affect some third-party features.</p>
      </>
    ),
  },
  {
    id: 'how-we-use-information',
    title: 'How we use information',
    content: (
      <>
        <p>We use information relevant to your interaction to:</p>
        <ul className="list-disc space-y-2 pl-5 marker:text-[#D4AF37]">
          <li>Respond to enquiries and connect you with the appropriate division.</li>
          <li>Provide requested project details, service information, quotations or appointments.</li>
          <li>Follow up on requests, including a callback you have requested.</li>
          <li>Coordinate services or specialist referrals you ask us to arrange.</li>
          <li>Maintain relevant correspondence and service records.</li>
          <li>Operate, troubleshoot and protect our website and communication systems.</li>
          <li>Address complaints, prevent misuse and meet applicable legal obligations.</li>
        </ul>
        <p>If we send promotional communications, we will obtain consent where required. You can ask us to stop promotional contact at any time. Necessary replies about an enquiry or ongoing service may still be sent.</p>
      </>
    ),
  },
  {
    id: 'website-ai-assistant',
    title: 'Website AI assistant',
    content: (
      <>
        <p>When you use the AI assistant, your messages and conversation context are sent to our website&apos;s chat service to generate a response. Any personal information you include forms part of that interaction. Technology providers supporting the service may process this information to operate the assistant.</p>
        <p>Share only the information needed for your question. For a private discussion or a request involving sensitive documents, contact our team directly using the details below. You may also contact us to ask how your chat information is handled.</p>
      </>
    ),
  },
  {
    id: 'when-we-share-information',
    title: 'When we share information',
    content: (
      <>
        <p>We may share information with:</p>
        <ul className="list-disc space-y-2 pl-5 marker:text-[#D4AF37]">
          <li>Authorised personnel responsible for your enquiry or service.</li>
          <li>Providers supporting website hosting, email, communications, technical support or AI chat, to the extent needed for their role.</li>
          <li>Project representatives or qualified advisers involved in a service or referral you have requested, where sharing is necessary and authorised.</li>
          <li>Authorities or professional advisers where disclosure is required by law or reasonably necessary to address fraud, legal claims or the protection of lawful rights.</li>
        </ul>
        <p>We limit information shared for a particular purpose to what is reasonably necessary. A specialist adviser or external organisation may provide its own privacy notice when it handles your information independently.</p>
      </>
    ),
  },
  {
    id: 'whatsapp-maps-and-external-websites',
    title: 'WhatsApp, maps and external websites',
    content: (
      <>
        <p>Our website links to WhatsApp and social-media platforms and includes an embedded Google Map. When you use an external platform, its provider handles information under its own privacy policy. Information you send directly to our team through those channels is also handled by us as described in this policy.</p>
        <p>You can read the providers&apos; policies at:</p>
        <ul className="list-disc space-y-2 pl-5 marker:text-[#D4AF37]">
          <li><a href="https://policies.google.com/privacy" className={linkClass}>Google Privacy Policy</a></li>
          <li><a href="https://www.whatsapp.com/legal/privacy-policy" className={linkClass}>WhatsApp Privacy Policy</a></li>
        </ul>
      </>
    ),
  },
  {
    id: 'international-handling',
    title: 'International handling',
    content: (
      <p>Depending on the providers used or the advisory service you request, information may be processed outside Pakistan, including in connection with Pakistan-UAE business coordination. Where a proposed referral requires sharing personal documents internationally, we will explain the intended recipient and purpose before arranging the transfer and obtain permission where required.</p>
    ),
  },
  {
    id: 'how-long-we-keep-information',
    title: 'How long we keep information',
    content: (
      <>
        <p>We keep personal information for as long as reasonably needed to handle the enquiry or service for which it was collected. Relevant factors include whether your request remains open, whether a service relationship continues, and whether records are needed for legal, accounting or dispute-resolution purposes.</p>
        <p>When information is no longer needed, we will delete it or anonymise it, subject to applicable retention requirements. You can contact us to ask about the retention of records relating to your enquiry, including chat records.</p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    content: (
      <p>We use reasonable organisational and technical measures appropriate to the information we handle to reduce the risk of unauthorised access, misuse, loss or disclosure. Access should be limited to people and providers who need the information for an authorised purpose. No internet transmission or storage system can guarantee complete security.</p>
    ),
  },
  {
    id: 'your-choices-and-requests',
    title: 'Your choices and requests',
    content: (
      <>
        <p>You may contact us to request access to information you have provided, correct inaccurate details, request deletion, or ask us to stop promotional communications. Depending on applicable law, you may have additional rights to object to or restrict certain uses of your information.</p>
        <p>We may need to verify your identity before responding. Some records may need to be retained to meet legal obligations or resolve an ongoing matter; we will explain any applicable limitation. Withdrawing consent does not affect processing already carried out lawfully.</p>
        <p>You can browse our public website without submitting an enquiry. If you do not provide the contact details or information needed for a requested response, we may be unable to assist with that request.</p>
      </>
    ),
  },
  {
    id: 'childrens-information',
    title: 'Children’s information',
    content: (
      <p>Our website&apos;s commercial enquiry services are intended for adults. If you believe a child has provided personal information through our website, contact us so we can review the matter and take appropriate action.</p>
    ),
  },
  {
    id: 'updates-to-this-policy',
    title: 'Updates to this policy',
    content: (
      <p>We may update this policy as our services, website features or information-handling practices change. The revised version will be posted on this page with its effective date. Where required, we will provide additional notice or obtain consent for a new use of information.</p>
    ),
  },
  {
    id: 'contact-us',
    title: 'Contact us',
    content: (
      <>
        <p>For privacy questions or requests, please contact:</p>
        <address className="space-y-1 rounded-xl border border-white/10 bg-white/3 p-5 not-italic sm:p-6">
          <p className="font-semibold text-white">Areeb Areel Corporation</p>
          <p>Email: <a href="mailto:contact@areebareel.com?subject=Privacy%20Request" className={linkClass}>contact@areebareel.com</a></p>
          <p>Telephone: <a href="tel:+923294021917" className={linkClass}>+92 329 4021917</a></p>
          <p>Address: 34 MB Shabbir Sharif Road, DHA Phase 6, Lahore, Pakistan</p>
          <p>Website: <a href="https://www.areebareel.pk" className={linkClass}>www.areebareel.pk</a></p>
        </address>
        <p>Please use the subject line &quot;Privacy Request&quot; when emailing us.</p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <header className="relative isolate overflow-hidden border-b border-white/10 px-6 pt-32 pb-12 sm:pt-40 sm:pb-16 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(212,175,55,0.14),transparent_65%)]" />
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold tracking-[0.22em] text-[#D4AF37] uppercase">Areeb Areel Corporation</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">Privacy Policy</h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-300">
            <p className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-[#E0BE59]">Draft for company review</p>
            <p>Effective date: [Insert publication date]</p>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 pt-10 pb-16 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12 lg:px-10 lg:py-16">
        <nav aria-labelledby="policy-contents" className="self-start rounded-xl border border-white/10 bg-[#111111] p-5 md:sticky md:top-28 md:max-h-[calc(100dvh-8rem)] md:overflow-y-auto">
          <h2 id="policy-contents" className="mb-3 text-sm font-bold text-white">On this page</h2>
          <ol className="grid list-decimal gap-x-8 pl-5 text-sm text-zinc-300 marker:text-[#E0BE59] sm:grid-cols-2 md:grid-cols-1">
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="block rounded-sm py-1.5 hover:text-[#E0BE59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]">
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article aria-label="Privacy policy" className="min-w-0 divide-y divide-white/10">
          {sections.map(({ id, title, content }, index) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28 py-7 first:pt-0 last:pb-0">
              <h2 id={`${id}-heading`} className="mb-4 flex gap-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                <span className="text-[#D4AF37]">{index + 1}.</span>
                {title}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-zinc-300">{content}</div>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
