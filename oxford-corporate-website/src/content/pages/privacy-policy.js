// Source: https://www.oxfordcorp.com/privacy-policy/ (retrieved 2026-10-24)
// Full text reproduced verbatim from the source HTML. The two source tables (section 1 and section 8)
// are flattened into heading + paragraph/list blocks, with the table column headings kept as labels.
// Optional `links` on a block mark inline hyperlinks present on the source.
const PRIVACY_PORTAL =
  'https://privacyportal.onetrust.com/webform/7c4bb833-9a91-4acd-8b4c-bc5957d56dc9/29576a69-ea2a-4748-8574-a1358256c536'

export default {
  slug: 'privacy-policy',
  title: 'Privacy Policy',
  sourceUrl: 'https://www.oxfordcorp.com/privacy-policy/',
  seo: {
    title: 'Privacy Policy | Oxford',
    // Source META is empty; faithful sentence from the policy introduction.
    description:
      'How Oxford Global Resources, LLC may use and disclose information collected through its websites, and your rights and choices about your personal information.',
  },
  summary:
    'How Oxford Global Resources, LLC may use and disclose information that we may collect about you through our websites, and your rights and choices with respect to your personal information.',
  updated: 'June 2023',
  effective: 'December 31, 2019',
  hero: {
    title: 'Privacy Policy',
  },
  sections: [
    {
      type: 'prose',
      id: 'privacy-policy',
      blocks: [
        {
          t: 'p',
          x: 'Oxford Global Resources, LLC (“the Company”, “we”, “our” or “us”) is committed to protecting the privacy and security of your personal information.',
        },
        {
          t: 'p',
          x: 'This Privacy Policy describes how the Company may use and disclose information that we may collect about you through our websites. This Privacy Policy also tells you about your rights and choices with respect to your personal information, and how you can reach us to get answers to your questions.',
        },
        { t: 'p', x: 'This Privacy Policy covers:' },
        {
          t: 'ol',
          items: [
            'Information We Collect About You',
            'How We Collect Your Personal Information',
            'How We Use Your Personal Information',
            'Sharing Your Personal Information',
            'Data Security',
            'Your Rights in Relation to Your Personal Information',
            'Other Important Information',
            'California Information Sharing Disclosure',
          ],
        },

        // 1 ---------------------------------------------------------------
        { t: 'h', l: 2, x: '1. Information We Collect About You' },
        {
          t: 'p',
          x: 'For the purposes of this Privacy Policy, “personal information” means any information that identifies, relates to, describes, is capable of being associated with, or could reasonably be linked, directly or indirectly, with a particular individual, regardless of whether it is held in paper, electronic or any other format.',
        },
        {
          t: 'p',
          x: 'We collect, maintain, and use different types of personal information in the context of our relationship or potential relationship with you. The following provides examples of the type of information that we collect from you and how we use the information.',
        },
        // Table rows: Context / Categories of Information / Primary Purpose for Collection and Use of Information
        { t: 'h', l: 3, x: 'Contact Information' },
        {
          t: 'p',
          x: 'Categories of Information: We collect items such as name, title, work and/or personal email address, and telephone numbers (including your mobile number).',
        },
        {
          t: 'p',
          x: 'Primary Purpose for Collection and Use of Information: We have an interest in communicating with our clients concerning normal business administration such as projects, services, and billing, and to communicate with applicants and potential applicants regarding general questions and the application process, including reminders about interviews and documentation we may need to collect.',
        },
        { t: 'h', l: 3, x: 'Cookies and First Party Tracking' },
        {
          t: 'p',
          x: 'Categories of Information: We use cookies and clear GIFs. “Cookies” are small pieces of information that a website sends to a computer’s hard drive while a web site is viewed.',
        },
        { t: 'p', x: 'Primary Purpose for Collection and Use of Information: We have an interest in making our website operate efficiently.' },
        { t: 'h', l: 3, x: 'Cookies and Third Party Tracking' },
        {
          t: 'p',
          x: 'Categories of Information: We may participate in behavior-based advertising, this means that a third party uses technology (e.g., a cookie) to collect information about your use of our website so that they can provide advertising about products and services tailored to your interests on our website, or on other websites.',
        },
        { t: 'p', x: 'Primary Purpose for Collection and Use of Information: We have a legitimate interest in engaging in behavior-based advertising.' },
        { t: 'h', l: 3, x: 'Email Interconnectivity' },
        {
          t: 'p',
          x: 'Categories of Information: If you receive email from us, we use certain tools to capture data related to when you open or interact with our messages.',
        },
        {
          t: 'p',
          x: 'Primary Purpose for Collection and Use of Information: We have an interest in understanding how you interact with our communications to you.',
        },
        { t: 'h', l: 3, x: 'Feedback/Support' },
        {
          t: 'p',
          x: 'Categories of Information: If you provide us feedback or contact us for support we will collect your name and e-mail address, as well as any other content that you send to us, in order to reply.',
        },
        { t: 'p', x: 'Primary Purpose for Collection and Use of Information: We have an interest in receiving, and acting upon, your feedback or issues.' },
        { t: 'h', l: 3, x: 'Mailing List' },
        {
          t: 'p',
          x: 'Categories of Information: When you sign up for one of our mailing lists we collect your name, email address or postal address.',
        },
        {
          t: 'p',
          x: 'Primary Purpose for Collection and Use of Information: We share information about our services with individuals that consent to receive such information. We have an interest in sharing information about our services.',
        },
        { t: 'h', l: 3, x: 'Website Interactions' },
        {
          t: 'p',
          x: 'Categories of Information: We use technology to monitor how you interact with our website. This may include which links you click on, or information that you type into our online forms. This may also include information about your device or browser.',
        },
        {
          t: 'p',
          x: 'Primary Purpose for Collection and Use of Information: We have an interest in understanding how you interact with our website to better improve it. We also have an interest in detecting and preventing fraud.',
        },
        { t: 'h', l: 3, x: 'Web Logs' },
        {
          t: 'p',
          x: 'Categories of Information: We collect information, including your browser type, operating system, Internet Protocol (IP) address (a number that is automatically assigned to a computer when the Internet is used), domain name, click-activity, referring website, and/or a date/time stamp for visitors.',
        },
        {
          t: 'p',
          x: 'Primary Purpose for Collection and Use of Information: We have an interest in monitoring our networks and the visitors to our websites.',
        },

        // 2 ---------------------------------------------------------------
        { t: 'h', l: 2, x: '2. How We Collect Your Personal Information' },
        {
          t: 'p',
          x: 'In addition to the information that we collect from you directly, we may also receive information about you from other sources, including third parties, business partners, our affiliates, online job sites, or other publicly available sources. If you provide us a mobile phone number, you agree to receive text messages from the Company. Text messages will be sent to notify you of a position or keep you updated on activities relevant to your application process, which may include reminders.',
        },

        // 3 ---------------------------------------------------------------
        { t: 'h', l: 2, x: '3. How We Use Your Personal Information' },
        {
          t: 'p',
          x: 'In addition to the purposes and uses described above, we use your personal information for the following purposes:',
        },
        {
          t: 'ul',
          items: [
            'To provide services to your business or employer;',
            'To conduct analytics;',
            'To respond to inquiries related to support, employment opportunities, or other requests;',
            'To send marketing and promotional materials, including information relating to our services;',
            'To comply with laws or regulations to which the Company is subject;',
            'To comply with our contractual obligations;',
            'To detect and prevent fraud or crime;',
            'To enforce, exercise, or defend legal claims;',
            'To investigate potential misconduct; and',
            'For internal administrative purposes, as well as to manage our relationships.',
          ],
        },
        {
          t: 'p',
          x: 'Although the sections above describe our primary purpose in collecting your information, in many situations we have more than one purpose. Our collection and processing of your information is based in different contexts upon your consent, our need to perform a contract, our obligations under law, and/or our general interest in conducting our business. Note that this Privacy Policy may be updated to notify you of additional purposes for which we process your personal information. For clarity, please note that that Company does not share information collected via SMS.',
        },

        // 4 ---------------------------------------------------------------
        { t: 'h', l: 2, x: '4. Sharing Your Personal Information' },
        {
          t: 'p',
          x: 'In addition to the specific situations discussed elsewhere in this policy, we share your personal information in the following situations:',
        },
        {
          t: 'ul',
          items: [
            'Affiliates and Business Transfers. We may share information with our corporate affiliates (e.g., parent company, sister companies, subsidiaries, joint ventures, or other companies under common control) in the course of our normal business operations. If another company acquires, or plans to acquire, any part of our company, business, or our assets, we will also share information with that company, including at the negotiation stage.',
            'Legal or Regulatory Requests and Investigations. We may disclose information in response to subpoenas, warrants, or court orders, or in connection with any legal process, or to comply with relevant laws or regulations. We may also need to share your personal information with tax authorities, courts, regulators, the police and other governmental authorities where we are required or permitted to do so by law.',
            'Other Disclosures with Your Consent. We may ask to share your information with other unaffiliated third parties who are not described elsewhere in this Privacy Policy.',
            'Protection of the Company or Others. We may share your information in order to establish or exercise our rights, to defend against a legal claim, to investigate, prevent, or take action regarding possible illegal activities, suspected fraud, safety of person or property, or a violation of our policies.',
            'Third-Party Service Providers. We may share your information with service providers. Among other things, service providers may help us to administer our website, provide technical support, and assist in the fulfillment of services.',
          ],
        },

        // 5 ---------------------------------------------------------------
        { t: 'h', l: 2, x: '5. Data Security' },
        {
          t: 'p',
          x: 'We maintain reasonable physical, technical and procedural safeguards that are appropriate to the sensitivity of the personal information in question. These safeguards are designed to help protect your personal information against loss, unauthorized access or disclosure, modification, or destruction. While we use reasonable efforts to protect your personal information, we cannot guarantee the security of your personal information. In the event that we are required by law to inform you of any privacy or security event relating to your personal information we may notify you electronically, in writing, or by telephone, if permitted to do so by law.',
        },

        // 6 ---------------------------------------------------------------
        { t: 'h', l: 2, x: '6. Your Rights in Relation to Your Personal Information' },
        { t: 'p', x: 'You can make the following choices regarding your personal information:' },
        {
          t: 'ul',
          items: [
            'Notification of Employment Opportunities. You may choose to provide us with your email address for the purpose of allowing us to send employment or candidate opportunities to you. You can stop receiving these emails by following the unsubscribe instructions in e-mails that you receive. If you decide not to receive these emails, we may still send you service-related communications.',
            'Request access/know to your personal information. You may confirm whether we process personal information about you and request that we disclose to you: (i) the categories of personal information that we have collected about you (including sensitive personal information, if any); (ii) the categories of sources from which we have collected personal information about you; (iii) the business or commercial purpose for collecting your personal information; (iv) the categories of personal information that we have disclosed about you for our business purposes and the categories of suppliers to whom the personal information was disclosed; (vi) a portable copy of the specific pieces of personal information that we have collected about you. There may be instances where applicable law or regulatory requirements allow or require us to refuse to provide some or all of the personal information we hold about you.',
            'Request modification or correction of your personal information: You may request that we modify, make correction to, or update your personal information. There may be instances where applicable law or regulatory requirements allow or require us to refuse a deletion request.',
            'Request deletion of your personal information. You may request that we delete your personal information. There may be instances where applicable law or regulatory requirements allow or require us to refuse a deletion request. For example, we may keep your personal information as needed to comply with our legal obligations, resolve disputes, and/or enforce any of our agreements.',
            'Online Tracking. We do not currently recognize automated browser signals regarding tracking mechanisms, which may include “Do Not Track” instructions.',
            'Opt-Out. You may request that we stop sharing your personal information with third parties.',
            'Limit the use of your Sensitive Personal Information. If you are a California resident, you can request that we limit our use and sharing of Sensitive Personal Information only to those uses which are necessary to carry out our relationship with you (such as providing our services that you’ve requested, maintaining the quality of our services, or protecting our services against illegal activity), or as otherwise allowed by relevant privacy laws.',
            'Text Messages. By providing your mobile number, you agree and confirm that Company may send you periodic SMS messages containing but not limited to important information, promotional materials, available positions, updates relating to application process and on-going assignments. If you receive a text message from us, you can opt-out of receiving future text messages by replying “STOP.” Please keep in mind that that message and data rates/fees may apply. As mentioned above, Company does not share any information obtained via SMS. If you would like to exercise any of the above rights (to the extent these rights are provided to you by law), you may:',
          ],
        },
        {
          t: 'p',
          x: 'Submit your request online.',
          links: [{ text: 'online', to: PRIVACY_PORTAL }],
        },
        {
          t: 'p',
          x: 'Note that, as required by law, we may require you to prove your identity. We may conduct an identity verification by phone call, email, online portal, or in person. Depending on your request, we will ask for information such as your name, title, phone number, email address, or recent job information.',
        },
        {
          t: 'p',
          x: 'In some circumstances, you may designate an authorized agent to submit requests to exercise certain privacy rights on your behalf. We will require that you verify that you provided the authorized agent permission to make a request on your behalf, as well as verify your own identity directly with us.',
        },
        {
          t: 'p',
          x: 'If you are an authorized agent, you may submit a request on behalf of an individual by submitting the request online.',
          links: [{ text: 'online', to: PRIVACY_PORTAL }],
        },

        // 7 ---------------------------------------------------------------
        { t: 'h', l: 2, x: '7. Other Important Information' },
        { t: 'p', x: 'The following additional information relates to our privacy practices:' },
        {
          t: 'ul',
          items: [
            'Changes To This Privacy Policy. We may change our privacy policy and practices over time. To the extent that our policy changes in a material way, the policy that was in place at the time that you submitted personal information to us will generally govern that information unless we receive your consent to the new privacy policy. Our privacy policy includes an “effective” and “last updated” date. The effective date refers to the date that the current version took effect. The last updated date refers to the date that the current version was last substantively modified.',
            'Retention Period. Company retains information collected for as long as necessary to comply with our legal obligations, resolve disputes, conduct its business and enforce our agreements.',
            'Accessibility. Oxford Global Resources, LLC is dedicated to providing an equivalent digital experience for our guests, regardless of physical or cognitive ability. This Privacy Policy is accessible to all – including those who rely on assistive technology.',
            'Minors. This site is not intended for use by children under the age of 13, and we do not knowingly collect or use any personal information from such children.',
            // "here" links to section 8 below (#california on the source).
            'Information for California Residents. California law indicates that organizations should disclose whether certain categories of information are collected, “sold” or transferred for an organization’s “business purpose” (as those terms are defined under California law). You can find a list of the categories of information that we collect and share here. Please note that because this list is comprehensive it may refer to types of information that we share about people other than yourself. We do not discriminate against California residents who exercise any of their rights described in this Privacy Policy.',
            'Contact Information. If you have any questions about this Privacy Policy, please us contact at: myprivacy@oxfordcorp.com',
            'Effective Date. This policy is effective as of December 31, 2019.',
            'Last Revised: June 2023.',
          ],
          links: [{ text: 'myprivacy@oxfordcorp.com', to: 'mailto:myprivacy@oxfordcorp.com' }],
        },

        // 8 ---------------------------------------------------------------
        { t: 'h', l: 2, x: '8. California Information Sharing Disclosure' },
        {
          t: 'p',
          x: 'California Civil Code Sections 1798.115(c), 1798.130(a)(5)(c), 1798.130(c), and 1798.140 indicate that organizations should disclose whether the following categories of personal information are collected, transferred for “valuable consideration,” or transferred for an organization’s “business purpose” (as those terms are defined under California law). We do not “sell” your personal information. The table below indicates the categories of personal information we collect and transfer in a variety of contexts. Please note that because this list is comprehensive, it may refer to types of information that we collect and share about people other than yourself.',
        },
        // Table rows: Categories of Personal Information We Collect / To Whom We Disclose Personal Information for a Business Purpose
        { t: 'h', l: 3, x: 'Identifiers' },
        {
          t: 'p',
          x: 'Identifiers – this may include real name, alias, unique personal identifier, online identifier, email address, account name, or other similar identifiers.',
        },
        { t: 'p', x: 'To Whom We Disclose Personal Information for a Business Purpose:' },
        {
          t: 'ul',
          items: [
            'Affiliates or subsidiaries',
            'Business partners',
            'Data analytics providers',
            'Internet service providers',
            'Operating systems and platforms',
            'Other Service Providers',
            'Government entities, as may be required to comply with law or prevent illegal activity',
          ],
        },
        { t: 'h', l: 3, x: 'Internet or other electronic network activity information' },
        {
          t: 'p',
          x: 'Internet or other electronic network activity information – this may include browsing history, search history, geolocation data, and information regarding an individual’s interaction with an internet website, application, or advertisement.',
        },
        { t: 'p', x: 'To Whom We Disclose Personal Information for a Business Purpose:' },
        {
          t: 'ul',
          items: [
            'Affiliates or subsidiaries',
            'Business partners',
            'Data analytics providers',
            'Internet service providers',
            'Operating systems and platforms',
            'Professional services organizations, this may include auditors and law firms',
            'Social networks',
            'Other Service Providers',
            'Government entities, as may be required to comply with law or prevent illegal activity',
          ],
        },
        { t: 'h', l: 3, x: 'Professional or employment-related information' },
        { t: 'p', x: 'To Whom We Disclose Personal Information for a Business Purpose:' },
        {
          t: 'ul',
          items: [
            'Affiliates or subsidiaries',
            'Business partners and clients',
            'Data analytics providers',
            'Internet service providers',
            'Operating systems and platforms',
            'Professional services organizations, this may include auditors and law firms',
            'Other Service Providers',
            'Government entities, as may be required to comply with law or prevent illegal activity',
          ],
        },
      ],
    },
  ],
}
