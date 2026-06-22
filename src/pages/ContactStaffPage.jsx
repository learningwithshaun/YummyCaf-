import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Phone, Mail, MessageCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';

const ContactStaffPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const staff = {
    name: 'Anika Bergström',
    role: 'Customer Support',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    phone: '+1 (555) 123-4567',
    email: 'support@cyngathafresh.com',
    availability: 'Available now'
  };

  return (
    <>
      <Helmet>
        <title>Contact Staff - Cyngatha Fresh</title>
        <meta name="description" content="Get in touch with our support team" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />

        <div className="flex-1 py-12">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/help"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to help
            </Link>

            <div className="bg-card rounded-2xl p-8 shadow-sm text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-primary/10">
                <img
                  src={staff.image}
                  alt={staff.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h1 className="text-3xl font-bold mb-2">{staff.name}</h1>
              <p className="text-muted-foreground mb-2">{staff.role}</p>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-medium mb-8">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                {staff.availability}
              </div>

              <div className="space-y-4 max-w-md mx-auto">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white text-lg py-6">
                  <Phone className="h-5 w-5 mr-2" />
                  Call {staff.name}
                </Button>

                <Button variant="outline" className="w-full text-lg py-6">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Send message
                </Button>

                <Button variant="outline" className="w-full text-lg py-6">
                  <Mail className="h-5 w-5 mr-2" />
                  Email support
                </Button>
              </div>

              <div className="mt-8 pt-8 border-t">
                <p className="text-sm text-muted-foreground mb-4">
                  Questions about your order or ingredients?
                </p>
                <p className="text-sm font-medium">
                  Our team is here to help Monday - Friday, 8am - 6pm
                </p>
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

export default ContactStaffPage;