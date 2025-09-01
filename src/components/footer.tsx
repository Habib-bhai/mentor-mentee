"use client"

import { FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa"
import React from "react"
import RequestDemoModal from "../components/RequestDemoModal"

interface PolicyModalProps {
  isOpen: boolean
  onClose: () => void
  type: "privacy" | "cookies"
}

const PrivacyPolicyContent = () => (
  <div className="prose max-w-none">
    <h2 className="text-2xl font-bold mb-4">Privacy Policy</h2>
    <p className="mb-4">
      <strong>Effective Date:</strong> 1 March 2025
    </p>
    <p className="mb-6">
      Welcome to Mentor Matches ("we," "us," or "our"). We are committed to protecting your privacy. This Privacy Policy
      explains how we collect, use, disclose, and safeguard your personal information when you use our website or
      services. It applies to users in the United States, the United Kingdom, and other applicable jurisdictions. By
      using our services, you consent to this Privacy Policy. If you do not agree, please refrain from using our
      services.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">1. Who We Are</h3>
    <p className="mb-4">Mentor Matches is the data controller of your personal data.</p>
    <ul className="list-disc pl-6 mb-4">
      <li>Legal Entity: Mentor Matches Ltd / Inc.</li>
      <li>Email: contact@MentorMatches.ai</li>
    </ul>
    <p className="mb-6">
      If you are located in the UK or EU, we comply with the UK General Data Protection Regulation (UK GDPR) and EU
      GDPR. If you are located in the United States, including California, we comply with applicable state-level privacy
      laws, including the California Consumer Privacy Act (CCPA/CPRA).
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">2. Information We Collect</h3>
    <p className="font-semibold mb-2">a. Information You Provide</p>
    <ul className="list-disc pl-6 mb-4">
      <li>Full name</li>
      <li>Email address, phone number, mailing address</li>
      <li>Job role or employer (if applicable)</li>
      <li>Payment and billing details</li>
      <li>Account credentials</li>
      <li>Communications or support inquiries</li>
    </ul>
    <p className="font-semibold mb-2">b. Information We Collect Automatically</p>
    <ul className="list-disc pl-6 mb-6">
      <li>IP address and location</li>
      <li>Browser/device data</li>
      <li>Pages visited, links clicked, session duration</li>
      <li>Cookies and similar technologies</li>
    </ul>

    <h3 className="text-xl font-bold mt-6 mb-3">3. How We Use Your Information</h3>
    <p className="mb-4">We process your information for purposes such as:</p>
    <ul className="list-disc pl-6 mb-4">
      <li>Providing and managing your access to our services</li>
      <li>Processing payments and bookings</li>
      <li>Personalizing your experience</li>
      <li>Sending service updates or marketing (with consent)</li>
      <li>Complying with legal obligations</li>
      <li>Improving platform performance and security</li>
    </ul>
    <p className="mb-6">
      Legal bases for processing (UK/EU): Your consent, Contractual necessity, Legal obligation, Legitimate interest
      (e.g., fraud prevention)
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">4. Sharing Your Information</h3>
    <p className="mb-4">We may share your data with:</p>
    <ul className="list-disc pl-6 mb-4">
      <li>Service Providers (e.g., hosting, payment processors, analytics tools)</li>
      <li>Business Partners (with your consent)</li>
      <li>Legal/Regulatory Bodies (when required by law)</li>
      <li>Corporate Transactions (e.g., acquisition, merger)</li>
    </ul>
    <p className="mb-6">We do not sell your data under any circumstances.</p>

    <h3 className="text-xl font-bold mt-6 mb-3">5. Your Rights</h3>
    <p className="font-semibold mb-2">UK/EU Residents (GDPR)</p>
    <p className="mb-4">You have the right to:</p>
    <ul className="list-disc pl-6 mb-4">
      <li>Access, correct, or delete your personal data</li>
      <li>Object to or restrict processing</li>
      <li>Request data portability</li>
      <li>Withdraw consent at any time</li>
      <li>File a complaint with the ICO (Information Commissioner's Office)</li>
    </ul>
    <p className="font-semibold mb-2">US Residents (CCPA/CPRA)</p>
    <p className="mb-4">California users have the right to:</p>
    <ul className="list-disc pl-6 mb-6">
      <li>Know what personal data is collected and how it's used</li>
      <li>Request deletion of their data</li>
      <li>Opt out of sale or sharing of personal data</li>
      <li>Correct inaccurate data</li>
      <li>Not be discriminated against for exercising privacy rights</li>
    </ul>
    <p className="mb-6">
      To make a request, contact us at contact@MentorMatches.ai. We may need to verify your identity before responding.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">6. Cookies & Tracking Technologies</h3>
    <p className="mb-4">We use cookies and similar technologies to:</p>
    <ul className="list-disc pl-6 mb-4">
      <li>Maintain secure sessions</li>
      <li>Track site usage and performance</li>
      <li>Remember preferences</li>
      <li>Serve tailored content</li>
    </ul>
    <p className="mb-6">
      You can control cookies through your browser settings or by visiting our [Cookie Preferences] page.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">7. Data Security</h3>
    <p className="mb-6">We use industry-standard measures (e.g., encryption, access controls) to protect your data.</p>

    <h3 className="text-xl font-bold mt-6 mb-3">8. Data Retention</h3>
    <p className="mb-4">We retain your personal data only as long as necessary for business or legal purposes:</p>
    <ul className="list-disc pl-6 mb-6">
      <li>Account-related data: As long as your account is active + up to 2 years</li>
      <li>Payment records: Minimum 6–7 years (legal/tax compliance)</li>
      <li>Support communications: 2 years</li>
    </ul>

    <h3 className="text-xl font-bold mt-6 mb-3">9. Cross-Border Data Transfers</h3>
    <p className="mb-6">
      Your data may be transferred to and processed in the US, UK, or other countries. For transfers outside the UK/EU,
      we rely on: Standard Contractual Clauses (SCCs) Adequacy decisions or other safeguards
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">10. Children's Privacy</h3>
    <p className="mb-6">
      Mentor Matches does not knowingly collect data from individuals under the age of 16. If you believe we have
      inadvertently collected such data, please contact us immediately.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">11. Updates to This Policy</h3>
    <p className="mb-6">
      We may revise this policy occasionally. If significant changes are made, we'll notify you via email or prominent
      notice on our website. The "Effective Date" will always reflect the latest version.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">12. Contact Us</h3>
    <p className="mb-2">Email: contact@MentorMatches.ai</p>
  </div>
)

const CookiesContent = () => (
  <div className="prose max-w-none">
    <h2 className="text-2xl font-bold mb-4">Terms of Use</h2>
    <p className="mb-4">
      <strong>Effective Date:</strong> 1 March 2025
    </p>
    <p className="mb-6">
      Welcome to Mentor Matches, a platform operated by Just-Veritas Limited ("Mentor Matches," "we," "our," or "us"), a
      company registered in Delaware, USA. These Terms of Use ("Terms") govern your access to and use of our website at
      www.mentormatches.ai, including all associated subdomains (the "Site"), and related platforms, mobile apps, and
      services (the "Services"). By accessing or using the Site or Services, you agree to be bound by these Terms and
      our Privacy Policy. If you do not agree, you must not use the Site or Services.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">1. Eligibility & Scope</h3>
    <p className="mb-4">These Terms apply to:</p>
    <ul className="list-disc pl-6 mb-4">
      <li>Casual visitors and job seekers</li>
      <li>Customers exploring or using our recruitment platform</li>
      <li>Users in both the United Kingdom and United States, as well as other jurisdictions</li>
    </ul>
    <p className="mb-4">
      To use the Site, you must be at least 18 years old, or the age of majority in your country of residence.
    </p>
    <p className="mb-6">
      If you have a separate signed agreement or license with Mentor Matches, that agreement governs your use of the
      Services.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">2. Acceptable Use</h3>
    <p className="mb-4">You agree not to:</p>
    <ul className="list-disc pl-6 mb-4">
      <li>Reverse engineer, disassemble, or modify the Site or Services</li>
      <li>Introduce malware, spyware, or malicious code</li>
      <li>Distribute unsolicited commercial content (spam)</li>
      <li>Interfere with the integrity or performance of the Site</li>
    </ul>
    <p className="mb-6">
      You are solely responsible for any content you submit and for complying with all applicable local, national, and
      international laws.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">3. Intellectual Property</h3>
    <p className="mb-6">
      All content, software, and materials on the Site and within the Services are the property of Mentor Matches or its
      licensors. You are granted a limited, non-exclusive, non- transferable license to use the Site for your personal
      or internal business use. All intellectual property rights not expressly granted are reserved.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">4. Privacy and Data Use</h3>
    <p className="mb-6">
      By using our Site or Services, you consent to the processing of your personal data as described in our Privacy
      Policy. For UK/EEA users, we process personal data under the UK GDPR/EU GDPR. For US users, we comply with
      applicable federal and state laws, including the CCPA/CPRA for California residents.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">5. Jurisdiction-Specific Dispute Resolution</h3>
    <p className="font-semibold mb-2">A. Users in the United States</p>
    <p className="mb-4">
      Any dispute arising out of or relating to these Terms shall be resolved through binding arbitration under the
      American Arbitration Association's Commercial Arbitration Rules, conducted in New York, NY, unless otherwise
      mutually agreed.
    </p>
    <p className="mb-4">
      You may opt out of arbitration within 30 days of first use by emailing us at contact@MentorMatches.ai with the
      subject line "Arbitration Opt-Out."
    </p>
    <p className="mb-4">
      Class Action Waiver: To the fullest extent permitted by law, you waive any right to participate in a class action
      lawsuit or arbitration.
    </p>
    <p className="font-semibold mb-2">B. Users in the United Kingdom (and rest of world)</p>
    <p className="mb-6">
      These Terms are governed by the laws of England and Wales. Any disputes not resolved amicably shall be subject to
      the exclusive jurisdiction of the courts of England and Wales.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">6. Your Responsibilities & Indemnification</h3>
    <p className="mb-6">
      You agree to indemnify and hold harmless Mentor Matches, its affiliates, directors, employees, and agents against
      any losses, liabilities, or legal fees resulting from: Your use of the Site in violation of these Terms Any
      content you submit Any applicable law breach in your jurisdiction
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">7. Disclaimers</h3>
    <p className="mb-4">
      The Site and Services are provided "as is" and "as available." We make no warranties, express or implied,
      including:
    </p>
    <ul className="list-disc pl-6 mb-6">
      <li>Merchantability</li>
      <li>Fitness for a particular purpose</li>
      <li>Accuracy or completeness</li>
      <li>Availability or uptime</li>
      <li>Non-infringement</li>
    </ul>
    <p className="mb-6">We do not guarantee that the Site is secure or error-free.</p>

    <h3 className="text-xl font-bold mt-6 mb-3">8. Limitation of Liability</h3>
    <p className="mb-6">
      To the maximum extent permitted by applicable law: Mentor Matches is not liable for indirect, incidental, special,
      or consequential damages, including lost profits, data, or goodwill. Our total liability will not exceed the
      greater of $100 USD or the amount paid by you to us in the 30 days preceding the claim.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">9. Termination of Access</h3>
    <p className="mb-6">
      We may suspend or terminate your access at any time for violations of these Terms or applicable law, without prior
      notice.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">10. Third-Party Sites</h3>
    <p className="mb-6">
      Our Site may contain links to external websites. We are not responsible for the content, policies, or practices of
      third-party sites.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">11. Changes to These Terms</h3>
    <p className="mb-6">
      We may update these Terms from time to time. If material changes are made, we will provide notice on the Site or
      via email. Continued use of the Site after such updates constitutes acceptance.
    </p>

    <h3 className="text-xl font-bold mt-6 mb-3">12. Contact Us</h3>
    <p className="mb-2">If you have any questions or concerns about these Terms:</p>
    <p>Email: contact@MentorMatches.ai</p>
  </div>
)

const PolicyModal: React.FC<PolicyModalProps> = ({ isOpen, onClose, type }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">{type === "privacy" ? "Privacy Policy" : "Terms of Use"}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl" aria-label="Close">
            &times;
          </button>
        </div>
        <div className="overflow-y-auto p-6">{type === "privacy" ? <PrivacyPolicyContent /> : <CookiesContent />}</div>
        <div className="p-4 border-t flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-purple-700 text-white rounded-md hover:bg-purple-800 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

const Footer: React.FC = () => {
  const [isDemoModalOpen, setIsDemoModalOpen] = React.useState(false)
  const [isPolicyModalOpen, setIsPolicyModalOpen] = React.useState(false)
  const [modalType, setModalType] = React.useState<"privacy" | "cookies">("privacy")

  const openPolicyModal = (type: "privacy" | "cookies") => {
    setModalType(type)
    setIsPolicyModalOpen(true)
  }

  return (
    <>
    
    {location.pathname !== "/company_dashboard" && location.pathname !== "/dashboard_powerplay" && location.pathname !== "/dashboard_unbreakable_mindset" && location.pathname !== "/enrollment_dashboard" && location.pathname !== "/program_engagement_dashboard" && location.pathname !== "/program_rating_dashboard" ? <footer className="relative w-full h-screen">
      {isDemoModalOpen && <RequestDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />}

      <PolicyModal isOpen={isPolicyModalOpen} onClose={() => setIsPolicyModalOpen(false)} type={modalType} />

      {/* Background Image - lowest layer */}
      <div
        className="absolute inset-0 bg-cover bg-center h-full z-0"
        style={{ backgroundImage: `url(/assets/office-image.png)` }}
      ></div>

      {/* Overlay - above background but below content */}
      <div className="absolute inset-0 bg-[#27124A] opacity-75 h-full z-10"></div>

      {/* Centered Content - above overlay */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="text-white font-inter font-bold text-3xl md:text-[42px] leading-tight">
          Smarter Matches <br /> Brighter Futures.
        </h1>
        <button
          className="mt-6 px-6 py-3 bg-white text-[#27124A] text-lg font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition"
          onClick={() => setIsDemoModalOpen(true)}
        >
          Request a Demo
        </button>
      </div>

      {/* Info Bar - highest layer */}
      <div className="w-full h-[90px] bg-[#290C4A] flex items-center justify-center px-6 text-white absolute bottom-0 z-30">
        {/* Left Side: Copyright Text */}
        <p className="text-sm font-inter flex-1 text-left font-montserrat">© 2025 Copyright, All Rights Reserved</p>

        {/* Center: Privacy Policy & Cookies */}
        <div className="flex space-x-6 justify-center flex-1">
          <button onClick={() => openPolicyModal("privacy")} className="text-sm font-inter hover:underline">
            Privacy Policy
          </button>
          <button onClick={() => openPolicyModal("cookies")} className="text-sm font-inter hover:underline">
            Terms of Use
          </button>
        </div>

        {/* Right Side: Social Media Icons */}
        <div className="flex space-x-4 flex-1 justify-end">
          <FaLinkedin className="w-6 h-6 cursor-pointer hover:text-gray-300 transition" />
          <FaInstagram className="w-6 h-6 cursor-pointer hover:text-gray-300 transition" />
          <FaTwitter className="w-6 h-6 cursor-pointer hover:text-gray-300 transition" />
        </div>
      </div>
    </footer>: ""}
    </>
    
  )
}

export default Footer
