import React from 'react';
import LegalPage from '@/pages/LegalPage.jsx';

const TermsOfServicePage = () => (
  <LegalPage title="Terms of Service" description="The terms for using Yummy Cafe." currentPage="terms">
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Acceptance of these terms</h2>
      <p>By accessing or using Yummy Cafe, you agree to these Terms of Service. If you do not agree, please do not use the service.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Using the service</h2>
      <p>You are responsible for providing accurate account and order details. Please keep your login credentials confidential and notify us if you believe your account has been used without permission.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Orders, prices, and availability</h2>
      <p>Menu items, prices, promotions, and pickup times may change. An order is subject to item availability and confirmation by Yummy Cafe. We may cancel or adjust an order when an item is unavailable or an error has occurred.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Pickup and food safety</h2>
      <p>Please collect your order at the selected location and time. Review ingredient and allergen information before ordering, and contact staff if you have a dietary concern. You are responsible for communicating any relevant dietary requirements.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Acceptable use</h2>
      <p>Do not misuse the service, attempt to interfere with its operation, submit fraudulent orders, or use Yummy Cafe in a way that harms other users, staff, or the service.</p>
    </section>
    <section>
      <h2 className="text-xl font-semibold text-foreground mb-3">Changes and contact</h2>
      <p>We may update these terms from time to time. Continued use after an update means you accept the revised terms. For questions, please contact us through the Help Center.</p>
    </section>
  </LegalPage>
);

export default TermsOfServicePage;
