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
      },
      {
        id: 'b4',
        name: 'Peanut Butter Banana Oats',
        description: 'Creamy oats topped with banana, peanut butter, and toasted seeds',
        price: 6.49,
        image: 'https://gettinmyhealthyon.com/wp-content/uploads/2018/10/Peanut-Butter-and-Banana-Oatmeal-Recipe.jpg'
      },
      {
        id: 'b5',
        name: 'Mushroom & Spinach Omelette',
        description: 'Fluffy eggs with sautéed mushrooms, spinach, and cheddar',
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop'
      },
      {
        id: 'b6',
        name: 'Smoked Salmon Bagel',
        description: 'Toasted bagel with smoked salmon, cream cheese, and capers',
        price: 9.49,
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop'
      },
      {
        id: 'b7',
        name: 'Fluffy Buttermilk Pancakes',
        description: 'A stack of pancakes with maple syrup and seasonal berries',
        price: 7.49,
        image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop'
      },
      {
        id: 'b8',
        name: 'Breakfast Burrito',
        description: 'Scrambled eggs, black beans, salsa, and cheddar in a warm tortilla',
        price: 8.49,
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop'
      },
      {
        id: 'b9',
        name: 'Apple Cinnamon Overnight Oats',
        description: 'Chilled oats with apple, cinnamon, yoghurt, and toasted pecans',
        price: 6.49,
        image: 'https://i.iplsc.com/000LJZ2HQN4KIUTK-C323-F4.webp'
      },
      {
        id: 'b10',
        name: 'Tomato & Feta Breakfast Toast',
        description: 'Sourdough toast topped with whipped feta, tomato, and herbs',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop'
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
      },
      {
        id: 'l4',
        name: 'Roasted Veggie Panini',
        description: 'Grilled ciabatta with roasted peppers, zucchini, pesto, and mozzarella',
        price: 8.49,
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop'
      },
      {
        id: 'l5',
        name: 'Crispy Fish Tacos',
        description: 'Two seasoned fish tacos with crunchy slaw and lime yoghurt',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=300&fit=crop'
      },
      {
        id: 'l6',
        name: 'BBQ Chicken Rice Bowl',
        description: 'Grilled chicken, brown rice, corn, and smoky barbecue sauce',
        price: 10.49,
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop'
      },
      {
        id: 'l7',
        name: 'Creamy Tomato Pasta',
        description: 'Penne tossed in a creamy tomato sauce with fresh basil',
        price: 9.49,
        image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&h=300&fit=crop'
      },
      {
        id: 'l8',
        name: 'Falafel Pita Pocket',
        description: 'Crispy falafel, lettuce, tomato, and tzatziki in warm pita',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop'
      },
      {
        id: 'l9',
        name: 'Beef & Sweet Potato Bowl',
        description: 'Seasoned beef with roasted sweet potato, greens, and yoghurt sauce',
        price: 11.49,
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop'
      },
      {
        id: 'l10',
        name: 'Lemon Herb Chicken Salad',
        description: 'Grilled chicken, crisp greens, cucumber, and lemon herb dressing',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop'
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
      },
      {
        id: 's3',
        name: 'Warm Banana Bread',
        description: 'A toasted slice of banana bread with a touch of cinnamon',
        price: 3.99,
        image: 'https://images.unsplash.com/photo-1605286978633-2dec93ff88a2?w=400&h=300&fit=crop'
      },
      {
        id: 's4',
        name: 'Cheese & Crackers',
        description: 'A snack box with cheddar, seeded crackers, and grapes',
        price: 5.99,
        image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400&h=300&fit=crop'
      },
      {
        id: 's5',
        name: 'Apple Slices & Almond Butter',
        description: 'Crisp apple wedges served with creamy almond butter',
        price: 4.49,
        image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop'
      },
      {
        id: 's6',
        name: 'Crispy Sweet Potato Fries',
        description: 'Oven-crisp sweet potato fries with a herbed yoghurt dip',
        price: 5.49,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop'
      },
      {
        id: 's7',
        name: 'Mini Caprese Skewers',
        description: 'Cherry tomatoes, mozzarella, and basil with balsamic glaze',
        price: 5.99,
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop'
      },
      {
        id: 's8',
        name: 'Roasted Chickpeas',
        description: 'Crunchy roasted chickpeas seasoned with paprika and sea salt',
        price: 3.49,
        image: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=400&h=300&fit=crop'
      },
      {
        id: 's9',
        name: 'Chocolate Chip Cookie',
        description: 'A freshly baked cookie with dark chocolate chunks',
        price: 2.99,
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop'
      },
      {
        id: 's10',
        name: 'Strawberry Chia Pot',
        description: 'Chilled chia pudding with strawberries and coconut',
        price: 4.99,
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop'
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
      },
      {
        id: 'd3',
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed oranges, served chilled',
        price: 3.99,
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop'
      },
      {
        id: 'd4',
        name: 'Iced Mocha',
        description: 'Chilled espresso, cocoa, and milk over ice',
        price: 4.49,
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&h=300&fit=crop'
      },
      {
        id: 'd5',
        name: 'Classic Cappuccino',
        description: 'Espresso topped with steamed milk and a soft layer of foam',
        price: 3.99,
        image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=300&fit=crop'
      },
      {
        id: 'd6',
        name: 'Vanilla Cold Brew',
        description: 'Slow-steeped coffee poured over ice with vanilla milk',
        price: 4.49,
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop'
      },
      {
        id: 'd7',
        name: 'Mango Lassi',
        description: 'A cool yoghurt drink blended with ripe mango',
        price: 4.99,
        image: 'https://images.unsplash.com/photo-1527661591475-2b9b6cd50b2f?w=400&h=300&fit=crop'
      },
      {
        id: 'd8',
        name: 'Watermelon Cooler',
        description: 'Fresh watermelon blended with lime and mint',
        price: 4.49,
        image: 'https://images.unsplash.com/photo-1525385133512-2f3se8b9e28?w=400&h=300&fit=crop'
      },
      {
        id: 'd9',
        name: 'Iced Peach Tea',
        description: 'Black tea chilled with peach and a hint of lemon',
        price: 3.49,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop'
      },
      {
        id: 'd10',
        name: 'Turmeric Ginger Latte',
        description: 'Steamed milk with warming turmeric, ginger, and cinnamon',
        price: 4.49,
        image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&h=300&fit=crop'
      }
    ],
    combos: [
      {
        id: 'c1',
        name: 'Breakfast Boost',
        description: 'Avocado toast bowl with a fresh orange juice',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop'
      },
      {
        id: 'c2',
        name: 'Campus Lunch Combo',
        description: 'Grilled chicken wrap with a green detox juice',
        price: 13.99,
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop'
      },
      {
        id: 'c3',
        name: 'Study Break',
        description: 'Energy balls with an iced matcha latte',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop'
      },
      {
        id: 'c4',
        name: 'Mediterranean Lunch Set',
        description: 'Mediterranean salad with fresh orange juice',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop'
      },
      {
        id: 'c5',
        name: 'Pasta & Peach Tea',
        description: 'Creamy tomato pasta with a refreshing iced peach tea',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&h=300&fit=crop'
      },
      {
        id: 'c6',
        name: 'Falafel & Cooler',
        description: 'Falafel pita pocket paired with a watermelon cooler',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop'
      },
      {
        id: 'c7',
        name: 'Pancake Morning',
        description: 'Buttermilk pancakes served with a classic cappuccino',
        price: 10.49,
        image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop'
      },
      {
        id: 'c8',
        name: 'Panini & Cold Brew',
        description: 'Roasted veggie panini with a vanilla cold brew',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop'
      },
      {
        id: 'c9',
        name: 'Sweet & Savoury Snack Box',
        description: 'Cheese and crackers with a freshly baked chocolate chip cookie',
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400&h=300&fit=crop'
      },
      {
        id: 'c10',
        name: 'Power Bowl & Matcha',
        description: 'Quinoa power bowl with an iced matcha latte',
        price: 13.49,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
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
                {renderMenuItems(menuItems.combos)}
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
