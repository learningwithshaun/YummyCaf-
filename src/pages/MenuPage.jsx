import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BottomNav from '@/components/BottomNav.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';
import { useCart } from '@/hooks/useCart.jsx';
import { toast } from 'sonner';
import { formatCurrency } from '@/api/EcommerceApi';

const MenuPage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quantities, setQuantities] = useState({});
  const { addToCart } = useCart();

  const menuItems = {
    breakfast: [
      {
        id: 'b1',
        name: 'Avocado Toast Bowl',
        description: 'Fresh avocado, poached eggs, whole grain toast',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop'
      },
      {
        id: 'b2',
        name: 'Berry Smoothie Bowl',
        description: 'Mixed berries, granola, chia seeds, honey',
        price: 7.49,
        image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop'
      },
      {
        id: 'b3',
        name: 'Greek Yogurt Parfait',
        description: 'Greek yogurt, fresh fruits, granola, honey drizzle',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop'
      }
    ],
    lunch: [
      {
        id: 'l1',
        name: 'Grilled Chicken Wrap',
        description: 'Grilled chicken, fresh veggies, tahini sauce',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop'
      },
      {
        id: 'l2',
        name: 'Quinoa Power Bowl',
        description: 'Quinoa, roasted vegetables, chickpeas, tahini',
        price: 10.49,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
      },
      {
        id: 'l3',
        name: 'Mediterranean Salad',
        description: 'Mixed greens, feta, olives, tomatoes, olive oil',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop'
      }
    ],
    snacks: [
      {
        id: 's1',
        name: 'Energy Balls',
        description: 'Dates, nuts, coconut, dark chocolate',
        price: 4.99,
        image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop'
      },
      {
        id: 's2',
        name: 'Veggie Sticks & Hummus',
        description: 'Fresh cut vegetables with homemade hummus',
        price: 5.49,
        image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=400&h=300&fit=crop'
      }
    ],
    drinks: [
      {
        id: 'd1',
        name: 'Green Detox Juice',
        description: 'Kale, cucumber, apple, lemon, ginger',
        price: 5.99,
        image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop'
      },
      {
        id: 'd2',
        name: 'Iced Matcha Latte',
        description: 'Premium matcha, oat milk, honey',
        price: 4.99,
        image: 'https://images.unsplash.com/photo-1536013266787-59d2c8e44f5e?w=400&h=300&fit=crop'
      }
    ]
  };

  const getQuantity = (itemId) => quantities[itemId] || 1;

  const updateQuantity = (itemId, delta) => {
    const current = getQuantity(itemId);
    const newQty = Math.max(1, current + delta);
    setQuantities({ ...quantities, [itemId]: newQty });
  };

  const handleAddToCart = (item) => {
    const qty = getQuantity(item.id);
    addToCart(
      {
        id: item.id,
        name: item.name,
        price: item.price * 100,
        image: item.image
      },
      null,
      qty,
      99
    );
    toast.success(`Added ${qty}x ${item.name} to cart`);
  };

  const renderMenuItems = (items) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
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
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold">{formatCurrency(item.price * 100)}</span>
              <div className="flex items-center space-x-2 bg-muted rounded-lg p-1">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => updateQuantity(item.id, -1)}
                  className="h-8 w-8"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center font-medium">{getQuantity(item.id)}</span>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => updateQuantity(item.id, 1)}
                  className="h-8 w-8"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Button
              onClick={() => handleAddToCart(item)}
              className="w-full bg-primary hover:bg-primary/90 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Menu - Cyngatha Fresh</title>
        <meta name="description" content="Browse our fresh menu of breakfast, lunch, snacks, and drinks" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
        <Header onCartOpen={() => setIsCartOpen(true)} />

        <div className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ letterSpacing: '-0.02em' }}>
                Our menu
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Fresh, healthy options for every meal
              </p>
            </div>

            <Tabs defaultValue="breakfast" className="w-full">
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-5 mb-12">
                <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
                <TabsTrigger value="lunch">Lunch</TabsTrigger>
                <TabsTrigger value="snacks">Snacks</TabsTrigger>
                <TabsTrigger value="drinks">Drinks</TabsTrigger>
                <TabsTrigger value="combos">Combos</TabsTrigger>
              </TabsList>

              <TabsContent value="breakfast" className="mt-0">
                {renderMenuItems(menuItems.breakfast)}
              </TabsContent>

              <TabsContent value="lunch" className="mt-0">
                {renderMenuItems(menuItems.lunch)}
              </TabsContent>

              <TabsContent value="snacks" className="mt-0">
                {renderMenuItems(menuItems.snacks)}
              </TabsContent>

              <TabsContent value="drinks" className="mt-0">
                {renderMenuItems(menuItems.drinks)}
              </TabsContent>

              <TabsContent value="combos" className="mt-0">
                <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-12 text-center">
                  <h3 className="text-3xl font-bold mb-4">Combo meals coming soon</h3>
                  <p className="text-muted-foreground text-lg mb-6">
                    Save more with our specially curated combo meals
                  </p>
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                    Explore Combos
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <Footer />
        <BottomNav />
        <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      </div>
    </>
  );
};

export default MenuPage;
