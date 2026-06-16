import React from 'react';

export const metadata = {
  title: 'For The Paws | Trendo',
  description: '1% of our profit goes directly to feeding and treating stray animals. Join us in supporting the paws.',
};

export default function ForThePawsPage() {
  return (
    <main className="policies-page">
      <div className="policies-content">
        <h1 className="policies-title">
          For The Paws
        </h1>
        
        {/* Sub-heading styled subtly */}
        <h2 className="policy-heading" style={{ marginBottom: '16px', display: 'flex', alignItems: 'center' }}>
  Every Purchase Counts for Paws<span style={{ filter: 'brightness(0) invert(1)' }}>🐾</span>
</h2>
        
        <p className="policies-intro">
          1% of our profit goes directly to feeding and treating stray animals. Every single day, countless stray animals face hunger, extreme weather, and medical neglect. We just want to do our part to help them, and we want you to be a part of it too.
        </p>

        <section className="policy-section">
          <h2 className="policy-heading">
            How it works:
          </h2>
          <ul className="policy-list">
            <li>
              <p>
                <strong>The 1% Pledge:</strong> 
                1% of every net profit generated at Trendo is strictly dedicated to animal welfare.
              </p>
            </li>
            <li>
              <p>
                <strong>Our Support:</strong> 
                We donate these funds to verified local rescue teams and shelters who manage daily feeding drives, emergency medical care, and rescue operations.
              </p>
            </li>
          </ul>
        </section>

        {/* Closing heartfelt message */}
        <div style={{ marginTop: '60px' }}>
          <p className="policies-intro" style={{ marginBottom: '12px' }}>
            Every time you shop your favorite style or beauty product on Trendo, you are directly supporting the paws.
          </p>
          <p className="policies-intro" style={{ color: 'rgba(255, 255, 255, 0.85)', fontWeight: '600' }}>
            Thank you for being kind. ♡
          </p>
        </div>
      </div>
    </main>
  );
}