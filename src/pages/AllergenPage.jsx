import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Search, Leaf, Wheat, Milk, AlertTriangle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';

const AllergenPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const allergenLegend = [
    { icon: AlertTriangle, label: 'Tree Nuts & Peanuts', color: 'text-orange-500' },
    { icon: Wheat, label: 'Gluten / Wheat', color: 'text-amber-500' },
    { icon: Milk, label: 'Dairy / Eggs', color: 'text-blue-500' },
    { icon: Leaf, label: 'Plant Based', color: 'text-green-500' }
  ];

  const menuItems = [
    {
      id: 1,
      name: 'Avocado Toast Bowl',
      description: 'Fresh avocado, poached eggs, whole grain toast',
      allergens: ['gluten', 'dairy'],
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Berry Smoothie Bowl',
      description: 'Mixed berries, granola, chia seeds, honey',
      allergens: ['gluten'],
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Quinoa Power Bowl',
      description: 'Quinoa, roasted vegetables, chickpeas, tahini',
      allergens: ['plant-based'],
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      name: 'Greek Yogurt Parfait',
      description: 'Greek yogurt, fresh fruits, granola, honey',
      allergens: ['dairy', 'gluten'],
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop'
    }
  ];

  const getAllergenIcon = (allergen) => {
    switch (allergen) {
      case 'nuts':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'gluten':
        return <Wheat className="h-4 w-4 text-amber-500" />;
      case 'dairy':
        return <Milk className="h-4 w-4 text-blue-500" />;
      case 'plant-based':
        return <Leaf className="h-4 w-4 text-green-500" />;
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Allergen Information - Cyngatha Fresh</title>
        <meta name="description" content="View allergen information for all menu items" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />

        <div className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
                Allergen information
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Make informed choices about your meals
              </p>
              <div className="max-w-2xl mx-auto relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search menu items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-lg text-foreground"
                />
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-sm mb-8">
              <h2 className="font-semibold text-lg mb-4">Allergen legend</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {allergenLegend.map((allergen) => {
                  const Icon = allergen.icon;
                  return (
                    <div key={allergen.label} className="flex items-center gap-3">
                      <Icon className={`h-6 w-6 ${allergen.color}`} />
                      <span className="text-sm font-medium">{allergen.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-2">Today's menu items</h2>
              <p className="text-muted-foreground">{menuItems.length} items found</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-2">
                      {item.allergens.map((allergen) => (
                        <div
                          key={allergen}
                          className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center"
                        >
                          {getAllergenIcon(allergen)}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl font-semibold mb-4">Important disclaimer</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  While we take every precaution to prevent cross-contamination, our kitchen handles
                  various allergens. If you have severe allergies, please speak with our nutritionist
                  before ordering.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-primary hover:bg-primary/90 text-white">
                    Speak to a nutritionist
                  </Button>
                  <Button variant="outline">
                    Questions about ingredients?
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Our staff is available Monday - Friday, 8am - 6pm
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

export default AllergenPage;