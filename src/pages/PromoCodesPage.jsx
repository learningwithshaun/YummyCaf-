import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Tag, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { toast } from 'sonner';

const PromoCodesPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');

  const promos = [
    {
      id: 1,
      code: 'CAMPUS5',
      discount: '5% OFF',
      description: 'Valid on all orders above R10',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
      verified: true
    },
    {
      id: 2,
      code: 'HEALTHY20',
      discount: '20% OFF',
      description: 'On salads and smoothie bowls',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop',
      verified: true
    },
    {
      id: 3,
      code: 'FRESHBOWL',
      discount: 'FREE SIDES',
      description: 'Free side with any bowl purchase',
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop',
      verified: false
    }
  ];

  const handleApplyCode = () => {
    if (promoCode.trim()) {
      toast.success('Promo code applied');
      setPromoCode('');
    } else {
      toast.error('Please enter a promo code');
    }
  };

  return (
    <>
      <Helmet>
        <title>Promo Codes - Cyngatha Fresh</title>
        <meta name="description" content="Browse available promo codes and special offers" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />

        <div className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
                Promo codes
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Save more on your favorite meals
              </p>
            </div>

            <div className="max-w-2xl mx-auto mb-12">
              <div className="bg-card rounded-2xl p-6 shadow-sm">
                <h2 className="font-semibold text-lg mb-4">Enter your code</h2>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    className="text-foreground"
                  />
                  <Button
                    onClick={handleApplyCode}
                    className="bg-primary hover:bg-primary/90 text-white"
                  >
                    Apply
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-6">Available offers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {promos.map((promo) => (
                  <div
                    key={promo.id}
                    className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    <div className="h-48 overflow-hidden">
                      <img
                        src={promo.image}
                        alt={promo.code}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Tag className="h-5 w-5 text-primary" />
                          <span className="font-bold text-lg">{promo.code}</span>
                        </div>
                        {promo.verified && (
                          <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-lg text-xs font-medium">
                            <Check className="h-3 w-3" />
                            Verified
                          </div>
                        )}
                      </div>
                      <div className="mb-3">
                        <span className="text-2xl font-bold text-primary">{promo.discount}</span>
                      </div>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {promo.description}
                      </p>
                      <Button
                        onClick={() => {
                          setPromoCode(promo.code);
                          toast.success(`Code ${promo.code} copied`);
                        }}
                        variant="outline"
                        className="w-full"
                      >
                        Copy Code
                      </Button>
                    </div>
                  </div>
                ))}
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

export default PromoCodesPage;
