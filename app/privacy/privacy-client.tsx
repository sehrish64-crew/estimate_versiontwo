'use client'

import { useEffect } from 'react'
import { useTranslations } from '@/lib/translations'

export default function PrivacyPageClient() {
  const { t } = useTranslations()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-white">
      <div className="relative container mx-auto px-6 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
          <p className="text-gray-600 text-lg">Effective Date: May 25, 2026</p>

        </div>

        <div className="mt-10 space-y-8 max-w-3xl mx-auto text-gray-700">
          <section>
            <p className="text-lg font-semibold text-gray-900 mb-4">Vehicle Health Estimate is committed to responsible data handling, fraud prevention, and customer privacy protection in accordance with applicable business and electronic commerce standards.</p>
            <p className="mt-3">Vehicle Health Estimate, operated by Nexlify Labs LTD, respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website and services.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">1. Information We Collect</h2>
            <p className="mt-3">We may collect the following information:</p>
            <h3 className="text-xl font-semibold text-gray-800 mt-5 mb-3">Personal Information</h3>
            <ul className="mt-2 space-y-2 list-disc list-inside">
              <li>Name</li>
              <li>Email address</li>
              <li>Billing information</li>
              <li>IP address</li>
              <li>Country or location data</li>
            </ul>
            <h3 className="text-xl font-semibold text-gray-800 mt-5 mb-3">Vehicle Information</h3>
            <ul className="mt-2 space-y-2 list-disc list-inside">
              <li>VIN numbers</li>
              <li>Registration numbers</li>
              <li>Vehicle identifiers submitted by customers</li>
            </ul>
            <h3 className="text-xl font-semibold text-gray-800 mt-5 mb-3">Technical Information</h3>
            <ul className="mt-2 space-y-2 list-disc list-inside">
              <li>Browser type</li>
              <li>Device information</li>
              <li>Usage analytics</li>
              <li>Cookies and session data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">2. How We Use Information</h2>
            <p className="mt-3">We use collected information to process orders and payments, generate vehicle reports, deliver purchased services, improve website functionality, prevent fraud and abuse, respond to customer support requests, and comply with legal obligations.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">3. Payment Security</h2>
            <p className="mt-3">Payments are processed securely by third-party payment providers. Vehicle Health Estimate does not store full payment card details.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">4. Third-Party Services</h2>
            <p className="mt-3">We may use third-party providers for payment processing, vehicle data retrieval, analytics services, email delivery, and fraud prevention. These providers may process data as necessary to perform their services.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">5. Cookies</h2>
            <p className="mt-3">Our website may use cookies and similar technologies to improve user experience, maintain sessions, analyze traffic, and prevent fraudulent activity. Users may disable cookies through browser settings, although some website functions may become limited.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">6. Data Retention</h2>
            <p className="mt-3">We retain information only as long as necessary for service delivery, legal compliance, fraud prevention, and business recordkeeping.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">7. Data Protection</h2>
            <p className="mt-3">We implement commercially reasonable administrative, technical, and organizational safeguards designed to protect customer information against unauthorized access, misuse, or disclosure.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">8. User Rights</h2>
            <p className="mt-3">Depending on applicable laws, users may have rights to request access to personal data, request correction, request deletion, or object to certain processing activities.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">9. International Data Processing</h2>
            <p className="mt-3">Information may be processed in different countries where our service providers operate. By using our services, you consent to such processing.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">10. Changes to This Policy</h2>
            <p className="mt-3">We may update this Privacy Policy from time to time. Updated versions become effective immediately upon publication on the website.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">11. Contact Information</h2>
            <p className="mt-3">For privacy-related inquiries, contact Vehicle Health Estimate, Operated by Nexlify Labs LTD, Address: SIU OFFICES, 4-6 GREATOREX STREET, LONDON, UNITED KINGDOM E1 5NF</p>
          </section>
        </div>
      </div>
    </div>
  )
}
