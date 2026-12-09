import type { LegalDoc } from "./types";

/**
 * Legal pages, approved by Sai on 2026-12-09 (D56). Emails follow the decisions log: privacy@ for privacy, cookies, security and confidentiality; contact@ otherwise.
 * In a body array, a string is a paragraph and a string[] is a bulleted list.
 */
/** Shown on every legal page; change it whenever the text changes. */
export const LEGAL_UPDATED = "2026-12-10";

export const LEGAL: LegalDoc[] = [
  {
    slug: "privacy",
    title: "Privacy notice",
    description:
      "How INX collects, uses and protects personal data under India's Digital Personal Data Protection Act, 2023, and how to exercise your rights.",
    keyword: "INX privacy notice",
    intro:
      "This notice explains how IDEANEST X PRIVATE LIMITED (\"INX\", \"we\") processes personal data when you use ideanestx.com or contact us, and the rights you have under India's Digital Personal Data Protection Act, 2023 (the DPDP Act).",
    sections: [
      {
        heading: "Who we are",
        body: [
          "IDEANEST X PRIVATE LIMITED (CIN U62011TN2026PTC191093) is the Data Fiduciary for personal data collected through this website. Our registered office is S101, 769, Suite No. 429, Spencer Plaza, 2nd Floor, Anna Road, Chennai, Tamil Nadu 600002, India.",
          "For any privacy question or request, email privacy@ideanestx.com.",
        ],
      },
      {
        heading: "What we collect",
        body: [
          "We collect only the personal data you choose to give us, and limited technical data needed to run the site:",
          [
            "Enquiry form: the type of enquiry, your name, company and work email, the message you write and, for a project enquiry, the service you are interested in, budget range and timeline.",
            "Hire engineers form: role requirements, your name, company and work email, and any notes.",
            "For each enquiry, a reference number (Enquiry ID), the time it was sent and the page it was sent from.",
            "Careers form: your name, email, area of interest, location, profile and CV links, and your cover note.",
            "Emails you send us, and our replies.",
            "Technical data: server logs (such as IP address, browser type and pages requested) kept by our hosting provider for security and reliability.",
            "Analytics data, only if analytics is enabled and you consent to it (see the cookie notice).",
          ],
        ],
      },
      {
        heading: "Why we use it",
        body: [
          [
            "To reply to your enquiry and discuss a possible engagement, and to email you a confirmation that we received it.",
            "To assess job applications.",
            "To protect the site against spam and abuse.",
            "To understand, in aggregate, how the site is used, where you have consented to analytics.",
            "To meet legal obligations.",
          ],
          "We process personal data on the basis of your consent, which you give when you submit a form, or for a legitimate use permitted by the DPDP Act. We do not sell personal data, and we do not use it for automated decision-making.",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "We use a small number of service providers, acting as Data Processors on our instructions:",
          [
            "Vercel, to host the website. Our forms are processed in Vercel's Singapore region.",
            "Neon, to store enquiries in our database, hosted in Singapore.",
            "Resend, to deliver form submissions to our inbox and send you a confirmation email.",
            "Zoho, for the register our team uses to follow up enquiries (Zoho Sheet, India data centre), discovery-call bookings (Zoho Bookings) and, if you subscribe, our newsletter (Zoho Campaigns).",
            "Cloudflare Turnstile, to check that form submissions come from people.",
            "Google Analytics, only if analytics is enabled and you consent.",
          ],
          "Some of these providers process data outside India. Where they do, we rely on their contractual commitments to protect it, and we transfer data only to countries not restricted by the Government of India under the DPDP Act.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep enquiries for up to 24 months after our last contact with you, and then delete them, unless they lead to an engagement or the law requires us to keep them longer.",
          "We keep application data only for as long as needed to assess the application, and then delete it, unless the law requires us to keep it longer.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Under the DPDP Act you may:",
          [
            "Ask for a summary of the personal data we hold about you and how we use it.",
            "Ask us to correct, complete, update or erase your personal data.",
            "Withdraw your consent at any time. This does not affect processing already carried out.",
            "Nominate another person to exercise your rights in the event of your death or incapacity.",
            "Raise a grievance with us, and, if it is not resolved, complain to the Data Protection Board of India.",
          ],
          "To exercise any of these rights, email privacy@ideanestx.com. We will respond within the period the DPDP Act and its rules require.",
        ],
      },
      {
        heading: "Security",
        body: [
          "We protect personal data with appropriate technical and organisational safeguards, including encrypted connections (HTTPS), restricted access and reputable service providers. See our security page for more.",
        ],
      },
      {
        heading: "Children",
        body: [
          "This website is intended for businesses and job seekers. We do not knowingly collect personal data from children. If you believe a child has sent us personal data, contact privacy@ideanestx.com and we will delete it.",
        ],
      },
      {
        heading: "Changes to this notice",
        body: [
          "We will update this notice when our practices change, and show the date of the latest revision on this page.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of use",
    description:
      "The terms that apply when you use ideanestx.com, the website of IDEANEST X PRIVATE LIMITED (INX), including content ownership, liability and governing law.",
    keyword: "INX terms of use",
    intro:
      "These terms apply to your use of ideanestx.com. By using the site you accept them. They do not govern client engagements, which are covered by a separate written agreement.",
    sections: [
      {
        heading: "About us",
        body: [
          "This website is operated by IDEANEST X PRIVATE LIMITED (CIN U62011TN2026PTC191093), Spencer Plaza, Anna Road, Chennai, Tamil Nadu 600002, India.",
        ],
      },
      {
        heading: "Using the site",
        body: [
          "You may use the site for lawful purposes only. You must not attempt to gain unauthorised access to the site or its systems, interfere with its operation, or submit false, misleading or malicious content through its forms.",
        ],
      },
      {
        heading: "Content and intellectual property",
        body: [
          "The content of this site, including text, design, graphics and the INX name and logo, belongs to INX or its licensors. You may view and share pages for your own information, but you may not reproduce or reuse the content commercially without our written permission.",
          "Third-party product names and logos shown on the site belong to their owners. Their appearance does not imply any partnership, endorsement or affiliation.",
          "Some photographs are licensed from third parties and are credited on the photo credits page.",
        ],
      },
      {
        heading: "Information on the site",
        body: [
          "We aim to keep the site accurate and current, but its content is general information, not professional advice, and it does not form an offer. Case study results describe specific engagements and are not a guarantee of results in other engagements.",
        ],
      },
      {
        heading: "Links to other sites",
        body: [
          "The site links to third-party websites, including our social media pages. We are not responsible for the content or practices of those sites.",
        ],
      },
      {
        heading: "Liability",
        body: [
          "To the extent permitted by law, the site is provided \"as is\", and INX is not liable for any loss arising from your use of it or reliance on its content. Nothing in these terms limits any liability that cannot be limited under applicable law.",
        ],
      },
      {
        heading: "Governing law",
        body: [
          "These terms are governed by the laws of India. The courts of Chennai, Tamil Nadu have exclusive jurisdiction over any dispute arising from them.",
        ],
      },
      {
        heading: "Contact",
        body: ["Questions about these terms can be sent to contact@ideanestx.com."],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie notice",
    description:
      "Which cookies and similar technologies ideanestx.com uses, why we use them, when we ask for consent, and how you can control them in your browser.",
    keyword: "INX cookie notice",
    intro:
      "This notice explains the cookies and similar technologies used on ideanestx.com. We keep them to a minimum, and nothing optional is set until you choose.",
    sections: [
      {
        heading: "Necessary cookies",
        body: [
          "Necessary cookies keep the site working and remember your cookie choices. They cannot be switched off, and they are set without consent.",
          [
            "inx_consent: a first-party cookie that records your cookie choices. It lasts 180 days, and we ask again if the categories change.",
            "Cloudflare Turnstile, when enabled on our forms, may use cookies or similar storage to confirm that a submission comes from a person.",
          ],
        ],
      },
      {
        heading: "Analytics cookies",
        body: [
          "We use Google Analytics 4 to understand, in aggregate, how visitors use the site. It is off by default: analytics cookies are set, and Google is contacted, only after you allow the Analytics category. You can withdraw consent at any time, and the analytics cookies are then removed.",
        ],
      },
      {
        heading: "Functional cookies",
        body: [
          "Functional cookies enable embedded features from third parties. At present these are the office maps on the offices page, provided by OpenStreetMap. The maps are not requested, and nothing is shared with OpenStreetMap, until you allow the Functional category.",
        ],
      },
      {
        heading: "Marketing cookies",
        body: [
          "We do not use marketing or advertising cookies at present. The category is listed so that you can see every kind of cookie we might ask about, and it is off unless you switch it on.",
        ],
      },
      {
        heading: "Ask INX chat",
        body: [
          "The Ask INX assistant runs only when you open it. It does not set cookies or store anything in your browser. Your messages are sent to our server and processed by Anthropic to produce an answer, so please do not share confidential or personal information in the chat.",
        ],
      },
      {
        heading: "Your cookie choices",
        body: [
          "Use the panel below to review or change your choices at any time. You can also reopen it from the Cookie preferences link in the footer of every page.",
        ],
      },
      {
        heading: "Controlling cookies",
        body: [
          "You can block or delete cookies through your browser settings. Blocking essential storage may stop some features, such as form submission, from working.",
        ],
      },
      {
        heading: "Contact",
        body: ["For questions about cookies or your data, email privacy@ideanestx.com."],
      },
    ],
  },
  {
    slug: "security",
    title: "Security",
    description:
      "How INX protects client systems, code and data in every engagement, how this website is secured, and how to report a security vulnerability to us.",
    keyword: "INX security practices",
    intro:
      "Security is designed into our engagements from the architecture onwards, not added at the end. This page summarises our practices and explains how to report a vulnerability.",
    sections: [
      {
        heading: "In client engagements",
        body: [
          [
            "Security and data-isolation requirements are recorded during discovery and designed into the architecture.",
            "Access to client systems and data is limited to the people working on the engagement, and removed when it ends.",
            "Every code change is peer-reviewed before it is merged.",
            "Secrets are kept out of source code and managed through the client's or the platform's secret store.",
            "Source code lives in the client's repositories wherever the client prefers.",
            "Confidentiality agreements are signed on request before discovery begins.",
          ],
          "Specific controls, such as penetration testing or compliance alignment, are agreed per engagement and recorded in the statement of work.",
        ],
      },
      {
        heading: "On this website",
        body: [
          "The site is served over HTTPS, collects only the data needed to reply to you, validates every form submission on the server and uses spam protection on its forms.",
        ],
      },
      {
        heading: "Reporting a vulnerability",
        body: [
          "If you believe you have found a security vulnerability in ideanestx.com, email privacy@ideanestx.com with a description and the steps to reproduce it. Please do not access or modify data that is not yours, disrupt the service, or disclose the issue publicly before we have had a reasonable opportunity to fix it.",
          "We will acknowledge your report and keep you informed of our progress.",
        ],
      },
    ],
  },
  {
    slug: "confidentiality",
    title: "Confidentiality",
    description:
      "How INX protects the confidential information that clients and prospective clients share with us, from the first conversation to the end of an engagement.",
    keyword: "INX confidentiality and NDA",
    intro:
      "Clients share sensitive plans, systems and data with us. This page explains how we protect that information, from the first conversation to the end of an engagement.",
    sections: [
      {
        heading: "Before an engagement",
        body: [
          "We sign a non-disclosure agreement on request before discovery begins, using our template or yours. Information shared in an enquiry is used only to assess and respond to it.",
        ],
      },
      {
        heading: "During an engagement",
        body: [
          [
            "Confidential information is available only to the people working on the engagement.",
            "Engineers and consultants are bound by confidentiality obligations, including those placed through staff augmentation.",
            "Client data is used only for the purposes of the engagement.",
          ],
        ],
      },
      {
        heading: "Ownership of work",
        body: [
          "Unless agreed otherwise in writing, intellectual property created for a client, including source code, designs and documentation, is assigned to the client on delivery.",
        ],
      },
      {
        heading: "Case studies and references",
        body: [
          "We never name a client or publish details of their work without written permission. Our published case studies withhold client names by agreement, and report only outcomes the client has recorded.",
        ],
      },
      {
        heading: "After an engagement",
        body: [
          "At the end of an engagement we return or delete client confidential information as agreed in the contract, and our confidentiality obligations continue.",
        ],
      },
      {
        heading: "Contact",
        body: ["Questions about confidentiality can be sent to privacy@ideanestx.com."],
      },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility statement",
    description:
      "INX's commitment to making ideanestx.com accessible to everyone, the WCAG 2.2 AA standard we work to, and how to tell us about an accessibility barrier.",
    keyword: "INX accessibility statement",
    intro:
      "We want everyone to be able to use ideanestx.com, including people who use assistive technology. This statement explains the standard we work to and how to contact us about a problem.",
    sections: [
      {
        heading: "Our standard",
        body: [
          "We design and build the site to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.",
        ],
      },
      {
        heading: "What we have done",
        body: [
          [
            "Semantic page structure with headings, landmarks and a skip-to-content link.",
            "Every interactive element can be reached and used with a keyboard, with a visible focus indicator.",
            "Form fields have visible labels, and errors are explained in text and linked from a summary.",
            "Text and interface colours are chosen for sufficient contrast.",
            "Animation is reduced or removed when your device is set to reduce motion.",
            "Images that carry meaning have text alternatives; decorative images are hidden from assistive technology.",
          ],
        ],
      },
      {
        heading: "Known limitations",
        body: [
          "The site is still being reviewed ahead of launch, and an independent accessibility audit has not yet been completed. Some third-party content, such as embedded services, may not fully meet the standard.",
        ],
      },
      {
        heading: "Feedback",
        body: [
          "If you find a barrier on the site, or need information in a different format, email contact@ideanestx.com. Tell us the page and the problem, and we will respond and work to fix it.",
        ],
      },
    ],
  },
];

export const getLegal = (slug: LegalDoc["slug"]) => {
  const doc = LEGAL.find((l) => l.slug === slug);
  if (!doc) throw new Error("Unknown legal page: " + slug);
  return doc;
};
