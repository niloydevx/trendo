import React from 'react';

export const metadata = {
  title: 'Terms & Policies | Trendo',
  description: 'Official Terms of Service, Privacy Policy, and Return & Refund conditions for Trendo.',
};

export default function PoliciesPage() {
  return (
    <main className="policies-page">
      <div className="policies-content">
        <h1 className="policies-title">
          Terms & Policies
        </h1>
        <p className="policies-intro">
          Welcome to Trendo. Below you will find our official Terms of Service, Privacy Policy, and Return & Refund conditions. By using Trendo and purchasing physical products through creators' short-form video content and live streams, you agree to these policies.
        </p>

        <section className="policy-section">
          <h2 className="policy-heading">
            1. Terms & Conditions
          </h2>
          <ul className="policy-list">
            <li>
              <p>
                <strong>Platform Use:</strong> 
                Trendo is a social-commerce platform where all products, services, and content are displayed via short-form videos and live streams. We do not run demo versions or under-maintenance modules during active checkouts.
              </p>
            </li>
            <li>
              <p>
                <strong>Third-Party Ads:</strong> 
                Trendo may display native ads, sponsored brand content, or partner integrations for monetization. However, any external interaction or product purchases made through these ads are managed strictly under merchant and partner responsibility.
              </p>
            </li>
            <li>
              <p>
                <strong>Order Placement:</strong> 
                By placing an order, you confirm that you are purchasing physical fashion, beauty, or lifestyle products directly via our creator feeds.
              </p>
            </li>
          </ul>
        </section>

        <section className="policy-section">
          <h2 className="policy-heading">
            2. Return, Refund & Cancellation Policy
          </h2>
          <ul className="policy-list">
            <li>
              <p>
                <strong>Return Claims:</strong> 
                If you receive a damaged, defective, or incorrect item, you can request a return or exchange within 7 days of delivery. Proof of damage (unboxing video/photo) is required.
              </p>
            </li>
            <li>
              <p>
                <strong>Refund Timeline:</strong> 
                Once your return is received and inspected, we will notify you of the approval. Approved refunds will be automatically processed back to your original payment method (Mobile Banking/Cards) within 7 to 10 working days.
              </p>
            </li>
            <li>
              <p>
                <strong>Cancellations:</strong> 
                Orders can be canceled freely at any time before the order has been confirmed or handed over to our delivery/courier partner. Once the product is shipped, cancellations will no longer be available.
              </p>
            </li>
          </ul>
        </section>

        <section className="policy-section">
          <h2 className="policy-heading">
            3. Privacy & Data Security
          </h2>
          <ul className="policy-list">
            <li>
              <p>
                <strong>Data Protection:</strong> 
                We value your privacy. Trendo does not sell, trade, or rent customer information to third parties.
              </p>
            </li>
            <li>
              <p>
                <strong>Location Data:</strong> 
                Trendo does not share your current or precise physical location with other users or unauthorized third parties. Any address data collected is strictly for product delivery purposes.
              </p>
            </li>
          </ul>
        </section>

        <section className="policy-section">
          <h2 className="policy-heading">
            4. Child Safety Policy
          </h2>
          <ul className="policy-list">
            <li>
              <p>
               Trendo platform strictly prohibits any content that promotes or facilitates child sexual abuse or exploitation. We have zero tolerance for such activities and cooperate fully with authorities to ensure a safe environment for all users.
              </p>
            </li>
          </ul>
        </section>

        <section className="policy-section">
          <h2 className="policy-heading">
            5. Corporate & Management Details
          </h2>
          <ul className="policy-list">
            <li>
              <p>
                <strong>Company Name:</strong> Trendo
              </p>
            </li>
            <li>
              <p>
                <strong>Trade License Number:</strong> TRAD/DCC018018/2025
              </p>
            </li>
            <li>
              <p>
                <strong>Registered Address:</strong> Section-11, Main road-3, Plot-15, Pallabi, Mirpur, Dhaka-1216
              </p>
            </li>
            <li>
              <p>
                <strong>Support Contact:</strong>
              </p>
            </li>
            <li>
              <p>
                <strong>Phone:</strong> 01682206640
              </p>
            </li>
            <li>
              <p>
                <strong>Email:</strong> trendoapp25@gmail.com
              </p>
            </li>
          </ul>
        </section>

        <div className="checkout-agreement">
          <label className="agreement-label">
            <p>I have read and agree to the <span>[Terms & Policies]</span> of Trendo.</p>
          </label>
        </div>

        {/* SSL & Payment Banner - NO Error, Pure CSS Hover */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          marginTop: '60px', 
          padding: '0 20px' 
        }}>
          <img 
            src="/banner.png" 
            alt="Secure Payment Methods" 
            className="payment-banner-img"
          />
        </div>
        
      </div>
    </main>
  );
}
