import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';

const LegalPage = ({ title, description, children, currentPage }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>{title} - Yummy Cafe</title>
        <meta name="description" content={description} />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />
        <main className="flex-1 py-12 md:py-16">
          <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Legal</p>
            <h1 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight">{title}</h1>
            <p className="mt-4 text-muted-foreground">Last updated: 13 July 2026</p>

            <div className="mt-10 rounded-2xl border bg-card p-6 sm:p-8 space-y-8 text-muted-foreground leading-relaxed">
              {children}
            </div>

            <nav aria-label="Legal pages" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link to="/privacy" className={currentPage === 'privacy' ? 'font-semibold text-primary' : 'text-muted-foreground hover:text-primary'}>Privacy Policy</Link>
              <Link to="/terms" className={currentPage === 'terms' ? 'font-semibold text-primary' : 'text-muted-foreground hover:text-primary'}>Terms of Service</Link>
            </nav>
          </article>
        </main>
        <Footer />
        <BottomNav />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default LegalPage;
