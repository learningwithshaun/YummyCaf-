import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Search, MessageCircle, Phone, ShoppingBag, CreditCard, AlertCircle, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';

const HelpPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { icon: ShoppingBag, label: 'Ordering', color: 'text-blue-500' },
    { icon: CreditCard, label: 'Payments', color: 'text-green-500' },
    { icon: AlertCircle, label: 'Allergens', color: 'text-orange-500' },
    { icon: User, label: 'Account', color: 'text-purple-500' }
  ];

  const faqs = [
    {
      question: 'How do I use a promo code?',
      answer: 'Enter your promo code in the cart page before checkout. The discount will be applied automatically to eligible items.'
    },
    {
      question: 'Where is my order?',
      answer: 'You can track your order status in real-time from the Orders page. You will receive notifications when your order is ready for pickup.'
    },
    {
      question: 'How do I change my delivery address?',
      answer: 'Go to your Profile settings and update your preferred pickup location. Changes will apply to future orders.'
    },
    {
      question: 'Are your containers recyclable?',
      answer: 'Yes, all our packaging is 100% recyclable and made from sustainable materials. Please dispose of them in recycling bins.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Help Center - Cyngatha Fresh</title>
        <meta name="description" content="Get help with ordering, payments, allergens, and account questions" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />

        <div className="flex-1 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
                How can we help?
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Search for answers or browse categories below
              </p>
              <div className="max-w-2xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for help..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-lg text-foreground"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.label}
                    className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 text-center"
                  >
                    <Icon className={`h-8 w-8 mx-auto mb-3 ${category.color}`} />
                    <span className="font-medium">{category.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-sm mb-12">
              <h2 className="text-2xl font-semibold mb-6">Frequently asked questions</h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8">
              <h2 className="text-2xl font-semibold mb-4 text-center">Still need help?</h2>
              <p className="text-muted-foreground text-center mb-6">
                Our support team is here to assist you
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link to="/contact-staff">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Chat with us
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  <Phone className="h-5 w-5 mr-2" />
                  Call support
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Footer />
        <BottomNav />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default HelpPage;