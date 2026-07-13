import React from 'react';
import LegalPage from '@/pages/LegalPage.jsx';

const PrivacyPolicyPage = () => (
  <LegalPage title="Privacy Policy" description="Learn how Yummy Cafe collects and uses your information." currentPage="privacy">
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Overview</h2>
      <p>Yummy Cafe respects your privacy. This policy explains what information we collect when you use our website and how we use it to provide campus food ordering services.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Information we collect</h2>
      <p>We may collect the details you provide when creating an account or placing an order, including your name, email address, preferred pickup location, order details, and communication preferences.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">How we use your information</h2>
      <p>We use this information to manage your account, process and prepare orders, arrange pickup, send relevant order updates, and improve the Yummy Cafe experience. We do not sell your personal information.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Storage and security</h2>
      <p>Account preferences in this version of the app are stored locally in your browser. Please use a secure device and sign out when using a shared computer. We take reasonable measures to protect information handled through our services.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Your choices</h2>
      <p>You can update your profile and notification preferences at any time from your Profile page. You may also request access to, correction of, or deletion of personal information by contacting our support team.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Changes and contact</h2>
      <p>We may update this policy as our service evolves. Any changes will be posted on this page with an updated date. For privacy questions, please contact us through the Help Center.</p>
    </section>
  </LegalPage>
);

export default PrivacyPolicyPage;
