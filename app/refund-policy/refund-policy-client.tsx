"use client"

import { useEffect } from 'react'
import { useTranslations } from '@/lib/translations'

export default function RefundPolicyPageClient() {
  const { t } = useTranslations()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl font-bold text-gray-900">Refund Policy</h1>
          <p className="text-gray-600 text-lg">Effective Date: May 25, 2026</p>
        </div>

        <div className="mt-10 space-y-8 max-w-3xl mx-auto text-gray-700">
          <p className="mt-3">Vehicle Health Estimate provides non-tangible irrevocable digital services. By completing a purchase, customers acknowledge that report generation begins immediately after successful payment authorization.</p>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">1. Digital Service Nature</h2>
            <p className="mt-3">All products sold are digital and electronically delivered services. Because reports are generated instantly and system resources are consumed immediately upon order processing, refunds are limited.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">2. Eligible Refund Situations</h2>
            <p className="mt-3">Refunds may be approved only under limited and verifiable circumstances including duplicate customer payments, system failure preventing report generation, payment successfully captured but no report delivered, or verified technical processing error caused by our system. All refund requests are subject to internal review and verification.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">3. Non-Refundable Situations</h2>
            <p className="mt-3">Because our services involve instant digital processing and immediate system resource usage, refunds will not be provided for incorrect VIN or registration details entered by customers, customer misunderstanding of vehicle history results, dissatisfaction with report contents, previously accessed, viewed, generated, or downloaded reports, partial or unavailable third-party vehicle records, delays caused by external data providers, failure to read service descriptions before purchase, or change of mind after successful delivery.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">4. Refund Request Timeframe</h2>
            <p className="mt-3">Any refund request must be submitted within 7 days of the transaction date.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">5. Chargebacks</h2>
            <p className="mt-3">Customers agree to contact Vehicle Health Estimate support before initiating a payment dispute or chargeback. We maintain transaction records, delivery logs, IP verification logs, and fraud screening records for dispute resolution purposes. Fraudulent, abusive, or unjustified chargebacks may result in permanent account restrictions, service suspension, or submission of dispute evidence to payment providers.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">6. Refund Processing</h2>
            <p className="mt-3">Approved refunds will be processed back to the original payment method. Processing times may vary depending on the payment provider and banking institution.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900">7. Contact Information</h2>
            <p className="mt-3">For refund requests or billing issues, contact Vehicle Health Estimate, Operated by Nexlify Labs LTD, Address: SIU OFFICES, 4-6 GREATOREX STREET, LONDON, UNITED KINGDOM E1 5NF</p>
          </section>
        </div>
      </div>
    </div>
  )
}
