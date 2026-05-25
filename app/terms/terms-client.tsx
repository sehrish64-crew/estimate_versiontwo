'use client'

import { useEffect } from 'react'
import { useTranslations } from '@/lib/translations'

export default function TermsPageClient() {
  const { t } = useTranslations()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl font-bold text-gray-900">Terms & Conditions</h1>
          <p className="text-gray-600 text-lg">Effective Date: May 25, 2026</p>
        </div>

        <div className="mt-10 space-y-8 max-w-3xl mx-auto text-gray-700">
          <section>
            <p className="mt-3">Compliance Notice: Vehicle Health Estimate operates as a legitimate digital vehicle information service provided by Nexlify Labs LTD. All payments are processed securely through regulated third-party payment providers. We maintain anti-fraud, customer verification, and transaction monitoring procedures to help prevent misuse of our services.</p>
            <p className="mt-3">Welcome to Vehicle Health Estimate, operated by Nexlify Labs LTD.</p>
            <p className="mt-3">These Terms & Conditions govern your use of the Vehicle Health Estimate website and services. By accessing or using our website, you agree to comply with these terms.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">1. Business Information</h2>
            <p className="mt-3"><strong>Business Name:</strong> Nexlify Labs LTD</p>
            <p className="mt-1"><strong>Trading Name:</strong> Vehicle Health Estimate</p>
            <p className="mt-1"><strong>Registered Address:</strong><br/>SIU OFFICES, 4-6 GREATOREX STREET<br/>LONDON<br/>UNITED KINGDOM E1 5NF</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">2. Our Services</h2>
            <p className="mt-3">Vehicle Health Estimate provides automated digital vehicle information reports using licensed and commercially available third-party automotive data providers.</p>
            <p className="mt-3">Our platform operates through automated API-based systems that retrieve and compile vehicle-related information after customer authorization and successful payment.</p>
            <p className="mt-3">We do not provide financial services, insurance products, credit services, or government-issued certifications.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">3. Digital Product Delivery</h2>
            <p className="mt-3">All services sold through Vehicle Health Estimate are classified as digital electronically delivered products. Orders are processed automatically after payment authorization. Reports are generally delivered instantly, although occasional delays may occur due to external data provider availability or fraud verification checks.</p>
            <p className="mt-3">Customers acknowledge that digital delivery begins immediately after payment confirmation. All products sold on this website are digital services delivered electronically. Once payment is successfully completed, the purchased report is generated and delivered instantly on-screen and/or via email. No physical products are shipped.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">4. Customer Responsibility</h2>
            <p className="mt-3">Customers are responsible for providing accurate vehicle information, reviewing entered VIN or registration details before payment, and ensuring email addresses entered are correct. Vehicle Health Estimate is not responsible for incorrect reports generated due to inaccurate customer-provided information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">5. Data Accuracy Disclaimer</h2>
            <p className="mt-3">Vehicle data is collected from third-party databases and information providers. While we aim to provide accurate and up-to-date information, Vehicle Health Estimate and Nexlify Labs LTD do not guarantee complete accuracy, availability of all vehicle records, error-free information, or continuous system availability. Reports are provided for informational purposes only. Customers should independently verify important information before making purchasing, legal, insurance, or financial decisions.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">6. Prohibited Use</h2>
            <p className="mt-3">You agree not to use the website for unlawful purposes, attempt unauthorized access to systems, copy, reproduce, or resell reports without permission, or use automated bots or scraping tools against the platform.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">7. Intellectual Property</h2>
            <p className="mt-3">All website content, branding, logos, software, report layouts, and related materials are owned by Nexlify Labs LTD unless otherwise stated. Unauthorized reproduction or redistribution is prohibited.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">8. Limitation of Liability</h2>
            <p className="mt-3">To the maximum extent permitted by law, Nexlify Labs LTD shall not be liable for indirect or consequential damages, financial losses resulting from report usage, inaccurate third-party data, temporary website interruptions, or customer business decisions based on report content. Our total liability shall not exceed the amount paid for the purchased service.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">9. Payment Processing</h2>
            <p className="mt-3">Payments are securely processed by regulated third-party payment service providers. Vehicle Health Estimate and Nexlify Labs LTD do not store complete payment card information on internal servers. We reserve the right to decline suspicious transactions, request customer verification, cancel high-risk orders, and block fraudulent or abusive activity. Transactions may be reviewed for fraud prevention, anti-money laundering compliance, and payment security purposes.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">10. Refund Policy Reference</h2>
            <p className="mt-3">Refund eligibility is governed by our Refund Policy available on this website.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">11. Changes to Terms</h2>
            <p className="mt-3">We reserve the right to update or modify these Terms & Conditions at any time without prior notice. Updated versions become effective immediately upon publication.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">12. Contact Information</h2>
            <p className="mt-3">For support or inquiries, please contact:</p>
            <div className="mt-4 bg-blue-50 p-4 rounded-lg border border-blue-200 space-y-2">
              <p className="text-gray-700"><strong>Vehicle Health Estimate</strong></p>
              <p className="text-gray-700">Operated by Nexlify Labs LTD</p>
              <p className="text-gray-700">Address: SIU OFFICES, 4-6 GREATOREX STREET, LONDON, UNITED KINGDOM E1 5NF</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
